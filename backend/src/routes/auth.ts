import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import pool from '../config/database';
import { User, CreateUserRequest, LoginRequest, AuthResponse } from '../types';
import { ResultSetHeader } from 'mysql2';

const router = Router();

// Signup
router.post(
  '/signup',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('role').optional().isIn(['admin', 'employer', 'seeker']),
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password, role = 'seeker' }: CreateUserRequest = req.body;

    try {
      // Check if user already exists
      const [existingUsers] = await pool.query<User[]>(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );

      if (existingUsers.length > 0) {
        return res.status(400).json({ error: 'Email already registered' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Insert user
      const [result] = await pool.query<ResultSetHeader>(
        'INSERT INTO users (email, password, role, isVerified) VALUES (?, ?, ?, ?)',
        [email, hashedPassword, role, role === 'admin']
      );

      // Create profile for seeker
      if (role === 'seeker') {
        await pool.query(
          'INSERT INTO profiles (user_id) VALUES (?)',
          [result.insertId]
        );
      }

      // Generate JWT token
      const token = jwt.sign(
        { id: result.insertId, email, role },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: '7d' }
      );

      const response: AuthResponse = {
        token,
        user: {
          id: result.insertId,
          email,
          role,
          isVerified: role === 'admin',
        },
      };

      res.status(201).json(response);
    } catch (error) {
      console.error('Signup error:', error);
      res.status(500).json({ error: 'Server error during signup' });
    }
  }
);

// Login
router.post(
  '/login',
  [body('email').isEmail().normalizeEmail(), body('password').notEmpty()],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password }: LoginRequest = req.body;

    try {
      // Find user
      const [users] = await pool.query<User[]>(
        'SELECT * FROM users WHERE email = ?',
        [email]
      );

      if (users.length === 0) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const user = users[0];

      // Compare password
      const isValidPassword = await bcrypt.compare(password, user.password);

      if (!isValidPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      // Generate JWT token
      const token = jwt.sign(
        { id: user.id, email: user.email, role: user.role },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: '7d' }
      );

      const response: AuthResponse = {
        token,
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
          isVerified: user.isVerified,
        },
      };

      res.json(response);
    } catch (error) {
      console.error('Login error:', error);
      res.status(500).json({ error: 'Server error during login' });
    }
  }
);

export default router;

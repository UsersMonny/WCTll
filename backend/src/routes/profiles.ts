import { Router, Response } from 'express';
import pool from '../config/database';
import { Profile, UpdateProfileRequest } from '../types';
import { authenticateToken, authorizeRoles, AuthRequest } from '../middleware/auth';

const router = Router();

// Get current user's profile
router.get(
  '/me',
  authenticateToken,
  authorizeRoles('seeker'),
  async (req: AuthRequest, res: Response) => {
    try {
      const [profiles] = await pool.query<Profile[]>(
        'SELECT * FROM profiles WHERE user_id = ?',
        [req.user!.id]
      );

      if (profiles.length === 0) {
        return res.status(404).json({ error: 'Profile not found' });
      }

      res.json(profiles[0]);
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ error: 'Server error fetching profile' });
    }
  }
);

// Update profile
router.put(
  '/me',
  authenticateToken,
  authorizeRoles('seeker'),
  async (req: AuthRequest, res: Response) => {
    try {
      const updateData: UpdateProfileRequest = req.body;

      const updateFields = [];
      const values = [];

      const allowedFields = [
        'full_name',
        'skills',
        'location',
        'cv_url',
        'bio',
        'years_of_experience',
        'phone',
      ];

      for (const field of allowedFields) {
        if (updateData[field as keyof UpdateProfileRequest] !== undefined) {
          updateFields.push(`${field} = ?`);
          values.push(updateData[field as keyof UpdateProfileRequest]);
        }
      }

      if (updateFields.length === 0) {
        return res.status(400).json({ error: 'No fields to update' });
      }

      values.push(req.user!.id);

      await pool.query(
        `UPDATE profiles SET ${updateFields.join(', ')} WHERE user_id = ?`,
        values
      );

      const [updatedProfile] = await pool.query<Profile[]>(
        'SELECT * FROM profiles WHERE user_id = ?',
        [req.user!.id]
      );

      res.json(updatedProfile[0]);
    } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json({ error: 'Server error updating profile' });
    }
  }
);

// Get profile by user ID (admin only)
router.get(
  '/:userId',
  authenticateToken,
  authorizeRoles('admin', 'employer'),
  async (req: AuthRequest, res: Response) => {
    try {
      const { userId } = req.params;
      const [profiles] = await pool.query<Profile[]>(
        'SELECT * FROM profiles WHERE user_id = ?',
        [userId]
      );

      if (profiles.length === 0) {
        return res.status(404).json({ error: 'Profile not found' });
      }

      res.json(profiles[0]);
    } catch (error) {
      console.error('Get profile error:', error);
      res.status(500).json({ error: 'Server error fetching profile' });
    }
  }
);

export default router;

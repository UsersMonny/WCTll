import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import pool from '../config/database';
import { Job, CreateJobRequest } from '../types';
import { authenticateToken, authorizeRoles, AuthRequest } from '../middleware/auth';
import { ResultSetHeader } from 'mysql2';

const router = Router();

// Get all jobs (public)
router.get('/', async (req, res: Response) => {
  try {
    const { category, location, employment_type, status = 'active' } = req.query;
    
    let query = 'SELECT j.*, u.email as employer_email FROM jobs j JOIN users u ON j.employer_id = u.id WHERE j.status = ?';
    const params: any[] = [status];

    if (category) {
      query += ' AND j.category = ?';
      params.push(category);
    }

    if (location) {
      query += ' AND j.location = ?';
      params.push(location);
    }

    if (employment_type) {
      query += ' AND j.employment_type = ?';
      params.push(employment_type);
    }

    query += ' ORDER BY j.createdAt DESC';

    const [jobs] = await pool.query<Job[]>(query, params);
    res.json(jobs);
  } catch (error) {
    console.error('Get jobs error:', error);
    res.status(500).json({ error: 'Server error fetching jobs' });
  }
});

// Get single job (public)
router.get('/:id', async (req, res: Response) => {
  try {
    const { id } = req.params;
    const [jobs] = await pool.query<Job[]>(
      'SELECT j.*, u.email as employer_email FROM jobs j JOIN users u ON j.employer_id = u.id WHERE j.id = ?',
      [id]
    );

    if (jobs.length === 0) {
      return res.status(404).json({ error: 'Job not found' });
    }

    res.json(jobs[0]);
  } catch (error) {
    console.error('Get job error:', error);
    res.status(500).json({ error: 'Server error fetching job' });
  }
});

// Create job (employer/admin only)
router.post(
  '/',
  authenticateToken,
  authorizeRoles('employer', 'admin'),
  [
    body('title').notEmpty(),
    body('category').notEmpty(),
    body('location').notEmpty(),
  ],
  async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const {
      title,
      category,
      salary_range,
      requirements,
      location,
      description,
      employment_type = 'Full-Time',
      experience_required = 0,
      status = 'active',
    }: CreateJobRequest = req.body;

    try {
      const [result] = await pool.query<ResultSetHeader>(
        `INSERT INTO jobs (employer_id, title, category, salary_range, requirements, location, 
         description, employment_type, experience_required, status) 
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          req.user!.id,
          title,
          category,
          salary_range,
          requirements,
          location,
          description,
          employment_type,
          experience_required,
          status,
        ]
      );

      const [newJob] = await pool.query<Job[]>(
        'SELECT * FROM jobs WHERE id = ?',
        [result.insertId]
      );

      res.status(201).json(newJob[0]);
    } catch (error) {
      console.error('Create job error:', error);
      res.status(500).json({ error: 'Server error creating job' });
    }
  }
);

// Update job (employer/admin only)
router.put(
  '/:id',
  authenticateToken,
  authorizeRoles('employer', 'admin'),
  async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;
      
      // Check if job exists and belongs to user
      const [jobs] = await pool.query<Job[]>(
        'SELECT * FROM jobs WHERE id = ?',
        [id]
      );

      if (jobs.length === 0) {
        return res.status(404).json({ error: 'Job not found' });
      }

      if (req.user!.role !== 'admin' && jobs[0].employer_id !== req.user!.id) {
        return res.status(403).json({ error: 'Not authorized to update this job' });
      }

      const updateFields = [];
      const values = [];

      const allowedFields = [
        'title',
        'category',
        'salary_range',
        'requirements',
        'location',
        'description',
        'employment_type',
        'experience_required',
        'status',
      ];

      for (const field of allowedFields) {
        if (req.body[field] !== undefined) {
          updateFields.push(`${field} = ?`);
          values.push(req.body[field]);
        }
      }

      if (updateFields.length === 0) {
        return res.status(400).json({ error: 'No fields to update' });
      }

      values.push(id);

      await pool.query(
        `UPDATE jobs SET ${updateFields.join(', ')} WHERE id = ?`,
        values
      );

      const [updatedJob] = await pool.query<Job[]>(
        'SELECT * FROM jobs WHERE id = ?',
        [id]
      );

      res.json(updatedJob[0]);
    } catch (error) {
      console.error('Update job error:', error);
      res.status(500).json({ error: 'Server error updating job' });
    }
  }
);

// Delete job (employer/admin only)
router.delete(
  '/:id',
  authenticateToken,
  authorizeRoles('employer', 'admin'),
  async (req: AuthRequest, res: Response) => {
    try {
      const { id } = req.params;
      
      const [jobs] = await pool.query<Job[]>(
        'SELECT * FROM jobs WHERE id = ?',
        [id]
      );

      if (jobs.length === 0) {
        return res.status(404).json({ error: 'Job not found' });
      }

      if (req.user!.role !== 'admin' && jobs[0].employer_id !== req.user!.id) {
        return res.status(403).json({ error: 'Not authorized to delete this job' });
      }

      await pool.query('DELETE FROM jobs WHERE id = ?', [id]);
      res.json({ message: 'Job deleted successfully' });
    } catch (error) {
      console.error('Delete job error:', error);
      res.status(500).json({ error: 'Server error deleting job' });
    }
  }
);

// Get employer's jobs
router.get(
  '/employer/my-jobs',
  authenticateToken,
  authorizeRoles('employer', 'admin'),
  async (req: AuthRequest, res: Response) => {
    try {
      const [jobs] = await pool.query<Job[]>(
        'SELECT * FROM jobs WHERE employer_id = ? ORDER BY createdAt DESC',
        [req.user!.id]
      );
      res.json(jobs);
    } catch (error) {
      console.error('Get employer jobs error:', error);
      res.status(500).json({ error: 'Server error fetching jobs' });
    }
  }
);

export default router;

import { Router, Response } from 'express';
import { body, validationResult } from 'express-validator';
import pool from '../config/database';
import { Application, CreateApplicationRequest } from '../types';
import { authenticateToken, authorizeRoles, AuthRequest } from '../middleware/auth';
import { ResultSetHeader } from 'mysql2';

const router = Router();

// Apply for a job (seeker only)
router.post(
  '/',
  authenticateToken,
  authorizeRoles('seeker'),
  [body('job_id').isInt()],
  async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { job_id, cover_letter }: CreateApplicationRequest = req.body;

    try {
      // Check if already applied
      const [existing] = await pool.query<Application[]>(
        'SELECT * FROM applications WHERE job_id = ? AND seeker_id = ?',
        [job_id, req.user!.id]
      );

      if (existing.length > 0) {
        return res.status(400).json({ error: 'Already applied to this job' });
      }

      // Create application
      const [result] = await pool.query<ResultSetHeader>(
        'INSERT INTO applications (job_id, seeker_id, cover_letter, status) VALUES (?, ?, ?, ?)',
        [job_id, req.user!.id, cover_letter, 'pending']
      );

      const [newApplication] = await pool.query<Application[]>(
        'SELECT * FROM applications WHERE id = ?',
        [result.insertId]
      );

      res.status(201).json(newApplication[0]);
    } catch (error) {
      console.error('Apply job error:', error);
      res.status(500).json({ error: 'Server error applying for job' });
    }
  }
);

// Get user's applications (seeker)
router.get(
  '/my-applications',
  authenticateToken,
  authorizeRoles('seeker'),
  async (req: AuthRequest, res: Response) => {
    try {
      const [applications] = await pool.query<Application[]>(
        `SELECT a.*, j.title, j.category, j.location, j.salary_range 
         FROM applications a 
         JOIN jobs j ON a.job_id = j.id 
         WHERE a.seeker_id = ? 
         ORDER BY a.applied_at DESC`,
        [req.user!.id]
      );

      res.json(applications);
    } catch (error) {
      console.error('Get applications error:', error);
      res.status(500).json({ error: 'Server error fetching applications' });
    }
  }
);

// Get applications for a job (employer/admin)
router.get(
  '/job/:jobId',
  authenticateToken,
  authorizeRoles('employer', 'admin'),
  async (req: AuthRequest, res: Response) => {
    try {
      const { jobId } = req.params;

      // Verify job ownership (if employer)
      if (req.user!.role === 'employer') {
        const [jobs] = await pool.query(
          'SELECT * FROM jobs WHERE id = ? AND employer_id = ?',
          [jobId, req.user!.id]
        );

        if ((jobs as any[]).length === 0) {
          return res.status(403).json({ error: 'Not authorized to view these applications' });
        }
      }

      const [applications] = await pool.query<Application[]>(
        `SELECT a.*, p.full_name, p.skills, p.cv_url, u.email 
         FROM applications a 
         JOIN users u ON a.seeker_id = u.id 
         LEFT JOIN profiles p ON a.seeker_id = p.user_id 
         WHERE a.job_id = ? 
         ORDER BY a.applied_at DESC`,
        [jobId]
      );

      res.json(applications);
    } catch (error) {
      console.error('Get job applications error:', error);
      res.status(500).json({ error: 'Server error fetching applications' });
    }
  }
);

// Update application status (employer/admin)
router.patch(
  '/:id/status',
  authenticateToken,
  authorizeRoles('employer', 'admin'),
  [body('status').isIn(['pending', 'reviewed', 'accepted', 'rejected'])],
  async (req: AuthRequest, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { id } = req.params;
      const { status } = req.body;

      // Get application and verify job ownership
      const [applications] = await pool.query<Application[]>(
        `SELECT a.*, j.employer_id 
         FROM applications a 
         JOIN jobs j ON a.job_id = j.id 
         WHERE a.id = ?`,
        [id]
      );

      if (applications.length === 0) {
        return res.status(404).json({ error: 'Application not found' });
      }

      const application = applications[0] as any;

      if (req.user!.role === 'employer' && application.employer_id !== req.user!.id) {
        return res.status(403).json({ error: 'Not authorized to update this application' });
      }

      await pool.query(
        'UPDATE applications SET status = ? WHERE id = ?',
        [status, id]
      );

      const [updated] = await pool.query<Application[]>(
        'SELECT * FROM applications WHERE id = ?',
        [id]
      );

      res.json(updated[0]);
    } catch (error) {
      console.error('Update application status error:', error);
      res.status(500).json({ error: 'Server error updating application' });
    }
  }
);

export default router;

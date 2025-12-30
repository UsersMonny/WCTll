-- AhhChip Mock Data Script WITH HASHED PASSWORDS
-- Password for all accounts: password123
-- NOTE: Run the backend first to hash passwords, or use the hash-password.ts utility

USE ahhchip_db;

-- 1. Clean existing data (Optional, but recommended for fresh setup)
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE user_activities;
TRUNCATE TABLE applications;
TRUNCATE TABLE jobs;
TRUNCATE TABLE profiles;
TRUNCATE TABLE users;
SET FOREIGN_KEY_CHECKS = 1;

-- 2. Insert Users (Admin, Employers, Seekers)
-- Note: You need to replace 'password123' with actual hashed passwords
-- Use the backend API to create users, or run: npx ts-node backend/src/utils/hash-password.ts

-- For now, inserting with plain text - THESE WILL NOT WORK WITH LOGIN
-- You must either:
-- 1. Use the signup API endpoint to create users
-- 2. Generate hashed passwords using bcrypt and update this script

-- Example bcrypt hash for 'password123': $2a$10$YourActualHashHere

INSERT INTO users (id, email, password, role, isVerified) VALUES 
(1, 'admin@ahhchip.com', '$2a$10$tiM99yS.bJXWmizN74ymKOpqzicewDOqoo9iHoWUuZuZkM1kyedJy', 'admin', TRUE),
(2, 'hr@chip-tech.com', '$2a$10$tiM99yS.bJXWmizN74ymKOpqzicewDOqoo9iHoWUuZuZkM1kyedJy', 'employer', TRUE),
(3, 'recruitment@smart-bank.kh', '$2a$10$tiM99yS.bJXWmizN74ymKOpqzicewDOqoo9iHoWUuZuZkM1kyedJy', 'employer', TRUE),
(4, 'jobs@angkorgroup.com', '$2a$10$tiM99yS.bJXWmizN74ymKOpqzicewDOqoo9iHoWUuZuZkM1kyedJy', 'employer', TRUE),
(5, 'sokha.dev@email.com', '$2a$10$tiM99yS.bJXWmizN74ymKOpqzicewDOqoo9iHoWUuZuZkM1kyedJy', 'seeker', TRUE),
(6, 'bopha.finance@email.com', '$2a$10$tiM99yS.bJXWmizN74ymKOpqzicewDOqoo9iHoWUuZuZkM1kyedJy', 'seeker', TRUE),
(7, 'piseth.marketing@email.com', '$2a$10$tiM99yS.bJXWmizN74ymKOpqzicewDOqoo9iHoWUuZuZkM1kyedJy', 'seeker', FALSE),
(8, 'dara.eng@email.com', '$2a$10$tiM99yS.bJXWmizN74ymKOpqzicewDOqoo9iHoWUuZuZkM1kyedJy', 'seeker', TRUE),
(9, 'chanry.edu@email.com', '$2a$10$tiM99yS.bJXWmizN74ymKOpqzicewDOqoo9iHoWUuZuZkM1kyedJy', 'seeker', TRUE);

-- 3. Insert Profiles (Linked to Seeker IDs 5-9)
INSERT INTO profiles (user_id, full_name, skills, location, bio, years_of_experience, phone) VALUES 
(5, 'Sokha Mean', 'PHP, Laravel, MySQL, Vue.js', 'Phnom Penh', 'Full-stack developer with a passion for clean code.', 4, '+855 12 345 678'),
(6, 'Bopha Pich', 'Accounting, Tax, Financial Reporting', 'Siem Reap', 'Detail-oriented accountant with experience in tourism sector.', 3, '+855 98 765 432'),
(7, 'Piseth Vong', 'Social Media Marketing, Content Creation', 'Battambang', 'Creative marketer specializing in FB and TikTok ads.', 2, '+855 11 223 344'),
(8, 'Dara Sam', 'AutoCAD, Structural Engineering', 'Kandal', 'Civil engineer focused on urban development projects.', 5, '+855 77 555 666'),
(9, 'Chanry Keo', 'Teaching, Curriculum Design, English', 'Kampong Cham', 'English teacher with 6 years experience in public schools.', 6, '+855 10 999 000');

-- 4. Insert Jobs (Posted by Employer IDs 2-4)
INSERT INTO jobs (id, employer_id, title, category, salary_range, requirements, location, description, employment_type, experience_required, status) VALUES 
(1, 2, 'Senior Backend Developer', 'IT & Technology', '$1200 - $2000', '5+ years Node.js, AWS, Redis', 'Phnom Penh', 'Join our fintech team to build scalable microservices.', 'Full-Time', 5, 'active'),
(2, 3, 'Credit Officer', 'Banking & Finance', '$500 - $800', 'Degree in Finance, Fluent in English', 'Siem Reap', 'Manage loan portfolios and client assessments.', 'Full-Time', 2, 'active'),
(3, 4, 'Hotel Manager', 'Tourism & Hospitality', '$800 - $1500', 'Leadership skills, Experience in 4-star hotels', 'Siem Reap', 'Oversee daily operations of our boutique resort.', 'Full-Time', 4, 'active'),
(4, 2, 'Digital Marketing Intern', 'Marketing & Sales', '$200 - $350', 'Fresh graduates, Creative thinking', 'Phnom Penh', 'Support our social media campaigns and analytics.', 'Internship', 0, 'active'),
(5, 3, 'Relationship Manager', 'Banking & Finance', '$1000 - $1800', 'Proven track record in sales', 'Sihanoukville', 'Build and maintain corporate client relationships.', 'Full-Time', 3, 'active');

-- 5. Insert Applications
INSERT INTO applications (job_id, seeker_id, status, cover_letter) VALUES 
(1, 5, 'reviewed', 'I have extensive experience with the required tech stack and would love to join.'),
(2, 6, 'pending', 'I am looking to transition my accounting skills into the banking sector.'),
(4, 7, 'accepted', 'I am a creative graduate eager to start my career in digital marketing.'),
(3, 9, 'rejected', 'Interested in management roles, though my background is in education.');

-- 6. Insert User Activities
INSERT INTO user_activities (seeker_id, job_category_viewed, job_id) VALUES 
(5, 'IT & Technology', 1),
(5, 'IT & Technology', 1),
(6, 'Banking & Finance', 2),
(7, 'Marketing & Sales', 4),
(8, 'Construction', NULL);

-- Password for all test accounts: password123
-- The hash above is: $2a$10$tiM99yS.bJXWmizN74ymKOpqzicewDOqoo9iHoWUuZuZkM1kyedJy

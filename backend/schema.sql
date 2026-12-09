CREATE DATABASE IF NOT EXISTS student_grievance;
USE student_grievance;
CREATE TABLE IF NOT EXISTS grievances (
 id INT AUTO_INCREMENT PRIMARY KEY,
 student_id VARCHAR(30) NOT NULL,
 student_name VARCHAR(100) NOT NULL,
 category VARCHAR(60) NOT NULL,
 subject VARCHAR(150) NOT NULL,
 description TEXT NOT NULL,
 status ENUM('Pending','In Progress','Resolved') NOT NULL DEFAULT 'Pending',
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

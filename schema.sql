-- Create database if it doesn't exist
CREATE DATABASE IF NOT EXISTS hospital_db;

-- Use the database
USE hospital_db;

-- Create patients table
CREATE TABLE IF NOT EXISTS patients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    national_id VARCHAR(14),
    passport VARCHAR(255),
    name VARCHAR(255) NOT NULL,
    age INT,
    phone_number VARCHAR(255),
    department VARCHAR(255),
    status VARCHAR(255),
    is_emergency BOOLEAN DEFAULT FALSE,
    referred_from VARCHAR(255),
    referring_doctor VARCHAR(255),
    UNIQUE KEY unique_national_id (national_id),
    UNIQUE KEY unique_passport (passport)
);

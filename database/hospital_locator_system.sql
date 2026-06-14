-- Create Database
CREATE DATABASE IF NOT EXISTS hospital_locator_system;
USE hospital_locator_system;

-- Table: users
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    phone VARCHAR(20),
    address TEXT,
    profile_image VARCHAR(255),
    user_type ENUM('user', 'admin') DEFAULT 'user',
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    last_login TIMESTAMP NULL,
    INDEX idx_email (email),
    INDEX idx_user_type (user_type)
);

-- Table: categories
CREATE TABLE categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    icon_class VARCHAR(100),
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Table: hospitals
CREATE TABLE hospitals (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(150) NOT NULL,
    description TEXT,
    address TEXT NOT NULL,
    latitude DECIMAL(10, 8) NOT NULL,
    longitude DECIMAL(11, 8) NOT NULL,
    phone VARCHAR(20),
    email VARCHAR(100),
    website VARCHAR(200),
    category_id INT,
    emergency_available BOOLEAN DEFAULT FALSE,
    emergency_phone VARCHAR(20),
    opening_time TIME,
    closing_time TIME,
    is_24_hours BOOLEAN DEFAULT FALSE,
    rating DECIMAL(3,2) DEFAULT 0,
    total_reviews INT DEFAULT 0,
    image_url VARCHAR(255),
    created_by INT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_location (latitude, longitude),
    INDEX idx_category (category_id),
    INDEX idx_emergency (emergency_available),
    INDEX idx_rating (rating DESC)
);

-- Table: hospital_images
CREATE TABLE hospital_images (
    id INT PRIMARY KEY AUTO_INCREMENT,
    hospital_id INT NOT NULL,
    image_url VARCHAR(255) NOT NULL,
    is_primary BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE,
    INDEX idx_hospital (hospital_id)
);

-- Table: reviews
CREATE TABLE reviews (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NOT NULL,
    hospital_id INT NOT NULL,
    rating INT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    is_approved BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (hospital_id) REFERENCES hospitals(id) ON DELETE CASCADE,
    UNIQUE KEY unique_user_hospital (user_id, hospital_id),
    INDEX idx_hospital_rating (hospital_id, rating),
    INDEX idx_user (user_id)
);

-- Table: admins (separate admin management)
CREATE TABLE admins (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT UNIQUE NOT NULL,
    role ENUM('super_admin', 'admin', 'moderator') DEFAULT 'admin',
    permissions JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    INDEX idx_role (role)
);

-- Table: user_activity_log
CREATE TABLE user_activity_log (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT,
    activity_type VARCHAR(50),
    description TEXT,
    ip_address VARCHAR(45),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    INDEX idx_user (user_id),
    INDEX idx_created_at (created_at)
);

-- Insert Sample Categories
INSERT INTO categories (name, description, icon_class) VALUES
('General Hospital', 'Full-service medical facilities', '🏥'),
('Specialty Clinic', 'Specialized medical care', '🏨'),
('Emergency Center', '24/7 emergency services', '🚑'),
('Pediatrics', 'Children''s healthcare', '👶'),
('Cardiology', 'Heart care specialists', '❤️'),
('Orthopedics', 'Bone and joint care', '🦴'),
('Maternity', 'Women''s health and childbirth', '🤰'),
('Mental Health', 'Psychiatric services', '🧠');

-- Insert Sample Users (password: password123)
INSERT INTO users (username, email, password_hash, full_name, phone, user_type) VALUES
('john_doe', 'john@example.com', '$2b$10$YK8wqYRrZqKpKXxXxXxXxOeZqKpKXxXxXxXxOeZqKpKXxXxXxXx', 'John Doe', '+1234567890', 'user'),
('jane_smith', 'jane@example.com', '$2b$10$YK8wqYRrZqKpKXxXxXxXxOeZqKpKXxXxXxXxOeZqKpKXxXxXxXx', 'Jane Smith', '+1234567891', 'user'),
('admin_user', 'admin@hospital.com', '$2b$10$YK8wqYRrZqKpKXxXxXxXxOeZqKpKXxXxXxXxOeZqKpKXxXxXxXx', 'System Admin', '+1234567899', 'admin');

-- Insert Admin record
INSERT INTO admins (user_id, role, permissions) VALUES
(3, 'super_admin', '{"all": true}');

-- Insert Sample Hospitals
INSERT INTO hospitals (name, description, address, latitude, longitude, phone, category_id, emergency_available, emergency_phone, rating, total_reviews, image_url, created_by) VALUES
('City General Hospital', 'Leading healthcare provider with state-of-the-art facilities', '123 Healthcare Ave, Downtown', 40.7128, -74.0060, '+1234567890', 1, TRUE, '911', 4.5, 128, 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400', 3),
('Children''s Medical Center', 'Specialized pediatric care for children of all ages', '456 Child St, Uptown', 40.7148, -74.0080, '+1234567891', 4, TRUE, '+1234567891', 4.8, 95, 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=400', 3),
('Heart Care Institute', 'Advanced cardiology and heart surgery center', '789 Heart Lane, Medical District', 40.7118, -74.0050, '+1234567892', 5, TRUE, '+1234567892', 4.7, 210, 'https://images.unsplash.com/photo-1629909613654-28e377c37b1a?w=400', 3),
('Emergency Plus', '24/7 emergency and trauma center', '321 Emergency Rd, Westside', 40.7138, -74.0070, '+1234567893', 3, TRUE, '911', 4.6, 167, 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?w=400', 3),
('Wellness Maternity Hospital', 'Comprehensive maternity and women''s health', '654 Baby Blvd, Eastside', 40.7158, -74.0040, '+1234567894', 7, TRUE, '+1234567894', 4.9, 203, 'https://images.unsplash.com/photo-1566937387352-e9789b8e92f8?w=400', 3),
('Orthopedic Specialists', 'Expert bone and joint care', '987 Bone Ave, Northside', 40.7168, -74.0090, '+1234567895', 6, FALSE, NULL, 4.4, 78, 'https://images.unsplash.com/photo-1516849671740-0e3f3eb0f34d?w=400', 3);

-- Insert Hospital Images
INSERT INTO hospital_images (hospital_id, image_url, is_primary) VALUES
(1, 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800', TRUE),
(1, 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800', FALSE),
(2, 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?w=800', TRUE),
(3, 'https://images.unsplash.com/photo-1629909613654-28e377c37b1a?w=800', TRUE);

-- Insert Sample Reviews
INSERT INTO reviews (user_id, hospital_id, rating, comment) VALUES
(1, 1, 5, 'Excellent care and friendly staff!'),
(1, 2, 4, 'Great pediatric care, very knowledgeable doctors'),
(2, 3, 5, 'Saved my life! Best heart doctors in the city'),
(2, 1, 4, 'Good hospital, slightly long waiting time');

-- Create triggers for updating hospital ratings
DELIMITER //
CREATE TRIGGER update_hospital_rating AFTER INSERT ON reviews
FOR EACH ROW
BEGIN
    UPDATE hospitals h
    SET 
        h.rating = (SELECT AVG(rating) FROM reviews WHERE hospital_id = NEW.hospital_id AND is_approved = TRUE),
        h.total_reviews = (SELECT COUNT(*) FROM reviews WHERE hospital_id = NEW.hospital_id AND is_approved = TRUE)
    WHERE h.id = NEW.hospital_id;
END//
DELIMITER ;

-- Create stored procedure for nearby hospitals search
DELIMITER //
CREATE PROCEDURE FindNearbyHospitals(
    IN p_latitude DECIMAL(10,8),
    IN p_longitude DECIMAL(11,8),
    IN p_radius_km INT
)
BEGIN
    SELECT 
        *,
        (6371 * acos(
            cos(radians(p_latitude)) * 
            cos(radians(latitude)) * 
            cos(radians(longitude) - radians(p_longitude)) + 
            sin(radians(p_latitude)) * 
            sin(radians(latitude))
        )) AS distance_km
    FROM hospitals
    WHERE is_active = TRUE
    HAVING distance_km <= p_radius_km
    ORDER BY distance_km ASC;
END//
DELIMITER ;

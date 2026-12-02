CREATE DATABASE IF NOT EXISTS cafematch CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE cafematch;
CREATE TABLE IF NOT EXISTS cafes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(50) NOT NULL,
  area VARCHAR(50) NOT NULL,
  address TEXT,
  rating FLOAT DEFAULT 0,
  review_count INT DEFAULT 0,
  rating_bayes FLOAT DEFAULT 0,
  latitude DECIMAL(9,6) NOT NULL,
  longitude DECIMAL(9,6) NOT NULL,
  opening_hours VARCHAR(200),
  price_range VARCHAR(50),
  price_vec1 FLOAT DEFAULT 0,
  price_vec2 FLOAT DEFAULT 0,
  price_vec3 FLOAT DEFAULT 0,
  price_vec4 FLOAT DEFAULT 0,
  price_imputed TINYINT(1) DEFAULT 0,
  maps_url VARCHAR(1000),
  INDEX (category), INDEX (area)
) CHARACTER SET utf8mb4;

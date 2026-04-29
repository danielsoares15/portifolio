-- Portfolio Multipersona - MySQL 8+ schema
-- Generated from current app domain model (localStorage -> relational DB)

CREATE DATABASE IF NOT EXISTS portfolio_multipersona
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE portfolio_multipersona;

-- =========================================================
-- 1) GLOBAL SITE SETTINGS / INSTALL STATE
-- =========================================================
CREATE TABLE IF NOT EXISTS site_settings (
  id TINYINT UNSIGNED NOT NULL PRIMARY KEY,
  is_installed BOOLEAN NOT NULL DEFAULT FALSE,
  installed_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT chk_site_settings_singleton CHECK (id = 1)
) ENGINE=InnoDB;

INSERT INTO site_settings (id, is_installed)
VALUES (1, FALSE)
ON DUPLICATE KEY UPDATE id = id;

-- =========================================================
-- 2) AUTH / ADMIN USERS
-- =========================================================
CREATE TABLE IF NOT EXISTS admin_users (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  last_login_at DATETIME NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT uq_admin_users_username UNIQUE (username)
) ENGINE=InnoDB;

-- =========================================================
-- 3) PROFILE (single profile, normalized language/info lists)
-- =========================================================
CREATE TABLE IF NOT EXISTS profiles (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(150) NOT NULL,
  location VARCHAR(150) NULL,
  email VARCHAR(150) NULL,
  phone VARCHAR(50) NULL,
  github_url VARCHAR(255) NULL,
  linkedin_url VARCHAR(255) NULL,
  education_text VARCHAR(255) NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS profile_languages (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  profile_id BIGINT UNSIGNED NOT NULL,
  language_name VARCHAR(80) NOT NULL,
  language_level VARCHAR(80) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_profile_languages_profile
    FOREIGN KEY (profile_id) REFERENCES profiles(id)
    ON DELETE CASCADE,
  CONSTRAINT uq_profile_language UNIQUE (profile_id, language_name)
) ENGINE=InnoDB;

CREATE INDEX idx_profile_languages_profile_order
  ON profile_languages (profile_id, sort_order, id);

CREATE TABLE IF NOT EXISTS profile_additional_info (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  profile_id BIGINT UNSIGNED NOT NULL,
  info_text VARCHAR(255) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_profile_additional_info_profile
    FOREIGN KEY (profile_id) REFERENCES profiles(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE INDEX idx_profile_additional_info_profile_order
  ON profile_additional_info (profile_id, sort_order, id);

-- =========================================================
-- 4) PERSONAS
-- =========================================================
CREATE TABLE IF NOT EXISTS personas (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(80) NOT NULL,
  title VARCHAR(100) NOT NULL,
  role_title VARCHAR(120) NOT NULL,
  description_text TEXT NOT NULL,
  color_value VARCHAR(40) NOT NULL,
  color_class VARCHAR(80) NULL,
  image_url VARCHAR(255) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT uq_personas_slug UNIQUE (slug)
) ENGINE=InnoDB;

CREATE INDEX idx_personas_active_order
  ON personas (is_active, sort_order, id);

-- =========================================================
-- 5) SKILLS
-- =========================================================
CREATE TABLE IF NOT EXISTS skills (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  persona_id BIGINT UNSIGNED NOT NULL,
  skill_name VARCHAR(100) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_skills_persona
    FOREIGN KEY (persona_id) REFERENCES personas(id)
    ON DELETE CASCADE,
  CONSTRAINT uq_skill_per_persona UNIQUE (persona_id, skill_name)
) ENGINE=InnoDB;

CREATE INDEX idx_skills_persona_order
  ON skills (persona_id, sort_order, id);

-- =========================================================
-- 6) CERTIFICATES
-- =========================================================
CREATE TABLE IF NOT EXISTS certificates (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  persona_id BIGINT UNSIGNED NOT NULL,
  cert_name VARCHAR(150) NOT NULL,
  cert_description TEXT NOT NULL,
  category VARCHAR(100) NULL,
  image_url VARCHAR(255) NULL,
  verification_url VARCHAR(255) NULL,
  issued_at DATE NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_certificates_persona
    FOREIGN KEY (persona_id) REFERENCES personas(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE INDEX idx_certificates_persona_order
  ON certificates (persona_id, sort_order, id);

-- =========================================================
-- 7) PROJECTS + PROJECT TECHNOLOGIES
-- =========================================================
CREATE TABLE IF NOT EXISTS projects (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  persona_id BIGINT UNSIGNED NOT NULL,
  project_name VARCHAR(150) NOT NULL,
  project_description TEXT NOT NULL,
  image_url VARCHAR(255) NULL,
  project_url VARCHAR(255) NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_projects_persona
    FOREIGN KEY (persona_id) REFERENCES personas(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE INDEX idx_projects_persona_order
  ON projects (persona_id, sort_order, id);

CREATE TABLE IF NOT EXISTS project_technologies (
  id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  project_id BIGINT UNSIGNED NOT NULL,
  tech_name VARCHAR(100) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_project_technologies_project
    FOREIGN KEY (project_id) REFERENCES projects(id)
    ON DELETE CASCADE,
  CONSTRAINT uq_tech_per_project UNIQUE (project_id, tech_name)
) ENGINE=InnoDB;

CREATE INDEX idx_project_technologies_project_order
  ON project_technologies (project_id, sort_order, id);

-- =========================================================
-- Optional bootstrap notes:
-- 1) Insert one profile row after install
-- 2) Insert one admin_users row with password_hash (bcrypt/argon2)
-- 3) Upsert site_settings.id = 1 with is_installed = TRUE and installed_at = NOW()
-- =========================================================

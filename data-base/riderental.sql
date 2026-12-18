-- RideEase Bike Rental - MySQL 8 schema + sample bikes
-- Optional: the app creates these tables automatically (ddl-auto=update).
-- Run manually with:  mysql -u root -p < database/riderental.sql
-- The admin account is created by the app on first start (see README), not here.

CREATE DATABASE IF NOT EXISTS riderental CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE riderental;

CREATE TABLE IF NOT EXISTS app_users (
  id                    BIGINT AUTO_INCREMENT PRIMARY KEY,
  full_name             VARCHAR(255) NOT NULL,
  email                 VARCHAR(255) NOT NULL UNIQUE,
  phone                 VARCHAR(255),
  address               VARCHAR(255),
  password_hash         VARCHAR(255) NOT NULL,
  role                  VARCHAR(255) NOT NULL DEFAULT 'CUSTOMER',
  token_hash            VARCHAR(64),
  token_expires_at      DATETIME(6),
  failed_login_attempts INT NOT NULL DEFAULT 0,
  locked_until          DATETIME(6),
  created_at            DATETIME(6)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS bike (
  id                  BIGINT AUTO_INCREMENT PRIMARY KEY,
  name                VARCHAR(255) NOT NULL,
  brand               VARCHAR(255),
  category            VARCHAR(255),
  description         VARCHAR(2000),
  image_url           VARCHAR(255),
  price_per_day       DOUBLE NOT NULL,
  available           BIT(1) NOT NULL DEFAULT b'1',
  registration_number VARCHAR(255)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS booking (
  id           BIGINT AUTO_INCREMENT PRIMARY KEY,
  user_id      BIGINT NOT NULL,
  bike_id      BIGINT NOT NULL,
  start_date   DATE NOT NULL,
  end_date     DATE NOT NULL,
  total_days   BIGINT NOT NULL,
  total_amount DOUBLE NOT NULL,
  status       VARCHAR(255),
  created_at   DATETIME(6),
  CONSTRAINT fk_booking_user FOREIGN KEY (user_id) REFERENCES app_users(id),
  CONSTRAINT fk_booking_bike FOREIGN KEY (bike_id) REFERENCES bike(id)
) ENGINE=InnoDB;

INSERT INTO bike (name, brand, category, description, image_url, price_per_day, available, registration_number)
SELECT * FROM (
  SELECT 'Royal Enfield Classic 350','Royal Enfield','Cruiser','Comfortable retro motorcycle for city and highway rides.','/images/bikes/royalenfieldclassic350.jpg',899,b'1','TN-01-RE-3501' UNION ALL
  SELECT 'KTM Duke 200','KTM','Street','Agile street bike with sporty handling.','/images/bikes/ktm390duke.jpg',1099,b'1','TN-02-KTM-2001' UNION ALL
  SELECT 'Yamaha R15 V4','Yamaha','Sports','Sporty fully-faired motorcycle for exciting rides.','/images/bikes/yamahar15v4.jpg',1299,b'1','TN-03-YAM-1501' UNION ALL
  SELECT 'Honda Activa 6G','Honda','Scooter','Easy and economical scooter for daily commuting.','/images/bike.jpg',499,b'1','TN-04-HON-0601' UNION ALL
  SELECT 'Bajaj Pulsar NS200','Bajaj','Street','Powerful commuter with a sporty character.','/images/bikes/bajajpulsarns200.jpg',799,b'1','TN-05-BAJ-2001'
) AS seed WHERE (SELECT COUNT(*) FROM bike) = 0;

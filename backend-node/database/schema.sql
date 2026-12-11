CREATE DATABASE  IF NOT EXISTS `edubridge` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_0900_ai_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;
USE `edubridge`;
-- MySQL dump 10.13  Distrib 8.0.40, for Win64 (x86_64)
--
-- Host: 127.0.0.1    Database: edubridge
-- ------------------------------------------------------
-- Server version	8.0.40

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `documents`
--

DROP TABLE IF EXISTS `documents`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `documents` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `document_type` varchar(100) NOT NULL,
  `file_name` varchar(255) NOT NULL,
  `file_path` varchar(500) NOT NULL,
  `file_size` bigint DEFAULT NULL,
  `mime_type` varchar(100) DEFAULT NULL,
  `ocr_status` enum('pending','processing','completed','failed') DEFAULT 'pending',
  `extracted_data` json DEFAULT NULL,
  `ocr_confidence` decimal(5,2) DEFAULT NULL,
  `validation_status` enum('pending','valid','invalid','needs_review') DEFAULT 'pending',
  `validation_errors` json DEFAULT NULL,
  `uploaded_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  CONSTRAINT `documents_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `documents`
--

LOCK TABLES `documents` WRITE;
/*!40000 ALTER TABLE `documents` DISABLE KEYS */;
/*!40000 ALTER TABLE `documents` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `eligibility_rules`
--

DROP TABLE IF EXISTS `eligibility_rules`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `eligibility_rules` (
  `id` int NOT NULL AUTO_INCREMENT,
  `scheme_id` int NOT NULL,
  `field_name` varchar(100) NOT NULL,
  `operator` enum('equals','not_equals','greater_than','less_than','greater_than_equal','less_than_equal','in') NOT NULL,
  `rule_value` json NOT NULL,
  `is_mandatory` tinyint(1) DEFAULT '1',
  `description` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `scheme_id` (`scheme_id`),
  CONSTRAINT `eligibility_rules_ibfk_1` FOREIGN KEY (`scheme_id`) REFERENCES `schemes` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `eligibility_rules`
--

LOCK TABLES `eligibility_rules` WRITE;
/*!40000 ALTER TABLE `eligibility_rules` DISABLE KEYS */;
INSERT INTO `eligibility_rules` VALUES (1,2,'annual_family_income','less_than_equal','250000',1,'Annual family income must not exceed Rs 250000','2026-12-11 19:15:25','2026-12-11 19:15:25'),(2,2,'percentage','greater_than_equal','75',1,'Minimum percentage is 75','2026-12-11 19:16:32','2026-12-11 19:16:32'),(3,2,'state','equals','\"Karnataka\"',1,'Student must belong to Karnataka','2026-12-11 19:16:32','2026-12-11 19:16:32'),(4,2,'education_level','equals','\"Undergraduate\"',1,'Student must be an undergraduate','2026-12-11 19:16:32','2026-12-11 19:16:32');
/*!40000 ALTER TABLE `eligibility_rules` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `recommendations`
--

DROP TABLE IF EXISTS `recommendations`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `recommendations` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `scheme_id` int NOT NULL,
  `eligibility_status` enum('eligible','not_eligible','needs_review') NOT NULL DEFAULT 'needs_review',
  `match_score` decimal(5,2) DEFAULT NULL,
  `matched_rules` json DEFAULT NULL,
  `failed_rules` json DEFAULT NULL,
  `missing_information` json DEFAULT NULL,
  `missing_documents` json DEFAULT NULL,
  `readiness_status` enum('ready','not_ready','needs_review') DEFAULT 'needs_review',
  `recommendation_reason` text,
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `unique_recommendation` (`user_id`,`scheme_id`),
  KEY `scheme_id` (`scheme_id`),
  CONSTRAINT `recommendations_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `recommendations_ibfk_2` FOREIGN KEY (`scheme_id`) REFERENCES `schemes` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `recommendations`
--

LOCK TABLES `recommendations` WRITE;
/*!40000 ALTER TABLE `recommendations` DISABLE KEYS */;
INSERT INTO `recommendations` VALUES (1,1,2,'eligible',100.00,'[{\"passed\": true, \"status\": \"Passed\", \"rule_id\": 1, \"operator\": \"less_than_equal\", \"field_name\": \"annual_family_income\", \"description\": \"Annual family income must not exceed Rs 250000\", \"is_mandatory\": true, \"student_value\": \"120000.00\", \"required_value\": 250000}, {\"passed\": true, \"status\": \"Passed\", \"rule_id\": 2, \"operator\": \"greater_than_equal\", \"field_name\": \"percentage\", \"description\": \"Minimum percentage is 75\", \"is_mandatory\": true, \"student_value\": \"92.50\", \"required_value\": 75}, {\"passed\": true, \"status\": \"Passed\", \"rule_id\": 3, \"operator\": \"equals\", \"field_name\": \"state\", \"description\": \"Student must belong to Karnataka\", \"is_mandatory\": true, \"student_value\": \"Karnataka\", \"required_value\": \"Karnataka\"}, {\"passed\": true, \"status\": \"Passed\", \"rule_id\": 4, \"operator\": \"equals\", \"field_name\": \"education_level\", \"description\": \"Student must be an undergraduate\", \"is_mandatory\": true, \"student_value\": \"Undergraduate\", \"required_value\": \"Undergraduate\"}]','[]','[]','[]','needs_review','4 of 4 rules matched','2026-12-11 19:40:50','2026-12-11 20:09:17');
/*!40000 ALTER TABLE `recommendations` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `schemes`
--

DROP TABLE IF EXISTS `schemes`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `schemes` (
  `id` int NOT NULL AUTO_INCREMENT,
  `scheme_name` varchar(255) NOT NULL,
  `description` text,
  `provider` varchar(255) DEFAULT NULL,
  `scheme_type` enum('central','state','private') NOT NULL,
  `state` varchar(100) DEFAULT NULL,
  `benefit_amount` decimal(12,2) DEFAULT NULL,
  `benefit_description` text,
  `application_start_date` date DEFAULT NULL,
  `application_deadline` date DEFAULT NULL,
  `official_url` varchar(2048) DEFAULT NULL,
  `required_documents` json DEFAULT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `schemes`
--

LOCK TABLES `schemes` WRITE;
/*!40000 ALTER TABLE `schemes` DISABLE KEYS */;
INSERT INTO `schemes` VALUES (1,'CMR Jnanadhara Trust Scholarships','Scholarship information for CMR Group students. Current eligibility and application details require official verification.','CMR Jnanadhara Trust','private','Karnataka',NULL,'Educational financial assistance',NULL,NULL,'https://www.cmrit.ac.in/',NULL,0,'2026-12-11 19:00:22','2026-12-11 19:02:01'),(2,'Temporary Test Scholarship',NULL,'Test Provider','private','Karnataka',25000.00,NULL,NULL,NULL,NULL,NULL,1,'2026-12-11 19:03:29','2026-12-11 19:32:59');
/*!40000 ALTER TABLE `schemes` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `student_profiles`
--

DROP TABLE IF EXISTS `student_profiles`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `student_profiles` (
  `id` int NOT NULL AUTO_INCREMENT,
  `user_id` int NOT NULL,
  `date_of_birth` date DEFAULT NULL,
  `gender` varchar(30) DEFAULT NULL,
  `category` varchar(50) DEFAULT NULL,
  `state` varchar(100) DEFAULT NULL,
  `district` varchar(100) DEFAULT NULL,
  `annual_family_income` decimal(12,2) DEFAULT NULL,
  `education_level` varchar(100) DEFAULT NULL,
  `institution_name` varchar(255) DEFAULT NULL,
  `course` varchar(150) DEFAULT NULL,
  `current_year` int DEFAULT NULL,
  `percentage` decimal(5,2) DEFAULT NULL,
  `is_disabled` tinyint(1) DEFAULT '0',
  `is_first_generation` tinyint(1) DEFAULT '0',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `user_id` (`user_id`),
  CONSTRAINT `student_profiles_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `student_profiles`
--

LOCK TABLES `student_profiles` WRITE;
/*!40000 ALTER TABLE `student_profiles` DISABLE KEYS */;
INSERT INTO `student_profiles` VALUES (1,1,'2004-05-15','Female','General','Karnataka','Bengaluru',120000.00,'Undergraduate','Test Engineering College','Computer Science',4,92.50,0,1,'2026-12-11 18:39:42','2026-12-11 18:41:37');
/*!40000 ALTER TABLE `student_profiles` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Table structure for table `users`
--

DROP TABLE IF EXISTS `users`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `full_name` varchar(100) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('student','admin') DEFAULT 'student',
  `created_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` timestamp NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `users`
--

LOCK TABLES `users` WRITE;
/*!40000 ALTER TABLE `users` DISABLE KEYS */;
INSERT INTO `users` VALUES (1,'Test Student','student@example.com','$2b$12$q/bWRVVCA40yyI4D2USlM.p6DuFT3NvcR.IQMIXodNEUDzIRaGiVe','student','2026-12-11 18:02:14','2026-12-11 18:02:14'),(2,'EduBridge Admin','admin@example.com','$2b$12$LDyywlG4oG5uYNeuf68oDufkO.wVVFesZOlaBj5PMcweqAeGXplYS','admin','2026-12-11 18:53:56','2026-12-11 18:54:52');
/*!40000 ALTER TABLE `users` ENABLE KEYS */;
UNLOCK TABLES;

--
-- Dumping routines for database 'edubridge'
--
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-12  2:16:28

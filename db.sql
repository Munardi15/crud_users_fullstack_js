/*
SQLyog Professional v12.5.1 (32 bit)
MySQL - 8.0.39 : Database - test_db
*********************************************************************
*/

/*!40101 SET NAMES utf8 */;

/*!40101 SET SQL_MODE=''*/;

/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;
CREATE DATABASE /*!32312 IF NOT EXISTS*/`test_db` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */ /*!80016 DEFAULT ENCRYPTION='N' */;

USE `test_db`;

/*Table structure for table `employees` */

DROP TABLE IF EXISTS `employees`;

CREATE TABLE `employees` (
  `id` int NOT NULL AUTO_INCREMENT,
  `name` varchar(150) COLLATE utf8mb4_general_ci NOT NULL,
  `email` varchar(150) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `phone` varchar(50) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `position` varchar(100) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `photo` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email` (`email`)
) ENGINE=InnoDB AUTO_INCREMENT=13 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

/*Data for the table `employees` */

insert  into `employees`(`id`,`name`,`email`,`phone`,`position`,`photo`,`created_at`,`updated_at`) values 
(1,'Budi',NULL,NULL,'Staff','1759077700829-478452886.jpeg','2025-09-28 12:48:36','2025-09-28 16:41:40'),
(3,'Budi arie',NULL,NULL,'Staff','1759077858190-221611977.jpeg','2025-09-28 16:44:18','2025-09-28 16:44:18'),
(4,'test',NULL,NULL,'test','1759078041851-50147861.jpeg','2025-09-28 16:47:21','2025-09-28 16:47:21'),
(6,'kuda',NULL,NULL,'manager','1759078723299-329209285.jpeg','2025-09-28 16:58:43','2025-09-28 16:58:43'),
(7,'Budi arie','test@mail','0219885','Staff','1759078794584-457002623.jpeg','2025-09-28 16:59:54','2025-09-28 16:59:54'),
(8,'test lagi','admin@admin.com','098210948','manager','1759079918208-82466379.jpeg','2025-09-28 17:02:05','2025-09-28 17:18:38'),
(12,'test lagi','test@mailaaaa','12414','staff','1759079512841-904436920.jpeg','2025-09-28 17:11:52','2025-09-28 17:11:52');

/*Table structure for table `users` */

DROP TABLE IF EXISTS `users`;

CREATE TABLE `users` (
  `id` int NOT NULL AUTO_INCREMENT,
  `username` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `password` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `full_name` varchar(150) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `role` varchar(50) COLLATE utf8mb4_general_ci NOT NULL,
  `created_at` datetime NOT NULL,
  `updated_at` datetime NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

/*Data for the table `users` */

insert  into `users`(`id`,`username`,`password`,`full_name`,`role`,`created_at`,`updated_at`) values 
(1,'admin','$2b$10$RBuEdeB1xVAhk.e1Dv0vmeEAbs6wMOquWSJ1XIYNk4S/G3Ri8yj26','Administrator','admin','2025-09-28 12:33:47','2025-09-28 12:33:47'),
(3,'user1','$2b$10$SWSfL6Z59FOoylfqXrB9XeFj5JPE4Wy9kyhTSO6iVw5H.jt3yc0LO','user22','staff','2025-09-28 13:26:36','2025-09-28 13:26:36'),
(4,'test','$2b$10$Mj8wOagKwMWxKNcXPQyfju6SA2og1Rmij9LhOyY3Iwu9qIVrl1rK6','test','staff','2025-09-28 14:12:30','2025-09-28 14:12:30');

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

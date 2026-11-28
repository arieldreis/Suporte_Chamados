CREATE DATABASE `suporte_web`
DEFAULT CHARACTER SET utf8mb4
DEFAULT COLLATE utf8mb4_general_ci;

USE `suporte_web`;

CREATE TABLE IF NOT EXISTS `chamados`(
	id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(100) NOT NULL,
    setor VARCHAR(60) NOT NULL,
    prioridade ENUM('baixa', 'média', 'alta') NOT NULL
);

INSERT INTO chamados (titulo, setor, prioridade) VALUES ('Projetor sem imagem', 'Laboratório 2', 'alta');
SELECT id, titulo, setor, prioridade FROM chamados;
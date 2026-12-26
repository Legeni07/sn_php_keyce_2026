-- ============================================================
--  gestion_rh.sql : modèle de base de données (FOURNI)
--  Épreuve SN de Développement PHP - B2 - Keyce Informatique
--  À importer dans phpMyAdmin (onglet « Importer »).
--  Attention : le script supprime puis recrée la base gestion_rh.
-- ============================================================

SET NAMES utf8mb4;

DROP DATABASE IF EXISTS gestion_rh;
CREATE DATABASE gestion_rh CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE gestion_rh;

-- ------------------------------------------------------------
--  Comptes autorisés à se connecter à l'application
-- ------------------------------------------------------------
CREATE TABLE utilisateurs (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    nom           VARCHAR(80)  NOT NULL,
    email         VARCHAR(100) NOT NULL UNIQUE,
    mot_de_passe  VARCHAR(255) NOT NULL COMMENT 'Haché avec password_hash()',
    date_creation DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- ------------------------------------------------------------
--  Départements de l'entreprise
-- ------------------------------------------------------------
CREATE TABLE departements (
    id  INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(60) NOT NULL UNIQUE
) ENGINE=InnoDB;

-- ------------------------------------------------------------
--  Employés (montants en FCFA, sans décimales)
-- ------------------------------------------------------------
CREATE TABLE employes (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    matricule       VARCHAR(10)  NOT NULL UNIQUE COMMENT 'Ex : EMP-0001',
    nom             VARCHAR(60)  NOT NULL,
    prenom          VARCHAR(60)  NOT NULL,
    email           VARCHAR(100) NOT NULL UNIQUE,
    telephone       VARCHAR(20)  NULL,
    poste           VARCHAR(80)  NOT NULL,
    departement_id  INT          NOT NULL,
    date_embauche   DATE         NOT NULL,
    numero_cnps     VARCHAR(20)  NULL,
    salaire_base    INT UNSIGNED NOT NULL,
    prime_logement  INT UNSIGNED NOT NULL DEFAULT 0,
    prime_transport INT UNSIGNED NOT NULL DEFAULT 0,
    statut          ENUM('actif','suspendu','sorti') NOT NULL DEFAULT 'actif',
    CONSTRAINT fk_employe_departement
        FOREIGN KEY (departement_id) REFERENCES departements(id)
) ENGINE=InnoDB;

-- ------------------------------------------------------------
--  Bulletins de paie : un seul bulletin par employé et par mois.
--  Les montants sont recopiés dans le bulletin : une augmentation
--  ultérieure ne doit pas modifier les anciens bulletins.
-- ------------------------------------------------------------
CREATE TABLE bulletins (
    id                   INT AUTO_INCREMENT PRIMARY KEY,
    reference            VARCHAR(20)  NOT NULL UNIQUE COMMENT 'Ex : BUL-2026-11-0001',
    employe_id           INT          NOT NULL,
    mois                 TINYINT UNSIGNED  NOT NULL COMMENT '1 à 12',
    annee                SMALLINT UNSIGNED NOT NULL,
    salaire_base         INT UNSIGNED NOT NULL,
    prime_logement       INT UNSIGNED NOT NULL DEFAULT 0,
    prime_transport      INT UNSIGNED NOT NULL DEFAULT 0,
    prime_exceptionnelle INT UNSIGNED NOT NULL DEFAULT 0,
    salaire_brut         INT UNSIGNED NOT NULL,
    cnps                 INT UNSIGNED NOT NULL,
    irpp                 INT UNSIGNED NOT NULL,
    cac                  INT UNSIGNED NOT NULL,
    credit_foncier       INT UNSIGNED NOT NULL,
    total_retenues       INT UNSIGNED NOT NULL,
    salaire_net          INT UNSIGNED NOT NULL,
    date_generation      DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT uq_bulletin_periode UNIQUE (employe_id, mois, annee),
    CONSTRAINT fk_bulletin_employe
        FOREIGN KEY (employe_id) REFERENCES employes(id)
) ENGINE=InnoDB;

-- ============================================================
--  Données de test (personnes fictives)
-- ============================================================

-- Compte de test : admin@gestion-rh.test / Keyce@2026
INSERT INTO utilisateurs (nom, email, mot_de_passe) VALUES
('Responsable RH', 'admin@gestion-rh.test', '$2y$10$SfQN2eQbjRJ3osTmo8zw.Ob/9QqcOSWZ4u1ucsi9amGVVLIjU6qtC');

INSERT INTO departements (id, nom) VALUES
(1, 'Direction générale'),
(2, 'Informatique'),
(3, 'Comptabilité'),
(4, 'Ressources humaines'),
(5, 'Commercial');

INSERT INTO employes
(id, matricule, nom, prenom, email, telephone, poste, departement_id, date_embauche, numero_cnps, salaire_base, prime_logement, prime_transport, statut) VALUES
(1, 'EMP-0001', 'MBARGA',  'Alain',     'alain.mbarga@gestion-rh.test',     '600 00 00 01', 'Directeur général',     1, '2018-01-08', 'CNPS-000001', 850000, 150000, 50000, 'actif'),
(2, 'EMP-0002', 'NGONO',   'Clarisse',  'clarisse.ngono@gestion-rh.test',   '600 00 00 02', 'Développeuse web',      2, '2021-03-15', 'CNPS-000002', 350000,  50000, 25000, 'actif'),
(3, 'EMP-0003', 'TCHOUA',  'Bertrand',  'bertrand.tchoua@gestion-rh.test',  '600 00 00 03', 'Administrateur réseau', 2, '2020-09-01', 'CNPS-000003', 300000,  45000, 25000, 'actif'),
(4, 'EMP-0004', 'FOTSING', 'Mireille',  'mireille.fotsing@gestion-rh.test', '600 00 00 04', 'Chef comptable',        3, '2019-05-20', 'CNPS-000004', 420000,  60000, 30000, 'actif'),
(5, 'EMP-0005', 'ABENA',   'Solange',   'solange.abena@gestion-rh.test',    '600 00 00 05', 'Assistante RH',         4, '2023-02-01', 'CNPS-000005', 180000,  30000, 20000, 'actif'),
(6, 'EMP-0006', 'HAMADOU', 'Ibrahim',   'ibrahim.hamadou@gestion-rh.test',  '600 00 00 06', 'Commercial terrain',    5, '2022-11-14', 'CNPS-000006', 150000,  25000, 30000, 'actif'),
(7, 'EMP-0007', 'EKOTTO',  'Paul',      'paul.ekotto@gestion-rh.test',      NULL,           'Agent d''accueil',      4, '2024-07-01', NULL,          60000,       0, 10000, 'actif'),
(8, 'EMP-0008', 'KAMDEM',  'Josiane',   'josiane.kamdem@gestion-rh.test',   '600 00 00 08', 'Commerciale',           5, '2020-01-06', 'CNPS-000008', 160000,  25000, 30000, 'suspendu');

INSERT INTO bulletins
(reference, employe_id, mois, annee, salaire_base, prime_logement, prime_transport, prime_exceptionnelle, salaire_brut, cnps, irpp, cac, credit_foncier, total_retenues, salaire_net, date_generation) VALUES
('BUL-2026-11-0002', 2, 11, 2026, 350000, 50000, 25000, 0, 425000, 17850, 27364, 2736, 4250, 52200, 372800, '2026-11-28 10:00:00'),
('BUL-2026-11-0004', 4, 11, 2026, 420000, 60000, 30000, 50000, 560000, 23520, 48370, 4837, 5600, 82327, 477673, '2026-11-28 10:00:00'),
('BUL-2026-11-0007', 7, 11, 2026, 60000, 0, 10000, 0, 70000, 2940, 439, 44, 700, 4123, 65877, '2026-11-28 10:00:00');

CREATE TABLE organisations (
    organisation_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    address VARCHAR(255)
);


CREATE TABLE domains (
    domain_id INT AUTO_INCREMENT PRIMARY KEY,
    program VARCHAR(255)
);

CREATE TABLE specialisation (
    specialisation_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255)
);

CREATE TABLE placement (
    placement_id INT AUTO_INCREMENT PRIMARY KEY,
    organisation_id INT,
    profile VARCHAR(255),
    description TEXT,
    minimum_grade FLOAT,
    maximum_intake INT,
    FOREIGN KEY (organisation_id) REFERENCES organisations(organisation_id)
);

CREATE TABLE placement_filter (
    id INT AUTO_INCREMENT PRIMARY KEY,
    placement_id INT,
    domain_id INT NULL,
    specialisation_id INT NULL,
    FOREIGN KEY (placement_id) REFERENCES placement(placement_id),
    FOREIGN KEY (domain_id) REFERENCES domains(domain_id),
    FOREIGN KEY (specialisation_id) REFERENCES specialisation(specialisation_id)
);

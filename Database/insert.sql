INSERT INTO organisations(name,address)
VALUES
('Google','Bangalore'),
('Analog\040Devices','Hyderabad'),
('Amazon','Chennai'),
('Microsoft', 'Hyderabad'),
('Apple', 'Bengaluru'),
('Intel', 'Pune'),
('Infosys', 'Mysuru'),
('Wipro', 'Bengaluru'),
('TCS', 'Mumbai'),
('Deloitte', 'Gurugram'),
('Accenture', 'Bengaluru'),
('IBM', 'Hyderabad'),
('Cisco', 'Bengaluru');


INSERT INTO domains (program) VALUES
('BTech CSE'),
('BTech ECE'),
('BTech Mechanical'),
('BTech Civil'),
('MTech Data Science'),
('MTech AI & ML'),
('MSc Mathematics'),
('MSc Physics'),
('PhD Computer Science'),
('PhD Electronics');

INSERT INTO specialisation (name) VALUES
('Artificial Intelligence'),
('Machine Learning'),
('Computer Networks'),
('Cybersecurity'),
('Software Engineering'),
('Embedded Systems'),
('Signal Processing'),
('Robotics'),
('Cloud Computing'),
('Distributed Systems');


SELECT * FROM domains;
SELECT * FROM organisations;
SELECT * FROM placement;
SELECT * FROM placement_filter;
SELECT * FROM specialisation;


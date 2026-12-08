INSERT INTO authors (name, email, bio)
VALUES
('Christopher López', 'christopher@example.com', 'Desarrollador frontend'),
('Angel Huantes', 'angel@example.com', 'Desarrollador backend'),
('Esther Soriano', 'esther@example.com', 'Estudiante de programación')
ON CONFLICT (email) DO NOTHING;

INSERT INTO posts (author_id, title, content, published)
VALUES 
(
    (SELECT id FROM authors WHERE email = 'christopher@example.com'),
    'Introducción a HTML',
    'HTML permite estructurar páginas web.',
    TRUE
),

(
    (SELECT id FROM authors WHERE email = 'esther@example.com'),
    'Aprendiendo PostgreSQL',
    'PostgreSQL es una base de datos relacional.',
    TRUE
),

(
    (SELECT id FROM authors WHERE email = 'esther@example.com'),
    'Aprendiendo JavaScript',
    'JavaScript permite desarrollar aplicaciones web.',
    TRUE
);








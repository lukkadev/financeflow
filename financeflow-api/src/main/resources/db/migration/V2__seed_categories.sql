INSERT INTO categories (name, icon, color, applies_to, active, created_at, updated_at) VALUES
('Alimentacao',   'utensils',     '#F97316', 'EXPENSE', TRUE, NOW(6), NOW(6)),
('Transporte',    'car',          '#0EA5E9', 'EXPENSE', TRUE, NOW(6), NOW(6)),
('Moradia',       'home',         '#8B5CF6', 'EXPENSE', TRUE, NOW(6), NOW(6)),
('Saude',         'heart-pulse',  '#EF4444', 'EXPENSE', TRUE, NOW(6), NOW(6)),
('Estudos',       'book-open',    '#10B981', 'EXPENSE', TRUE, NOW(6), NOW(6)),
('Lazer',         'gamepad',      '#EC4899', 'EXPENSE', TRUE, NOW(6), NOW(6)),
('Outros',        'box',          '#64748B', NULL,      TRUE, NOW(6), NOW(6)),
('Salario',       'briefcase',    '#22C55E', 'INCOME',  TRUE, NOW(6), NOW(6)),
('Investimentos', 'trending-up',  '#0891B2', 'INCOME',  TRUE, NOW(6), NOW(6)),
('Freelance',     'laptop',       '#A855F7', 'INCOME',  TRUE, NOW(6), NOW(6));

-- The content of the design proposal, taken from the old site on 30 December 2026.

INSERT INTO course (id, position, name, code, description, instructor, status) VALUES
  ('programming', 1, 'Programming Fundamentals', 'CCS 3271', 'Problem solving in Java: selections, loops, methods and arrays.', 'Dr. Sami Saad Albouq', 'open'),
  ('web', 2, 'Web Application Development', '', '', 'Dr. Sami Saad Albouq', 'soon');

INSERT INTO chapter (id, position, title, short) VALUES
  (1, 1, 'Introduction to Computers, Programs, and Java', 'Intro to Java'),
  (2, 2, 'Elementary Programming', 'Elementary programming'),
  (3, 3, 'Selections', 'Selections'),
  (4, 4, 'Mathematical Functions, Characters, and Strings', 'Math, characters, strings'),
  (5, 5, 'Loops', 'Loops'),
  (6, 6, 'Methods', 'Methods'),
  (7, 7, 'Single-Dimensional Arrays', 'Arrays'),
  (8, 8, 'Multidimensional Arrays', 'Multi-dimensional arrays');

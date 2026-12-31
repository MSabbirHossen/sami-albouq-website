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

INSERT INTO schedule_row (id, position, from_week, to_week, topic, due, chapter_id) VALUES
  (1, 1, 1, 2, 'Introduction to Computers, Programs, and Java', '', 1),
  (2, 2, 3, 4, 'Elementary Programming', 'Assignment 1 due', 2),
  (3, 3, 5, 6, 'Selections', '', 3),
  (4, 4, 7, 8, 'Mathematical Functions, Characters, and Strings', 'Midterm exam', 4),
  (5, 5, 9, 10, 'Loops', 'Assignment 2 due', 5),
  (6, 6, 11, 12, 'Methods', 'Assignment 3 due', 6),
  (7, 7, 13, 14, 'Single-Dimensional Arrays', 'Assignment 4 due', 7),
  (8, 8, 15, 15, 'Multidimensional Arrays', '', 8),
  (9, 9, 16, 16, 'Review for the final exam', 'Final exam', NULL);

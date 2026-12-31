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

INSERT INTO file (id, chapter_id, type, name, file_name, size, url, visible, created_at) VALUES
  ('ch1-slides', 1, 'slides', 'Slides', 'chapter-1.pdf', 724992, 'https://www.dropbox.com/scl/fi/y472kwd33s70f5wenxcmg/chapter-1.pdf?rlkey=11zjfutrts45np1vb7cjlg91j&dl=0', 1, 1),
  ('ch1-lab-0', 1, 'lab', 'Lab 0', 'Lab-0.pdf', 115712, 'https://www.dropbox.com/scl/fi/yrswcu2odv23toks8vu1q/Lab-0.pdf?rlkey=45lp9712z12nt5a8y037ny8ag&dl=0', 1, 2),
  ('ch1-lab-1', 1, 'lab', 'Lab 1', 'Lab-1-1.pdf', 98304, 'https://www.dropbox.com/scl/fi/6wczhwtyuwwuqlr2qzlob/Lab-1-1.pdf?rlkey=f2mobe9erx6bszcgknn1nujwe&dl=0', 1, 3),
  ('ch1-lab-2', 1, 'lab', 'Lab 2', 'Lab-1-2.pdf', 122880, 'https://www.dropbox.com/scl/fi/fg0ew21ds75q6tyscg7vl/Lab-1-2.pdf?rlkey=1gfvav4h2w25c3y6tgcozexic&dl=0', 1, 4),
  ('ch2-slides-part-1', 2, 'slides', 'Slides, part 1', 'chapter-2_1.pdf', 735232, 'https://www.dropbox.com/scl/fi/tict0uxnuv3l0zgtx9m2r/chapter-2_1.pdf?rlkey=c861jpz5v7jn5b2t5ozi6h4jv&dl=0', 1, 5),
  ('ch2-slides-part-2', 2, 'slides', 'Slides, part 2', 'chapter-2-2.pdf', 999424, 'https://www.dropbox.com/scl/fi/vhk4flyqy4thxrlulgdim/chapter-2-2.pdf?rlkey=qcoieyqjl6k9u6hp2j7y1oimn&dl=0', 1, 6),
  ('ch2-lab-1', 2, 'lab', 'Lab 1', 'Lab-2_1.pdf', 118784, 'https://www.dropbox.com/scl/fi/bi592ltke5kn62q4kaud0/Lab-2_1.pdf?rlkey=dno3fnb323ble3z9f9yn8gu62&dl=0', 1, 7),
  ('ch3-slides', 3, 'slides', 'Slides', 'chapter-3.pdf', 346112, 'https://www.dropbox.com/scl/fi/hvmcm23qpwsyh8ch9vqpu/chapter-3.pdf?rlkey=o8ke13b1gt7z6235nxg7789cq&dl=0', 1, 8),
  ('ch3-lab-1', 3, 'lab', 'Lab 1', 'Lab-3.pdf', 146432, 'https://www.dropbox.com/scl/fi/frr86ndq7k6x8r8q2gll1/Lab-3.pdf?rlkey=vf55kbljj7rmrjkc5owcgsse3&dl=0', 1, 9),
  ('ch4-slides', 4, 'slides', 'Slides', 'chapter-4.pdf', 1258291, 'https://www.dropbox.com/scl/fi/pyorpcffbq0y73ktwob1k/chapter-4.pdf?rlkey=0ld1iln55u42u28dtkwuso6cd&dl=0', 1, 10),
  ('ch4-lab-1', 4, 'lab', 'Lab 1', 'Lab-4.pdf', 102400, 'https://www.dropbox.com/scl/fi/x9fui09hc6ugbz9f3bf1r/Lab-4.pdf?rlkey=3pvj1zhxp5fzkx6ksa28ha8sq&dl=0', 1, 11),
  ('ch5-slides', 5, 'slides', 'Slides', 'chapter-5.pdf', 373760, 'https://www.dropbox.com/scl/fi/jo5li26ej06ixpsyi8f6o/chapter-5.pdf?rlkey=foizby4fcq895b9mnm0vwfz1v&dl=0', 1, 12),
  ('ch5-lab-1', 5, 'lab', 'Lab 1', 'Lab-5.pdf', 101376, 'https://www.dropbox.com/scl/fi/2lvs74iigi3qou6td6h0d/Lab-5.pdf?rlkey=ckqih5qpswh41n1orsf7y57yd&dl=0', 1, 13),
  ('ch6-slides', 6, 'slides', 'Slides', 'Chapter-6-1.ppt', 1153434, 'https://www.dropbox.com/scl/fi/g6919psgz3c4c8n5lhnuh/Chapter-6-1.ppt?rlkey=hsgvnrunsodeya2854k4sts1f&dl=0', 1, 14),
  ('ch6-lab-1', 6, 'lab', 'Lab 1', 'Lab-6.pdf', 71680, 'https://www.dropbox.com/scl/fi/b7ho0etefer0c4hbm0t6h/Lab-6.pdf?rlkey=uutr3w2sf9vviu2vqiyu0mpd1&dl=0', 1, 15),
  ('ch7-slides', 7, 'slides', 'Slides', 'chapter-7.pdf', 322560, 'https://www.dropbox.com/scl/fi/ar1nxw0v4r6x9w74jjvnc/chapter-7.pdf?rlkey=rk2gok7sb4lp6dfd0pgi95l0a&dl=0', 1, 16),
  ('ch7-lab-1', 7, 'lab', 'Lab 1', 'Lab-7.pdf', 94208, 'https://www.dropbox.com/scl/fi/8oamfcfbqt2rxng5jac59/Lab-7.pdf?rlkey=iybl774lil55tiga9nx5jyyaf&dl=0', 1, 17),
  ('sample-folder', NULL, 'sample', 'Sample folder', 'ch01_SamiAlbouq-2.zip', 0, 'https://www.dropbox.com/scl/fi/9m74bej4q000ofgwq3zu7/ch01_SamiAlbouq-2.zip?rlkey=xm33d2oeza2dsfuvclt6p3nnh&st=6eg0uvkd&dl=0', 1, 18);

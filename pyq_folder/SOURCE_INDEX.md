# Local Authentic PYQ Document Repository (`pyq_folder/`)

This directory stores all verified source question papers, syllabi, and practice sets locally before parsing and extraction into the database.

---

## 📂 Active Source PDFs in `pyq_folder/`

| File Name | Exam / Domain | Target Subjects / Sections | File Size | Description |
| :--- | :--- | :--- | :--- | :--- |
| **`Bihar_STET_Art_of_Teaching.pdf`** | Bihar STET Paper I & II | Art of Teaching (शिक्षण की कला) | 1.15 MB | Official pedagogy, lesson planning, Bloom's taxonomy, and micro-teaching notes & questions |
| **`Bihar_STET_Paper2_Computer_Science_Syllabus.pdf`** | Bihar STET Paper II (Code 226) | Computer Science (100 Marks) | 1.00 MB | Official BSEB 16-Unit curriculum specification and examination guidelines |
| **`Teaching_Exam_Computer_Science_Questions.pdf`** | PGT / TGT Computer Science | Core CS (OS, Networks, DBMS, DSA, COA) | 7.54 MB | Comprehensive question booklet for competitive computer science teaching examinations |
| **`COA_Computer_Fundamentals_Questions.pdf`** | Computer Organization & Architecture | Architecture, Logic Gates, Registers | 0.61 MB | Topic-wise question set covering microprocessors, memory hierarchy, and PLDs |
| **`Gate_CSE_PYQ_Reference.pdf`** | GATE CSE / State PGT CS Benchmark | Core Technical Computer Science | 28.9 MB | Exhaustive 2000–2026 CS past paper archive for cross-referencing standard academic questions |

---

## 🛠 Extraction & Pipeline Status
- **Extraction Engine:** `pdf-parse` (v2) Node parser configured.
- **Classification Schema:** Mapped to 15 chapters and 43 topics.
- **Ingestion Destination:** `public.questions`, `public.question_options`, `public.question_sources`, and `public.explanations`.


import * as SQLite from 'expo-sqlite';

let dbInstance = null;

const SEED_CLASSES = [
  'CD_CNTT18A',
  'CD_CNTT18B',
  'CD_CNTT18C',
];

const SEED_STUDENTS = [
  ['SV01', 'A Nguyên', 'nguyena@ntc.edu.vn', '0901000001', 8.5],
  ['SV02', 'Trần Minh Khôi', 'khoitm@ntc.edu.vn', '0901000002', 7.8],
  ['SV03', 'Lê Thị Thu Hà', 'halt@ntc.edu.vn', '0901000003', 9.0],
  ['SV04', 'Phạm Quốc Bảo', 'baopq@ntc.edu.vn', '0901000004', 6.9],
  ['SV05', 'Nguyễn Hoàng Nam', 'namnh@ntc.edu.vn', '0901000005', 8.2],
  ['SV06', 'Đặng Mỹ Linh', 'linhdm@ntc.edu.vn', '0901000006', 7.4],
  ['SV07', 'Võ Đức Anh', 'anhvd@ntc.edu.vn', '0901000007', 8.8],
  ['SV08', 'Bùi Khánh Vy', 'vybk@ntc.edu.vn', '0901000008', 9.2],
  ['SV09', 'Phan Gia Huy', 'huypg@ntc.edu.vn', '0901000009', 6.5],
  ['SV10', 'Ngô Thảo Nhi', 'nhint@ntc.edu.vn', '0901000010', 8.0],
  ['SV11', 'Đỗ Tuấn Kiệt', 'kietdt@ntc.edu.vn', '0901000011', 7.6],
  ['SV12', 'Hồ Ngọc Mai', 'maihn@ntc.edu.vn', '0901000012', 8.7],
  ['SV13', 'Lưu Quang Vinh', 'vinhlq@ntc.edu.vn', '0901000013', 7.1],
  ['SV14', 'Trịnh Phương Thảo', 'thaotp@ntc.edu.vn', '0901000014', 8.9],
  ['SV15', 'Mai Hữu Nghĩa', 'nghiamh@ntc.edu.vn', '0901000015', 6.8],
  ['SV16', 'Lý Yến Nhi', 'nhily@ntc.edu.vn', '0901000016', 9.1],
  ['SV17', 'Dương Văn Phúc', 'phucdv@ntc.edu.vn', '0901000017', 7.5],
  ['SV18', 'Tạ Kim Ngân', 'ngantk@ntc.edu.vn', '0901000018', 8.4],
  ['SV19', 'Châu Minh Nhật', 'nhatcm@ntc.edu.vn', '0901000019', 7.2],
  ['SV20', 'Huỳnh Bảo Trâm', 'tramhb@ntc.edu.vn', '0901000020', 8.6],
];

export async function getDatabase() {
  if (dbInstance) return dbInstance;
  dbInstance = await SQLite.openDatabaseAsync('student_manager.db');
  await dbInstance.execAsync(`
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );
    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_id INTEGER NOT NULL,
      code TEXT NOT NULL UNIQUE,
      fullname TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      score REAL NOT NULL CHECK (score >= 0 AND score <= 10),
      FOREIGN KEY (class_id) REFERENCES classes(id) ON DELETE RESTRICT
    );
  `);
  await seedInitialData(dbInstance);
  return dbInstance;
}

async function seedInitialData(db) {
  const row = await db.getFirstAsync('SELECT COUNT(*) AS total FROM classes');
  if ((row?.total ?? 0) > 0) return;

  for (const name of SEED_CLASSES) {
    await db.runAsync('INSERT OR IGNORE INTO classes (name) VALUES (?);', [name]);
  }

  const classRows = await db.getAllAsync('SELECT id, name FROM classes ORDER BY id ASC');
  if (classRows.length < 3) return;

  for (let i = 0; i < SEED_STUDENTS.length; i += 1) {
    const [code, fullname, email, phone, score] = SEED_STUDENTS[i];
    const targetClass = classRows[i % classRows.length];
    await db.runAsync(
      `INSERT OR IGNORE INTO students (class_id, code, fullname, email, phone, score)
       VALUES (?, ?, ?, ?, ?, ?);`,
      [targetClass.id, code, fullname, email, phone, score]
    );
  }
}

export async function getClasses() {
  const db = await getDatabase();
  return db.getAllAsync('SELECT id, name FROM classes ORDER BY name ASC');
}

export async function getClassStats() {
  const db = await getDatabase();
  return db.getAllAsync(`
    SELECT
      c.id,
      c.name,
      COUNT(s.id) AS student_count,
      ROUND(COALESCE(AVG(s.score), 0), 2) AS avg_score
    FROM classes c
    LEFT JOIN students s ON s.class_id = c.id
    GROUP BY c.id, c.name
    ORDER BY c.name ASC
  `);
}

export async function addClass(name) {
  const trimmed = name.trim();
  if (!trimmed) throw new Error('Tên lớp không được để trống.');
  const db = await getDatabase();
  const existed = await db.getFirstAsync('SELECT id FROM classes WHERE LOWER(name) = LOWER(?);', [trimmed]);
  if (existed) throw new Error('Tên lớp đã tồn tại.');
  await db.runAsync('INSERT INTO classes (name) VALUES (?);', [trimmed]);
}

export async function updateClass(id, name) {
  const trimmed = name.trim();
  if (!trimmed) throw new Error('Tên lớp không được để trống.');
  const db = await getDatabase();
  const existed = await db.getFirstAsync(
    'SELECT id FROM classes WHERE LOWER(name) = LOWER(?) AND id != ?;',
    [trimmed, id]
  );
  if (existed) throw new Error('Tên lớp đã tồn tại.');
  await db.runAsync('UPDATE classes SET name = ? WHERE id = ?;', [trimmed, id]);
}

export async function deleteClass(id) {
  const db = await getDatabase();
  const countRow = await db.getFirstAsync(
    'SELECT COUNT(*) AS total FROM students WHERE class_id = ?;',
    [id]
  );
  if ((countRow?.total ?? 0) > 0) {
    throw new Error('Không thể xóa lớp đang có sinh viên.');
  }
  await db.runAsync('DELETE FROM classes WHERE id = ?;', [id]);
}

export async function getStudents({ search = '', classId = null, sortBy = 'fullname', sortDir = 'ASC' }) {
  const db = await getDatabase();
  const conditions = [];
  const params = [];

  if (classId !== null && classId !== undefined) {
    conditions.push('s.class_id = ?');
    params.push(classId);
  }

  const keyword = search.trim();
  if (keyword) {
    conditions.push('(s.code LIKE ? OR s.fullname LIKE ?)');
    params.push(`%${keyword}%`, `%${keyword}%`);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const orderCol = sortBy === 'score' ? 's.score' : 's.fullname';
  const orderDir = sortDir === 'DESC' ? 'DESC' : 'ASC';

  return db.getAllAsync(
    `SELECT
      s.id,
      s.class_id,
      c.name AS class_name,
      s.code,
      s.fullname,
      s.email,
      s.phone,
      s.score
     FROM students s
     INNER JOIN classes c ON c.id = s.class_id
     ${whereClause}
     ORDER BY ${orderCol} ${orderDir}, s.code ASC`,
    params
  );
}

function validateStudentInput(payload) {
  const code = payload.code.trim().toUpperCase();
  const fullname = payload.fullname.trim();
  const email = payload.email.trim();
  const phone = payload.phone.trim();
  const score = Number(payload.score);

  if (!payload.class_id) throw new Error('Vui lòng chọn lớp học.');
  if (!code) throw new Error('Mã sinh viên không được để trống.');
  if (!fullname) throw new Error('Họ tên không được để trống.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Email không hợp lệ.');
  if (!/^[0-9]{9,12}$/.test(phone)) throw new Error('Số điện thoại phải gồm 9–12 chữ số.');
  if (Number.isNaN(score) || score < 0 || score > 10) throw new Error('Điểm phải nằm trong khoảng 0–10.');

  return { class_id: Number(payload.class_id), code, fullname, email, phone, score };
}

export async function addStudent(payload) {
  const data = validateStudentInput(payload);
  const db = await getDatabase();
  const dup = await db.getFirstAsync(
    'SELECT id FROM students WHERE UPPER(code) = ?;',
    [data.code]
  );
  if (dup) throw new Error(`Mã sinh viên ${data.code} đã tồn tại.`);

  await db.runAsync(
    `INSERT INTO students (class_id, code, fullname, email, phone, score)
     VALUES (?, ?, ?, ?, ?, ?);`,
    [data.class_id, data.code, data.fullname, data.email, data.phone, data.score]
  );
}

export async function updateStudent(id, payload) {
  const data = validateStudentInput(payload);
  const db = await getDatabase();
  const dup = await db.getFirstAsync(
    'SELECT id FROM students WHERE UPPER(code) = ? AND id != ?;',
    [data.code, id]
  );
  if (dup) throw new Error(`Mã sinh viên ${data.code} đã tồn tại.`);

  await db.runAsync(
    `UPDATE students
     SET class_id = ?, code = ?, fullname = ?, email = ?, phone = ?, score = ?
     WHERE id = ?;`,
    [data.class_id, data.code, data.fullname, data.email, data.phone, data.score, id]
  );
}

export async function deleteStudent(id) {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM students WHERE id = ?;', [id]);
}
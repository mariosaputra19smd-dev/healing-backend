const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'healing.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      passwordHash TEXT NOT NULL,
      createdAt TEXT NOT NULL,
      settings TEXT DEFAULT '{}',
      progress TEXT DEFAULT '{}',
      pet TEXT DEFAULT '{}'
    )
  `);
});

function getAllUsers() {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM users', (err, rows) => {
      if (err) reject(err);
      else resolve(rows.map(row => ({
        ...row,
        settings: JSON.parse(row.settings || '{}'),
        progress: JSON.parse(row.progress || '{}'),
        pet: JSON.parse(row.pet || '{}'),
      })));
    });
  });
}

function saveUser(user) {
  return new Promise((resolve, reject) => {
    const { id, name, email, passwordHash, createdAt, settings, progress, pet } = user;
    const settingsJson = JSON.stringify(settings || {});
    const progressJson = JSON.stringify(progress || {});
    const petJson = JSON.stringify(pet || {});

    if (id) {
      db.run(
        'UPDATE users SET name = ?, email = ?, passwordHash = ?, createdAt = ?, settings = ?, progress = ?, pet = ? WHERE id = ?',
        [name, email, passwordHash, createdAt, settingsJson, progressJson, petJson, id],
        function(err) {
          if (err) reject(err);
          else resolve(user);
        }
      );
    } else {
      db.run(
        'INSERT INTO users (name, email, passwordHash, createdAt, settings, progress, pet) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [name, email, passwordHash, createdAt, settingsJson, progressJson, petJson],
        function(err) {
          if (err) reject(err);
          else {
            user.id = this.lastID;
            resolve(user);
          }
        }
      );
    }
  });
}

function findUserByEmail(email) {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM users WHERE email = ?', [email.toLowerCase().trim()], (err, row) => {
      if (err) reject(err);
      else if (row) {
        resolve({
          ...row,
          settings: JSON.parse(row.settings || '{}'),
          progress: JSON.parse(row.progress || '{}'),
          pet: JSON.parse(row.pet || '{}'),
        });
      } else {
        resolve(null);
      }
    });
  });
}

function close() {
  db.close();
}

module.exports = {
  getAllUsers,
  saveUser,
  findUserByEmail,
  close,
};

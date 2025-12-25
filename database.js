import * as SQLite from 'expo-sqlite';

// Ouvrir / créer la base de données
const db = SQLite.openDatabaseSync('notes.db');

// Initialisation de la base
export const initDB = async () => {
  await db.execAsync(
    `CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      text TEXT
    );`
  );
};

// Récupérer toutes les notes
export const getNotes = async () => {
  const rows = await db.getAllAsync('SELECT * FROM notes;');
  return rows; // tableau d’objets { id, text }
};

// Ajouter une note
export const addNote = async (text) => {
  await db.runAsync(
    'INSERT INTO notes (text) VALUES (?);',
    [text]
  );
};

// Supprimer une note
export const deleteNote = async (id) => {
  await db.runAsync(
    'DELETE FROM notes WHERE id = ?;',
    [id]
  );
};

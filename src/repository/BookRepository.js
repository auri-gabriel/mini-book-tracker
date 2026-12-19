const db = require('../models/db');

class BookRepository {
  constructor(database) {
    this.db = database;
  }

  getAll() {
    return new Promise((resolve, reject) => {
      this.db.all('SELECT * FROM books ORDER BY id DESC', [], (error, books) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(books);
      });
    });
  }

  addBook(book) {
    const { title, author, status } = book;

    return new Promise((resolve, reject) => {
      this.db.run(
        'INSERT INTO books (title, author, status) VALUES (?, ?, ?)',
        [title, author, status],
        function onInsert(error) {
          if (error) {
            reject(error);
            return;
          }

          resolve({ id: this.lastID, title, author, status });
        }
      );
    });
  }

  getBook(id) {
    return new Promise((resolve, reject) => {
      this.db.get('SELECT * FROM books WHERE id = ?', [id], (error, book) => {
        if (error) {
          reject(error);
          return;
        }

        resolve(book);
      });
    });
  }

  deleteBook(id) {
    return new Promise((resolve, reject) => {
      this.db.run('DELETE FROM books WHERE id = ?', [id], function onDelete(error) {
        if (error) {
          reject(error);
          return;
        }

        resolve(this.changes > 0);
      });
    });
  }
}

module.exports = new BookRepository(db);

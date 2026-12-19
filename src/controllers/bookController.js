const bookRepository = require('../repository/BookRepository');

exports.index = async (req, res, next) => {
  try {
    const books = await bookRepository.getAll();
    res.render('index', { title: 'My Books', books });
  } catch (error) {
    next(error);
  }
};

exports.showAddForm = (req, res) => {
  res.render('add', { title: 'Add New Book' });
};

exports.addBook = async (req, res, next) => {
  try {
    await bookRepository.addBook(req.body);
    res.redirect('/');
  } catch (error) {
    next(error);
  }
};

exports.bookDetails = async (req, res, next) => {
  try {
    const book = await bookRepository.getBook(req.params.id);

    if (!book) {
      res.status(404).send('Book not found');
      return;
    }

    res.render('detail', { title: 'Book Details', book });
  } catch (error) {
    next(error);
  }
};

exports.deleteBook = async (req, res, next) => {
  try {
    const deleted = await bookRepository.deleteBook(req.params.id);

    if (!deleted) {
      res.status(404).send('Book not found');
      return;
    }

    res.redirect('/');
  } catch (error) {
    next(error);
  }
};

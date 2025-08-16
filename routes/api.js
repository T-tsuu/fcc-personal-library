/*
*
*
*       Complete the API routing below
*       
*       
*/

'use strict';

const Book = require("../models").Book;

module.exports = function (app) {

  app.route('/api/books')
    .get(async function (req, res){
      //response will be array of book objects
      //json res format: [{"_id": bookid, "title": book_title, "commentcount": num_of_comments },...]
      try {
        const books = await Book.find({});
        if(!books) {
          res.json([]);
          return;
        }
        const formatedData = books.map(book => {
          return {
            _id: book._id,
            title: book.title,
            comments: book.comments,
            commentcount: book.comments.length,

          }
        })
        res.json(formatedData)

      } catch (err) {
        res.send("there was an error")
      }
    })
    
    .post(async function (req, res){
      //response will contain new book object including atleast _id and title
      let title = req.body.title;

      if (!title) {
        res.send('missing required field title')
        return;
      }

      const newBook = new Book({ title, comments: [] })
      try {
        const book = await newBook.save();
        res.json({ _id: book._id, title: book.title });
      } catch (err) {
        res.send("there was an error saving")
      }
    })
    
    .delete(async function(req, res){
      //if successful response will be 'complete delete successful'
      try {
        const deleted = await Book.deleteMany();
        res.send("complete delete successful")
      } catch (err) {
        res.send("there was an error deleting")
      }
    });



  app.route('/api/books/:id')
    .get(async function (req, res){
      let bookid = req.params.id;
      //json res format: {"_id": bookid, "title": book_title, "comments": [comment,comment,...]}
      try {
        const book = await Book.findById(bookid);
        res.json({
          comments: book.comments,
          _id: book._id,
          title: book.title,
          commentcount: book.comments.length,
        })
      } catch (err) {
        res.send("no book exists");
      }
    })
    
    .post(async function(req, res){
      let bookid = req.params.id;
      let comment = req.body.comment;
      //json res format same as .get
      if(!comment) {
        res.send("missing required field comment")
        return;
      }
      
      try {
        let bookData = await Book.findOne({ _id: bookid})
        bookData.comments.push(comment);
        bookData = await bookData.save();

        res.json({
          comments: bookData.comments,
          _id: bookData._id,
          title: bookData.title,
          commentcount: bookData.comments.length,
        })

      } catch (err) {
        res.send("no book exists")
      }

    })
    
    .delete(async function(req, res){
      let bookid = req.params.id;
      //if successful response will be 'delete successful'
      try {
        const deleted = await Book.findByIdAndDelete(bookid);
        if (!deleted) throw new Error("no book exists")
        res.send("delete successful")
      } catch (err) {
        res.send("no book exists")
      }
    });
  
};

//  ------------------------------------------------- Assignment 7 -------------------------------------
// // use EffatDB

// // db.createCollection("books", {
// //   validator: {
// //     $jsonSchema: {
// //       bsonType: "object",
// //       required: ["title"],
// //       properties: {
// //         title: {
// //           bsonType: "string",
// //           minLength: 1,
// //           description: "Title must be a non-empty string"
// //         }
// //       }
// //     }
// //   }
// // })



// // use EffatDB

// // db.authors.insertOne({
// //   name: "Effat",
// //   country: "EG"
// // })




// // use EffatDB

// // db.createCollection("logs", {
// //   capped: true,
// //   size: 1024 * 1024  
// // })




// // use EffatDB

// // db.books.createIndex({ title: 1 })



// // use EffatDB

// // db.books.insertOne({
// //   title: "Book1",
// //   author: "Effat",
// //   year: 1997
// // })



// // use EffatDB

// // db.books.insertMany([
// //   { title: "Book2", author: "Effat", year: 1998 },
// //   { title: "Book3", author: "Mostafa", year: 1999 },
// //   { title: "Book4", author: "mohamed", year: 2001 }
// // ])



// // use EffatDB

// // db.logs.insertOne({
// //   book_id: ObjectId("9654541651984"),
// //   action: "borrowed",
// //   timestamp: new Date()
// // })



// // use EffatDB

// // db.books.updateOne(
// //   { title: "Future" },
// //   { $set: { year: 2022 } }
// // )




// // use EffatDB

// // db.books.findOne({ title: "Brave New World" })





// // use EffatDB

// // db.books.find({
// //   year: { $gte: 1990, $lte: 2010 }
// // })





// // use EffatDB

// // db.books.find({
// //   genre: "Science Fiction"
// // })




// // use EffatDB

// // db.books.find()
// //   .sort({ year: -1 })   
// //   .skip(2)              
// //   .limit(3)            



// //   use EffatDB

// // db.books.find({
// //   year: { $type: "int" }
// // })



// // use EffatDB

// // db.books.find({
// //   genres: { $nin: ["Horror", "Science Fiction"] }
// // })





// // use EffatDB

// // db.books.deleteMany({
// //   year: { $lt: 2000 }
// // })



// // use EffatDB

// // db.books.aggregate([
// //   { $match: { year: { $gt: 2000 } } },   
// //   { $sort: { year: -1 } }               
// // ])




// // use EffatDB

// // db.books.aggregate([
// //   { $match: { year: { $gt: 2000 } } },          
// //   { $project: { _id: 0, title: 1, author: 1, year: 1 } }  
// // ])



// // use EffatDB

// // db.books.aggregate([
// //   { $unwind: "$genres" }
// // ])




// // use EffatDB

// // db.books.aggregate([
// //   {
// //     $lookup: {
// //       from: "logs",          
// //       localField: "_id",     
// //       foreignField: "book_id", 
// //       as: "logs_info"        
// //     }
// //   }
// // ])

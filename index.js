const mongoose = require('mongoose');

const MONGO_URI = 'mongodb://localhost:27017/Week8';

mongoose.connect(MONGO_URI);

const db = mongoose.connection;

db.on('error', (err) => {
  console.log("Error occurred during connection: " + err);
});

db.once('connected', () => {
  console.log(`Connected to ${MONGO_URI}`);
});

// Define schema
const PersonSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  Gender: String,
  Salary: Number
});

// Create model
const Person = mongoose.model('modelname', PersonSchema, 'personCollection');

// Create and save document
const doc1 = new Person({
  name: 'Jacky',
  age: 362,
  Gender: "Male",
  Salary: 3456
});


doc1.save()
  .then((savedDoc) => {
    console.log("New Article Has been Added Into Your DataBase.", savedDoc);
  })
  .catch((err) => {
    console.error(err);
  });


// Tasks 2 adding multiple documents.
const manypersons = [
    {name: 'Simon', age: 42, Gender: "Male", Salary: 3456},
    {name: 'Isaac', age: 35, Gender: "Female", Salary: 2456},
    {name: 'Isreal', age: 33, Gender: "Male", Salary: 5789},
    {name: 'Henrietta', age: 52, Gender: "Female", Salary: 34356},
    {name: 'Deboraj', age: 25, Gender: "Female", Salary: 28000},            
]

Person.insertMany(manypersons)
 .then (() => {
    console.log ("Data inserted");
 })
 .catch( (error) => {
    console.log(error);
 });

 // Task 3 fetching the data
 Person.find({})
  .limit(5)
  .then(docs => {
    console.log("Showing up to 5 documents:");
    docs.forEach(doc => {
      console.log(doc);
    });
  })
  .catch(err => {
    console.error("Error fetching documents:", err);
  });

  Person.find({})
  .sort({ Salary: 1 }) 
  .select("name Salary age")
  .limit(10) 
  .exec()
  .then(docs => {
    console.log("Showing multiple documents:");
    docs.forEach(doc => {
      console.log(doc.age, doc.name);
    });
  })
  .catch(err => {
    console.error("Error fetching filtered documents:", err);
  });


// Task 4 Given age
const givenAge = 25;
Person.find ({Gender: "Female", age: {$gte: givenAge} })
  .sort({Salary: 1})
  .select ("name Salary age")
  .limit (10)
  .exec()
  .then (docs => {
    console.log('Showing Female documents with age ≥ ${givenAge}');
    docs.forEach(doc => {
      console.log('Age: ${doc.age), Name: ${doc.name}');
    });
  })
  .catch(err => {console.error ("Error fetching filtered documents: ", err);
  });

  // Task 5 count the total documents
  Person.countDocuments()
  .exec()
  .then(count => {
    console.log("Total documents count:", count);
  })
  .catch(err => {
    console.error("Error counting documents:", err);
  });

// Task 6 delete documents
Person.deleteMany({ age: { $lte: 25 } })
  .exec()
  .then(result => {
    console.log('Deleted documents result:', result);
  })
  .catch(error => {
    console.error('Error deleting documents:', error);
  });


//Task 7 Update all female documents salary
Person.updateMany({ Gender: "Female" }, { $set: { Salary: 5555 } })
  .exec()
  .then(result => {
    console.log(`Matched: ${result.matchedCount}, Modified: ${result.modifiedCount}`);
  })
  .catch(error => {
    console.error("Error updating documents:", error);
  });




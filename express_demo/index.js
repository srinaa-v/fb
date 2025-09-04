const express = require('express');
const Joi = require('joi');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect("mongodb://127.0.0.1:27017/bit")
.then(()=>console.log("BIT Mongodb connected"))
.catch(err=> console.log("Connection error:",err));

const Course = mongoose.model( "Course", new mongoose.Schema({name:String,email:String},
    {versionKey:false}
),"courses");

app.get("/courses",async(_req,res)=>{
    try{
        const course = await Course.find().select('-__v').lean();
        res.json(course);
    }catch(e){
        res.status(500).json({error: e.error});
    }
});
app.post("/courses",async(req,res)=>{
      try{
        const course = await Course.create({
            name:req.body.name,
            email:req.body.email
        });
        res.status(201).json(course);
      }catch(e){
        res.status(400).json({error:e.message});
      }
    });


    app.put("/courses/:id",async (req,res)=>{
      try{
        const updated = await Course.findByIdAndUpdate(
            req.params.id,
            {name:req.body.name,
             email:req.body.email
            },

            {new:true} // it returns new updated value
        );

        if(!updated) return res.status(404).json({error:"Not found"});
            res.json(updated);
      }catch(e){
        res.status(400).json({error:e.message});
      }
    });

    app.delete("/courses/:id", async (req, res) => {
  try {
    const deleted = await Course.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

//get method
// app.get('/',(req,res)=>{
//     res.send('Hi Client');
// });

// app.get('/api/courses',(req,res)=>{
//     res.send(courses);
// });

// app.get('/api/courses/:id',(req,res)=>{
//     const course =courses.find(c=>c.id == parseInt(req.params.id))//to get the values using id and map function
//     if(!course)
//         return res.status(400).send('The course with given ID was not found');
//     res.send(course);
// });

//post method
// app.post('/api/courses',(req,res)=>{
//     // if(!req.body.name || req.body.name.length < 3){
//     //     res.status(400).send('Name should be three charecters');
//     //     return;
//     // }
//     const schema = Joi.object({
//         name:Joi.string().min(3).required(),
//         email:Joi.string().min(3).required(),
//         age:Joi.string().min(2).required(),
//     });

//     const {error,value}= schema.validate(req.body);
//     if(error){
//         console.error(error.details[0].message);
//         return res.status(400).send(error.details[0].message);
//     }
//     const course ={
//         id:courses.length+1,//id and name should be generated
//         name:value.name,
//         email:value.email,
//         age:value.age
//     };
//     courses.push(course);
//     res.send(course);
// });



// app.get('/api/courses/:year/:month',(req,res)=>{
//     res.send(req.params)
// })

// //put -pdating single course usingid

// //update the course 
// //return the response 
// app.put('/courses/:id',(req,res)=>{
//     const course =Course.find(c=>c.id == parseInt(req.params.id))//to get the values using id and map function
//     if(!course){
//     return res.status(404).send('The course with given ID was not found');
//     }
//     const schema = Joi.object({
//         name:Joi.string().min(3).required(),
//         email:Joi.string().min(3).required(),
//         //age:Joi.number().min(2).required(),
//     });

//     const {error,value}= schema.validate(req.body);
//     if(error){
//         console.error(error.details[0].message);
//         return res.status(400).send(error.details[0].message);
//     }

//     //update the course
//     course.name = value.name;
//     course.email = value.email;
//     //course.age = value.age;

//     res.send(course);
// });
// //delete - delete from courses
// app.delete('/courses/:id',(req,res)=>{
//     const course =Course.find(c=>c.id == parseInt(req.params.id))//to get the values using id and map function
//     if(!course){
//     return res.status(404).send('The course with given ID was not found');
//     }
//     const index = Course.indexOf(course);
//     Course.splice(index,1);

//     res.send(course);
// });


// //starting the server
// app.listen(5000,()=>console.log("Listening to PORT 5000..."));

//starting the server dynamic
const port =process.env.PORT || 4000;
app.listen(port,()=>console.log(`listening to PORT ${port}...`));




//for understanding

// app.get('/api/courses',(req,res)=>{
//     res.send([1,2,3]);
// });

// app.get('/api/courses/:id',(req,res)=>{
//     res.send(req.params.id);
// });
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const { v2: cloudinary } = require("cloudinary");
const { UserModel } = require("./Models/UserModel");
const { PostModel } = require("./Models/PostModel");
const { NoteModel } = require("./Models/NoteModel");
const app = express();
const session = require("express-session");
const passport = require("passport");
const LocalStrategy = require("passport-local");

const upload = multer({
  dest: "uploads/",
});

app.use(
  cors({

    origin: ["http://localhost:5173",
              "https://our-college-notes.netlify.app"
    ],
    credentials: true,
  }),
);

require("dotenv").config();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

cloudinary.config({
  cloud_name: process.env.CLOUD_NAME,
  api_key: process.env.API_KEY,
  api_secret: process.env.API_SECRET,
});
mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("Db Connected Successfully");
  })
  .catch((err) => {
    console.log("Db Error");
  });

app.use(
  session({
    secret: process.env.SECRET_KEY,
    resave: false,
    saveUninitialized: false,
    cookie: {
      maxAge: 1000 * 60 * 60 * 24,
    },
  }),
);

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(UserModel.authenticate()));
passport.serializeUser(UserModel.serializeUser());
passport.deserializeUser(UserModel.deserializeUser());


//Add Notes Post Route
app.post("/addnotes", async (req, res) => {
  console.log(req.body);
  try {
    const { title, Description, DownloadLink } = req.body;
    console.log(req.body);
    const newNotes = new NoteModel({
      title,
      Description,
      DownloadLink,
    });
    await newNotes.save();
    res.send("New Notes Created Successfully");
  } catch (err) {
    console.log(err);
    res
      .status(404)
      .send("Notes Creationg Failed Please Retry in Appropriate Way")
      .json("its ok");
  }
});

//Signup User Post Route
app.post("/signup", async (req, res) => {
  console.log(req.body);
  const { username, rollno, email, pass } = req.body;
  console.log(username);
  try {
    let newUser = await new UserModel({
      username: username,
      Rollno: rollno,
      email: email,
      role: "user",
    });
    let RD = await UserModel.register(newUser, pass);
    console.log("new User Saved Successfully");
    res.json({
      username: username,
      role: "user",
    });
  } catch (err) {
    console.log("Error", err);
    if (err.name === "UserExistsError") {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    res.status(500).json({
      message: "Signup failed",
    });
  }
});

//Login User Post Route
app.post("/login", passport.authenticate("local"), (req, res) => {
  try {
    if (!req.user) {
      return res.status(404).json({ message: "user not found" });
    }
    console.log(req.user.role);
    return res.status(200).json({
      message: "Login successful",
      username: req.user.username,
      role: req.user.role,
    });
  } catch (err) {
    console.log(err);
  }
});

//Add DailyNote Post Route
app.post(
  "/addpost",
  upload.single("image"),
  async (req, res) => {
    try {
      console.log(req.body);
      console.log(req.file);
      const { title, Description } = req.body;
      if (!req.file) {
        return res.status(400).send("No image uploaded");
      }

      // Upload image to Cloudinary
      const result = await cloudinary.uploader.upload(req.file.path);

      const newPost = new PostModel({
        title,
        Description,
        ImageLink: result.secure_url,
      });

      await newPost.save();

      res.send("Post Saved Successfully");
    } catch (err) {
      console.log(err);
      res.status(404).send("Post not saved");
    }
  },
);

//Get Routes

//All Daily Posts
app.get("/allposts", async (req, res) => {
  try {
    let Allposts = await PostModel.find({}).sort({ _id: -1 });
    res.json(Allposts);
  } catch (err) {
    res.send("Please Try Again");
  }
});

//All Pdfs Route
app.get("/allnotes", async (req, res) => {
  try {
    let Allnotes = await NoteModel.find({}).sort({ _id: -1 });
    res.json(Allnotes);
  } catch (err) {
    res.send("Please try again Notes are not getting loaded");
  }
});

//Front Page Latest Notes Route
app.get("/latestnotes", async (req, res) => {
  try {
    let Allnotes = await NoteModel.find({}).sort({ _id: -1 }).limit(3);
    res.json(Allnotes);
  } catch (err) {
    res.send("Please try again Notes are not getting loaded");
  }
});

//Logout Route
app.get("/logout", (req, res) => {
  req.logout((err) => {
    if (err) {
      return res.status(500).json({
        message: "Logout Failed",
      });
    }
    res.json({
      message: "Logout SuccessFull",
    });
  });
});

//Delete Routes
//Delete Pdf Route
app.delete("/delpaper/:title",async(req,res)=>{
  try {
    const Dlink=req.params.title;
    const DeleteNote=await NoteModel.findOneAndDelete({
      title:Dlink,
    });
    console.log(DeleteNote);
    if(!DeleteNote){
      console.log("Not Deleted Notes")
      return res.json({
        message:"not deleted notes"
      })
      res.json({
        message:"Note Deleted Successfully"
      })
    }  
  } catch (error) {
    console.log(error.message)
    res.json({
      message:error.message,
    })
  }
})

//Delete Post Route
app.delete("/deletepost/:title",async(req,res)=>{
  try {
    const Dlink=req.params.title;
    const DeleteNote=await PostModel.findOneAndDelete({
      title:Dlink,
    });
    console.log(DeleteNote);
    if(!DeleteNote){
      console.log("Not Deleted Post")
      return res.json({
        message:"not deleted Post"
      })
      res.json({
        message:"Note Deleted Successfully"
      })
    }  
  } catch (error) {
    console.log(error.message)
    res.json({
      message:error.message,
    })
  }
})

app.listen(process.env.PORT, () => {
  console.log(`App is listening on ${process.env.PORT}`);
});

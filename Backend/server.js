const User = require("./models/User");
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.get("/", (req, res) => {
    res.send("CampusBridge Backend Running 🚀");
});
app.post("/signup", async (req, res) => {

    try{

        const { email, password, role } = req.body;

        // Check existing user

        const existingUser =
        await User.findOne({ email });

        if(existingUser){

            return res.json({

                success: false,
                message: "User already exists ⚠"

            });

        }

        // Create new user

        const newUser = new User({

            email,
            password,
            role

        });

        await newUser.save();

console.log(newUser);

res.json({
    success: true,
    message: "Signup Successful 🚀"
});
    }

    catch(error){

        console.log(error);

        res.status(500).json({

            success: false,
            message: "Server Error ❌"

        });

    }

});

app.post("/login", async (req, res) => {

    try {

        const { email, password, role } = req.body;

        console.log("Login API Hit 🚀");

        // Check user in MongoDB

        const user = await User.findOne({

            email,
            password,
            role

        });

        if(user){

            res.json({

                success: true,
                message: "Login Successful 🚀",
                role: user.role

            });

        }

        else{

            res.json({

                success: false,
                message: "Invalid Credentials ❌"

            });

        }

    }

    catch(error){

        console.log(error);

        res.status(500).json({

            success: false,
            message: "Server Error ❌"

        });

    }

});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT} 🚀`);
});
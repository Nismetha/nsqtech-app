const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();


app.use(cors());
app.use(express.json());


const User = require('./models/User');


mongoose.connect('mongodb://127.0.0.1:27017/nsqtechdb')
.then(() => {
    console.log('MongoDB Connected');
})
.catch((err) => {
    console.log('MongoDB Error:', err);
});


app.post('/login', async (req, res) => {

    console.log('Received Data:', req.body);

    const { userid, password } = req.body;

    try {

        const user = await User.findOne({
            userid: userid,
            password: password
        });

        console.log('Found User:', user);

        setTimeout(() => {

            if (!user) {

                console.log('Login Failed');

                return res.json({
                    success: false,
                    message: 'Invalid credentials'
                });
            }

            console.log('Login Success');

            return res.json({
                success: true,
                message: 'Login Successful',
                user: {
                    userid: user.userid,
                    role: user.role
                }
            });

        }, 2000);

    } catch (error) {

        console.error('Server Error:', error);

        res.status(500).json({
            success: false,
            message: 'Server error'
        });

    }
});


app.listen(3000, () => {
    console.log('Server running on port 3000');
});
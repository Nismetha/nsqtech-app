const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    userid: String,
    password: String,
    role: String
});

module.exports = mongoose.model('User', userSchema);
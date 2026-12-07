const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({

    patientName:String,

    doctor:String,

    date:String,

    time:String

});

module.exports = mongoose.model('Booking', bookingSchema);
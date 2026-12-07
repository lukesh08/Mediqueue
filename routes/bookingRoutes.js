const express = require('express');

const router = express.Router();

const Booking = require('../models/Booking');

router.post('/book', async(req,res)=>{

    try{

        const booking = new Booking(req.body);

        await booking.save();

        res.json({
            message:'Slot Booked'
        });

    }catch(error){

        res.status(500).json(error);

    }

});

router.get('/all', async(req,res)=>{

    try{

        const data = await Booking.find();

        res.json(data);

    }catch(error){

        res.status(500).json(error);

    }

});

module.exports = router;
const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

const connectDB = require('./config/db');

dotenv.config();

const app = express();

/* DATABASE */

connectDB();

/* MIDDLEWARE */

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended:true
}));

/* API ROUTES */

app.use(
    '/api/auth',
    require('./routes/authRoutes')
);

app.use(
    '/api/booking',
    require('./routes/bookingRoutes')
);

app.use(
    '/api/chatbot',
    require('./routes/chatbotRoutes')
);

/* PUBLIC FILES */

app.use(
    express.static(
        path.join(__dirname,'public')
    )
);

/* LOGIN PAGE */

app.get('/',(req,res)=>{

    res.sendFile(
        path.join(
            __dirname,
            'public',
            'login.html'
        )
    );

});

/* HOME PAGE */

app.get('/home',(req,res)=>{

    res.sendFile(
        path.join(
            __dirname,
            'public',
            'home.html'
        )
    );

});

/* SERVER */

const PORT =
process.env.PORT || 5000;

app.listen(PORT,()=>{

    console.log(
        `Server Running on ${PORT}`
    );

});
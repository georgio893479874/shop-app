import express from 'express';
import jwt from 'jsonwebtoken';
import mongoose, {Schema} from "mongoose";
import bodyParser from 'body-parser';
import { registerValidation } from './validations/auth.js';
import { validationResult } from 'express-validator';

let DataBase =  "mongodb+srv://swipe83:swipe83@cluster0.8pqegwx.mongodb.net/?retryWrites=true&w=majority";

let Conected = mongoose.connect(DataBase)

const app = express();


app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.json());


const port = process.env.PORT || 3000

// app.get('/', (req, res) => {
//     res.send('Hello');
// });

// app.post('/login', (req, res) => {
//     console.log(req.body);

//     const token = jwt.sign({
//         email: req.body.email,
//         password: req.body.password,
//     }, 'Ms7+#E7VZaNpX;4k9977ueD#y^+afh6595!-!GF*EEvmb7_KMJp33',);

//     res.json({
//       success: true,
//       token,
//     });
// });
app.post('/register', registerValidation, (req, res) => {
    const errors = validationResult(req);
    
});

app.listen(port, (err) => {
    if(err) {
        return console.log(err);
    }
    console.log('not error');
});

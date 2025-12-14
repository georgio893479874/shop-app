import bodyParser from 'body-parser';
import express from 'express';
import mongoose, {Schema} from "mongoose";
import jwt from 'jsonwebtoken';
import { registerValidation } from './validations/auth.js';
import { validationResult } from 'express-validator';
import { Canvas } from 'canvas';

let dbPath =  "mongodb+srv://swipe83:swipe83@cluster0.8pqegwx.mongodb.net/?retryWrites=true&w=majority";

let db = mongoose.connect(dbPath).then(() => console.log('Data base running')).catch((err) => console.log('Data base running', err));

let productsSchema = new Schema({
        "id": Number,
        "title": String,
        "description": String,
        "price": Number,
        "category": String,
        "discountPercentage": Number,
        "rating": Number,
        "stock": Number,
        "brand": String,
        "thumbnail": String,
        "images": Array,
})


let user = new Schema({
    login: {type: String},
    password: {type: String},
    email:{type: String}
})

let numberSchema = new Schema({
    number: {type: Number},
})

let timeSchema = new Schema({
    date: {type: String},
})

let User = mongoose.model('user', user)
let Products = mongoose.model('product', productsSchema)

let Numbers = mongoose.model('number', numberSchema)

let DateDB =  mongoose.model('time', timeSchema)

let products = await Products.find({});
console.log(products)

const app = express();

app.use(bodyParser.urlencoded({ extended: false }));
app.set('view engine', 'ejs')
app.use(express.json());

app.get('/', (req, res) => {
    res.render('template-form.ejs');
});

app.get('/season', (req, res) => {
    let numberMonth = new Date().getMonth() 

    if (numberMonth >= 6 && numberMonth <= 8) {
        res.render('template-season.ejs', {url: 'https://images.pexels.com/photos/1576955/pexels-photo-1576955.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'});
    }

    else {
        res.render('template-season.ejs', {url: 'https://www.desicomments.com/wp-content/uploads/2017/02/Brilliant-Pic-Of-Winter.png'});
    }
})

app.get('/pageColors', (req, res) => {
    let randomRed = (Math.random()*255).toFixed(0);
    let randomGreen = (Math.random()*255).toFixed(0);
    let randomBlue = (Math.random()*255).toFixed(0);

    res.render('template-color.ejs', {color: `rgb(${randomRed}, ${randomGreen}, ${randomBlue})`});
})

app.get('/time', (req, res) => {
    let time = new Date().getHours()

    if (time >= 1 && time <= 3 || time >= 23) {
        res.render('template-time.ejs', {color: 'black'})
    }
    else if (time >= 4 && time <= 8 ) {
        res.render('template-time.ejs', {color: 'lightgray'})
    }
    else if (time >= 9 && time <= 18 ) {
        res.render('template-time.ejs', {color: 'white'})
    }
    else if (time >= 19 && time <= 22) {
        res.render('template-time.ejs', {color: 'gray'})
    }
    DateDB.insertMany([
        {
            date: time,
        }
    ])
})

app.get('/products/:number', (req, res) => {
    let number = +req.params.number;
    
    res.render('template-goods.ejs', {data: products[number+1]});

})

app.post('/new-product', async (req, res) => {
    let name = req.body.name.toString()
    let price = req.body.price.toString()
    let description = req.body.description.toString()
    let image = req.body.image.toString()
    let select = req.body.category.toString()

    console.log(name, price, description);

    let products_ = await Products.find({})

    await Products.insertMany([             
        {
            "id": products_.length + 1,
            "title": name,
            "description": description,
            "price": price,
            "category": select,
            "discountPercentage": 12,
            "rating": 4,
            "stock": 94,
            "brand": "Apple",
            "thumbnail": "https://i.dummyjson.com/data/products/1/thumbnail.jpg",
            "images": [
                image,
            ]
        }]);
    res.send('все окей');
})

app.get('/admin', (req, res) => {
    res.render('template-administrator');


})

app.get('/shop', async (req, res) => {
    products = await Products.find({});
    res.render('template-shop', {products});
    
})

app.get('/time2', (req, res) => {
    res.send({ok: 200})
})

app.get('/emoji/:number', (req, res) => {
    let number = req.params.number;
    if (number > 10000) {
        number = 10000
    }
    let emoji = [];
    for (let i = 0; i < number; i++) {
        emoji.push('🤖')
    }
    res.render('template-emoji.ejs', {emoji: emoji});
  
})

app.get('/compare/:number1/:number2', (req, res) => {
    let number1 = req.params.number1;
    let number2 = req.params.number2;

    if (number1 > number2) {
        Numbers.insertMany([
            {
                number: +number1
            }
        ])
        res.render('template-number.ejs', {number: number1});
    }

    if (number1 < number2) {
        Numbers.insertMany([
            {
                number: +number2
            }
        ])
        res.render('template-number.ejs', {number: number2});
    }
})

app.get('/go', (req, res) => {
    let day = new Date().getDay()
    // console.log(day);
    if (day >= 1 && day <= 5) {
        res.render('template-go.ejs', {data: 'ok' });
    }

    else {
        res.render('template-go.ejs', {data: 'ne ok' });
    }

})

app.get('/application', (req, res) => {
    let way = (Math.random()*3).toFixed(0);
    let result = 'USA - Washington'

    if (way == 1) {
        result = 'White - Black'
    }

    if (way == 2) {
        result = 'img'

    }
    res.render('template-application.ejs', {result: result})
})

// random | Country & capital | White Black | img

app.get('/contacts', (req, res) => {
    let day = new Date().getDay() // 4
    let hour = new Date().getHours() //19
    if (day >= 1 && day <= 6 && hour >= 9 && hour <= 19 ) {

        res.render('template-contacts.ejs', {phone: '0500254545'});
    } else {
        res.render('template-contacts.ejs', {phone: '0800256564'});

    }
});

app.get('/auth', (req, res) => {
    res.render('template-authorisation.ejs');

});

app.post('/authorisation', async (req, res) => {
    let login = req.body.login.toString()
    let password = req.body.password.toString()
    let result = await User.find({login, password})
    if (result.length == 0) {
        res.send('not faund')
    }
    else {
        res.send('Знайдено аккаунт')
    }
    console.log(result)
});

app.post('/login', async (req, res) => {
    console.log(req.body.login);
    console.log(req.body.email);
    console.log(req.body.password);
    let login =  req.body.login.toString();
    let password =  req.body.password.toString();
    let email =  req.body.email.toString();

    const token = jwt.sign({
        login: login,
        password: password,
        email: email,
    }, 'Ms7+#E7VZaNpX;4k9977ueD#y^+afh6595!-!GF*EEvmb7_KMJp33',);
    await User.insertMany([
        {
            login: login,
            password: password,
            email: email,
        }
    ])
    res.send({
      success: true,
      token: token,
    });
});

app.get('/login', (req, res) => {
   
    res.send({data: true})
});

app.get('/delete-product/:id',async (req, res) => {
    let id = +req.params.id;
    await Products.deleteOne({id: id})
    res.send({sucess: true})
})

const port = process.env.PORT || 3000

app.listen(port, (err) => {
    if(err) {
        return console.log(err);
    }
    console.log('not error');
});



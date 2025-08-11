import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
 import dotenv from 'dotenv';
import mongoose from 'mongoose';
import helmet from 'helmet';
import morgan from 'morgan';

import ClientRoutes from './routes/client.js';
import GeneralRoutes from './routes/general.js';
import ManagementRoutes from './routes/management.js';
import SalesRoutes from './routes/sales.js';

//data import
import User from './models/user.js';
import Product from './models/product.js';
import ProductStat from './models/productStat.js';
 import OverallStat from './models/overallStat.js';
import{ dataUser, dataProduct, dataProductStat, dataTransaction, dataOverallStat, dataAffiliateStat} from "./data/index.js";
import Transaction from './models/transaction.js';
import AffiliateStat from './models/affiliateStat.js';
 //configration

dotenv.config();
const app = express();
app.use(express.json());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(morgan('common'));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cors());



// Routes
app.use("/client",ClientRoutes);
app.use("/general",GeneralRoutes);
app.use("/management",ManagementRoutes);
app.use("/sales",SalesRoutes);

//mongoose setup
const PORT = process.env.PORT || 9000;
mongoose.connect(process.env.MONGO_URL, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
 
    }).then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
        // Data Import
        // Product.insertMany(dataProduct);
        // ProductStat.insertMany(dataProductStat);
        // User.insertMany(dataUser);
        // Transaction.insertMany(dataTransaction)
        // OverallStat.insertMany(dataOverallStat)
        // AffiliateStat.insertMany(dataAffiliateStat)

    }).catch((error) => {
        console.error("Error connecting to MongoDB:", error);
    });
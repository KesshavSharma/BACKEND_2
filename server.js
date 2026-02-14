const app = require('./src/app');
const connectDB = require('./src/db/db');
require('dotenv').config();
connectDB();
app.listen(3000,()=>{
     console.log('The server is running on prot http://localhost:3000');	
});

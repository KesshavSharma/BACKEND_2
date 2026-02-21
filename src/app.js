const express = require('express');
const multer = require('multer');
const postModel = require('./model/notes.model');
const app = express();
const uploadFiles  = require('./services/storage.service')
app.use(express.json());

const upload = multer({storage:multer.memoryStorage()}) ; // because the data is comming in raw data format we use multer.

app.post('/create-post', upload.single('image'), async (req,res)=>{
           console.log(req.body);                       	   
           console.log(req.file);

           const result = await uploadFiles(req.file.buffer);
           console.log(result);
           const post = await postModel.create({
          	image : result.url,
          	caption : req.body.caption
          });

          return res.status(200).json({message : 'resource_successfully_created',
          post});

});

app.get('/notes', async (req,res)=>{
        const posts = await postModel.find();

        return res.status(200).json({
        message : "lere ladle lele",
        posts});	
});

module.exports = app

const Imagekit = require('@imagekit/nodejs');
const imagekit = new Imagekit({
     privateKey :'private_3sKoBhhCsYwDYR89pYX6V+Ni2F8=',
     publicKey : 'public_CjcZWkc+73XwEiLt9uQfnQPl0ao=',
     urlEndpoint :'https://ik.imagekit.io/kukkucoder'
});

async function uploadFiles(buffer){
     
    const result = await imagekit.files.upload({ 
    file: buffer.toString('base64'),
     fileName : 'image.jpg'
	});

return result; 
}

module.exports = uploadFiles

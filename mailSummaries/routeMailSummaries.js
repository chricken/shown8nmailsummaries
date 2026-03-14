import express from 'express';
import {promises as fs} from 'fs';
import settings from './settings.json' with {type: 'json'} ;

const router = express.Router();


router.get('/n8nSummaries', (request, response) => {

    fs.readdir(settings.mailFolder).then(
        files => {
            console.log(files);
            return files;
        }
    ).then(
        files => response.json(files)
    ).catch(
        console.warn
    )

})

export default router;
'use strict';

import express from 'express';
const server = express();

import routeMailSummaries from './mailSummaries/routeMailSummaries.js';

server.use(express.static('public', {
    extensions:['html']
}));

server.use(routeMailSummaries);

const init = () => {
    server.listen(80, err => {
		if (err) console.log(err);
	    else console.log('Server läuft');
    });
}

init();
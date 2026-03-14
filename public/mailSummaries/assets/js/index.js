'use strict';

import dom from './dom.js';
import ajax from './ajax.js';
import mailCard from './components/mailCard.js';


const init = () => {
    dom.mapping();
    ajax.getSummaries(
    ).then(
        mailCard.render
    ).catch(
        console.warn
    )
}

init();
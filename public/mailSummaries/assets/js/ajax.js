'use strict';

const ajax = {
    getSummaries() {
        return fetch('/n8nSummaries')
            .then(res => res.json())
    }
}

export default ajax;
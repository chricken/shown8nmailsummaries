import dom from '../dom.js'
import elements from "../dom.js";

const mailCard = {
    render: (payload) => {
        const card =dom.create({
            parent: elements.main,
            cssClassName: 'mail-card',
        })

        console.log(payload);

        return card;
    }
}

export default mailCard;

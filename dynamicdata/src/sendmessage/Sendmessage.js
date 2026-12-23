import React from 'react'
import { useEffect } from 'react'
let apiKey =process.env.REACT_APP_sendphonemessenger
function Sendmessagephone(X) {
fetch('https://api.httpsms.com/v1/messages/send', {
    method: 'POST',
    headers: {
        'x-api-key': `${apiKey}`,
        'Accept': 'application/json',
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        "content": `${X}`,
        "from": "+84967002365",
        "to": "+84969246936"
    })
})
.then(res => res.json())
}


export default Sendmessagephone

import { Input } from '@mui/material';
import React, { useState, useTransition } from 'react'
import List from './List';

function Team() {

    const [input, setInput] = useState("");
    const [list, setList] = useState([]);

    const [isPending, startTransition] = useTransition()

    const handleChange = (e) => {
        setInput(e.target.value);
        startTransition(() => {
            let l = [];
            for (let i = 0; i < 200; i++) {
                l.push(e.target.value)
            }
            setList(l)
        })

    }

    return (
        <>
            <div>Team</div>
            <Input type='text' value={input} onChange={handleChange} />
            {
                isPending ? <p>Loading....</p> :
                    <List input={input} />
                // list.map((item, index) => {
                //     return <p key={index}>{item}</p>
                // })
            }
        </>

    )
}

export default Team
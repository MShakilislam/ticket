import React from 'react';
import Container from '../Navbar/container';

const ToggoleBtn = ({toggoleStatus,setToggoleStatus}) => {

    const btns =["All","Pending","Submitted","Reviewed"]
    return (
        <Container>
            <div className='text-right mb-[20px]  gap-2'>
                
                {btns.map((btn,ind) => {
                    return <button key={ind} onClick={() => setToggoleStatus(btn)} className={` ${ind == 0 && "rounded-l-md"} ${ind == btns.length -1 && "rounded-r-md"} toggole-button ${toggoleStatus == btn && "!bg-fuchsia-500 !text-white"}`}>{btn}</button>
                })}

            
            </div>
        </Container>
    );
};

export default ToggoleBtn;
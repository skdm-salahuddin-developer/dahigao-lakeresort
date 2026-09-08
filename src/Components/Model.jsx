import React from 'react'
import { BsCaretRightFill, BsFillCaretLeftFill } from 'react-icons/bs';
import { GiCrossMark } from 'react-icons/gi';
import "../CSS/Model.css"


const Model = ({ clickImage, handelRotationRight, setClickImage, handelRotationLeft }) => {
    const handelClick = (e) => {
        if (e.target.classList.contains("dismiss")) {
            setClickImage(null)
        }
    }
    return (
        <>

            <div className='overlay dismiss' onClick={handelClick}>
                <img src={clickImage} alt="bigger piture" />
                {/* <span className='dismiss' onClick={handelClick}><GiCrossMark/></span> */}
                <div onClick={handelRotationLeft} className="overlay-arrows_left">
                    <BsFillCaretLeftFill />
                </div>
                <div onClick={handelRotationRight} className="overlay-arrows_right">
                    <BsCaretRightFill />
                </div>
            </div>
        </>
    )
}

export default Model
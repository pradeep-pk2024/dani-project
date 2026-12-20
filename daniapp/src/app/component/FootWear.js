import { serverURL } from "../services/FetchNodeServices"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';
import { useRef, createRef } from "react";


export default function FootWear({ images }) {

    const setting = {

        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        dots: false,
        errows: false,

    }
    const sliderRef = createRef()


    function showSlide() {
        return images.map((item) => {
            return (
                <div style={{ width: '100%', height: '30%' }}>
                    <img src={`${serverURL}images/${item.src}`} style={{ width: '98%', marginTop: '5%' }} />


                </div>
            )
        })
    }

    const handlLeft = () => {
        sliderRef.current.slickNext()
    }

    const handlRight = () => {
        sliderRef.current.slickPrev()
    }


    return (<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
        <div style={{ width: '99%', marginLeft: '1%', position: 'relative' }}>
            <KeyboardArrowLeftRoundedIcon style={{ position: 'absolute', left: '10px', top: '60%', zIndex: '2', cursor: 'pointer' }} onClick={handlLeft} />
            <Slider ref={sliderRef} {...setting}>
                {showSlide()}
            </Slider>
            <KeyboardArrowRightRoundedIcon style={{ position: 'absolute', right: '38px', top: '62%', zIndex: '2', cursor: 'pointer' }} onClick={handlRight} />
        </div>
    </div>)

}
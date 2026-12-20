import { serverURL } from "../services/FetchNodeServices"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';
import KeyboardArrowRightRoundedIcon from '@mui/icons-material/KeyboardArrowRightRounded';
import { useRef, createRef } from "react";


export default function NewProduct({ images }) {

    const setting = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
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
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>

                    <img src={`${serverURL}images/${item.src}`} style={{ width: '95%' }} />

                    <div style={{ display: 'flex', width: '90%', justifyContent: 'center', marginTop: '8px', alignItems: 'center', flexDirection: 'column' }}>
                        <div style={{ fontSize: '20px', gap: '' }}> {item.productname} </div>
                        <div style={{ marginTop: '15px', fontSize: '20px' }}>
                            {item.subtitle}
                        </div>
                    </div>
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
        <div style={{ width: '98%', marginLeft: '4%',position:'relative' }}>
            <KeyboardArrowLeftRoundedIcon style={{ position: 'absolute', left: '10px', top: '60%', zIndex: '2', cursor: 'pointer' }} onClick={handlLeft} />
            <Slider ref={sliderRef} {...setting}>
                {showSlide()}
            </Slider>
            <KeyboardArrowRightRoundedIcon style={{ position: 'absolute', right: '38px', top: '62%', zIndex: '2', cursor: 'pointer' }} onClick={handlRight} />
        </div>
    </div>
    )

}
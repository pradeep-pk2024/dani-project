import { serverURL } from "../services/FetchNodeServices"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

export default function Women({ images }) {

    const setting = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        dots: false,
    }


    function showSlide() {
        return images.map((item) => {
            return (
                <div style={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                    <img src={`${serverURL}images/${item.src}`} style={{ width: '95%', marginTop: '8%' }} />
                </div>
            )
        })
    }


    return (<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%',flexDirection:'column',marginTop:'5%' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '15px' }}>
            <h3 style={{ fontWeight: 400, fontSize: '20px' }}>
                WOMEN
            </h3>
        </div>
        <div style={{ width: '98%', marginLeft: '5%' }}>
            <Slider {...setting}>
                {showSlide()}
            </Slider>
        </div>
    </div>
    )

}
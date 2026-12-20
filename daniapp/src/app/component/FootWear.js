import { serverURL } from "../services/FetchNodeServices"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

export default function FootWear({images}) {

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
                <div style={{ width: '100%', height: '30%' }}>
                    <img src={`${serverURL}images/${item.src}`} style={{ width: '98%', marginTop: '5%' }} />


                </div>
            )
        })
    }

    return (<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
        <div style={{ width: '99%', marginLeft: '1%' }}>
            <Slider {...setting}>
                {showSlide()}
            </Slider>
        </div>
    </div>)

}
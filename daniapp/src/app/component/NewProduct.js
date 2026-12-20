import { serverURL } from "../services/FetchNodeServices"
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

export default function NewProduct({images}) {

    const setting = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
         dots: false,
    }

    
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

    return (<div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
        <div style={{ width: '98%', marginLeft: '5%' }}>
            <Slider {...setting}>
                {showSlide()}
            </Slider>
        </div>
    </div>
    )

}
"use client"
import Brands from "../component/Brands";
import Contact from "../component/Contact";
import DaniField from "../component/DaniField";
import Footer from "../component/Footer";
import FootWear from "../component/FootWear"
import Header from "../component/Header";
import MainSlider from "../component/MainSlider";
import Men from "../component/Men";
import NewProduct from "../component/NewProduct";
import ProductScroller from "../component/ProductScroller"
import Women from "../component/Women";



export default function Home() {

    const MainSliderimages = [
        { imageid: 1, src: "c1.jpg" },
        { imageid: 2, src: "c2.jpg" },
        { imageid: 3, src: "c3.jpg" },
        { imageid: 4, src: "c4.jpg" },
        { imageid: 5, src: "c5.jpg" },
        { imageid: 6, src: "c6.jpg" },
    ]

    const ProductScrollerimages = [
        { imageid: 1, src: "d1.jpg", productname: 'Tony Burch', discount: 'Upto 50% Off' },
        { imageid: 2, src: "d2.jpg", productname: 'Coach', discount: 'Upto 50% Off' },
        { imageid: 3, src: "d3.jpg", productname: 'Kate Spade', discount: 'Upto 50% Off' },
        { imageid: 4, src: "d4.jpg", productname: 'Boss', discount: 'Upto 50% Off' },
        { imageid: 5, src: "d5.jpg", productname: 'H $ M', discount: 'Upto 50% Off' },
        { imageid: 6, src: "d6.jpg", productname: 'Levis', discount: 'Upto 50% Off' },
        { imageid: 6, src: "d7.jpg", productname: 'Lee Copper', discount: 'Upto 50% Off' },
    ]

    
    const Menimages = [
        { imageid: 1, src: "m1.jpg" },
        { imageid: 2, src: "m2.jpg" },
        { imageid: 3, src: "m3.jpg" },
        { imageid: 4, src: "m4.jpg" },
        { imageid: 5, src: "m5.jpg" },
    ]
     const Womenimages = [
        { imageid: 1, src: "w1.jpg" },
        { imageid: 2, src: "w2.jpg" },
        { imageid: 3, src: "w3.jpg" },
        { imageid: 4, src: "w4.jpg" },
        { imageid: 5, src: "w5.jpg" },


    ]

    const FootWearimages = [
        { imageid: 1, src: "h1.jpg" },
        { imageid: 2, src: "h2.jpg" },
        { imageid: 3, src: "h3.jpg" },
        { imageid: 4, src: "h4.jpg" },
        { imageid: 5, src: "h5.jpg" },
        { imageid: 6, src: "h6.jpg" },
        { imageid: 7, src: "h7.jpg" },
        { imageid: 8, src: "h8.jpg" },

    ]

    const NewProductimages = [
        { imageid: 1, src: "k1.jpg", productname: "Dsquared2", subtitle: "The Denim Attitud" },
        { imageid: 2, src: "k2.jpg", productname: "Moschino", subtitle: "Whimsicat Expression" },
        { imageid: 3, src: "k3.jpg", productname: "Balenciaga", subtitle: "Redefined proportions" },
        { imageid: 4, src: "k4.jpg", productname: "Jimmy Choo", subtitle: "Modern Glamour" },
        { imageid: 5, src: "k5.jpg", productname: "Carhartt", subtitle: "Streetwear Heritage" },
        { imageid: 6, src: "k6.jpg", productname: "Dolce & Gabbana", subtitle: "Italian Opulence" },

    ]

    const Brandsimages = [
        { imageid: 1, src: "E1.jpg" },
        { imageid: 2, src: "E2.jpg" },
        { imageid: 3, src: "E3.jpg" },
        { imageid: 4, src: "E4.jpg" },
        { imageid: 5, src: "E5.jpg" },
        { imageid: 6, src: "E6.jpg" },

    ]
    const DaniFieldimages = [
        { imageid: 1, src: "a1.jpg" },
        { imageid: 2, src: "a2.jpg" },
        { imageid: 3, src: "a3.jpg" },
        { imageid: 4, src: "a4.jpg" },
        { imageid: 5, src: "a5.jpg" },

    ]

    





    return (<div>

        <Header />
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '98%' }}>
                <MainSlider images={MainSliderimages} />
            </div>
        </div>
        <div style={{ background: '#f1f2f6', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 2, marginTop: '50px', marginBottom: 15 }}>
            <h3 style={{ fontWeight: 400, padding: 8 }}>
                DESIGNERS OF THE MONTH
            </h3>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '98%' }}>
            <ProductScroller images={ProductScrollerimages} />
        </div>




        <div style={{ background: '#f1f2f6', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 2, marginTop: '4%', marginBottom: 15 }}>
            <h3 style={{ fontWeight: 400, fontSize: '25px', padding: '12px' }}>
                ACCESSORIES
            </h3>
        </div>
         
        

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '98%'}}>
            <Men images={Menimages} />
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '98%'}}>
            <Women images={Womenimages} />
        </div>




        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 2, marginTop: '8%', marginBottom: 15 }}>
            <h3 style={{ fontWeight: 400, fontSize: '25px', padding: 8 }}>
                FOOTWEAR
            </h3>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '98%' }}>
            <FootWear images={FootWearimages} />
        </div>





        <div style={{ background: '#f1f2f6', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 2, marginTop: '8%', marginBottom: 15 }}>
            <h3 style={{ fontWeight: 400, fontSize: '25px',padding:'12px' }}>
                NEW ARRIVALS
            </h3>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '98%', marginTop: '2%' }}>
            <NewProduct images={NewProductimages} />
        </div>







        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '6%' }}>
            <h3 style={{ fontWeight: 400, fontSize: '25px' }}>
                BEST SELLER BRANDS
            </h3>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '98%' }}>
            <Brands images={Brandsimages} />
        </div>


        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%' }}>
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '98%', marginTop: '5%', marginBottom: '5%' }}>
                <DaniField images={DaniFieldimages} />
            </div>
        </div>

        <div>
            <Contact />
        </div>

        <div>
            <Footer />
        </div>




    </div>)
}
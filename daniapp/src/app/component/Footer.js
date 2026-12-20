import { Grid } from "@mui/material";


export default function Footer() {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%',height:'380px', background: '#f1f2f6',marginTop:'10px' }}>

            <Grid container spacing={2} style={{ width: '95%' }}>
                <Grid size={4} >
                    <Grid container direction="column" spacing={2.7} style={{ fontSize: 17, fontWeight: 400, }}>
                        <Grid>About Darveys</Grid>
                        <Grid>Press & Events</Grid>
                        <Grid>Terms & Conditions</Grid>
                        <Grid>Privacy Policy</Grid>
                        <Grid>FAQs</Grid>
                        <Grid>Return & Exchange</Grid>
                        <Grid>Shipping Information</Grid>
                    </Grid>
                </Grid>


                <Grid size={4} >
                    <Grid container direction="column" spacing={2.7} style={{ fontSize: 17, fontWeight: 400, }}>
                        <Grid>Contact Us</Grid>
                        <Grid>Track Your Order</Grid>
                        <Grid>Blog</Grid>
                        <Grid>Gift Card</Grid>
                        <Grid>Careers</Grid>
                        <Grid>100% Authentic</Grid>
                        <Grid>Testimonials</Grid>
                    </Grid>
                </Grid>


                <Grid size={4}>
                    <Grid container direction="column" spacing={5.7} >

                        <Grid>
                            <div style={{ fontSize: 16, fontWeight: 500, }} >Follow us:</div>
                            <div style={{ display: 'flex', marginTop: '25px', gap: '20px' }}>
                                <a href="https://www.facebook.com" target="_blank">
                                    <img src="/facebook.png" style={{ width: 30 }} />
                                </a>
                                <a href="https://www.instagram.com" target="_blank">
                                    <img src="/instagram.png" style={{ width: 30 }} />
                                </a>
                                <a href="https://www.pinterest.com" target="_blank">
                                    <img src="/pinterest.png" style={{ width: 30 }} />
                                </a>
                                <a href="https://www.twitter.com" target="_blank">
                                    <img src="/twitter.png" style={{ width: 30 }} />
                                </a>
                            </div>
                        </Grid>


                        <Grid>
                            <div style={{ fontSize: 18, fontWeight: 500, }}>All payment modes accepted :</div>
                            <div style={{ display: 'flex', marginTop: '30px', gap: 35, flexWrap: 'wrap' }}>
                                <a href="#" target="_self">
                                    <img src="/visa.png" style={{ height: 15 }} />
                                </a>
                                <a href="#" target="_self">
                                    <img src="/master-card.png" style={{ height: 15 }} />
                                </a>

                                <a href="#" target="_self">
                                    <img src="/american-express.png" style={{ height: 15 }} />
                                </a>

                                <a href="#" target="_self">
                                    <img src="/net-banking.png" style={{ height: 15 }} />
                                </a>

                                <a href="#" target="_self">
                                    <img src="/emi.png" style={{ height: 15 }} />
                                </a>

                                <a href="#" target="_self">
                                    <img src="/cash-on-delivery.png" style={{ height: 15 }} />
                                </a>
                            </div>
                        </Grid>

                    </Grid>
                </Grid>

            </Grid>

        </div>

    )
}

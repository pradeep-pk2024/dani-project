export default function Contact() {
    return (
        <div style={{ width: '100%', marginTop: '35px', marginBottom: '15px' }}>
            <div style={{ background: '#f9f9f9', padding: '40px ', width: '100%', height: '350px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>


                <div style={{ fontSize: 20, fontWeight: 500, marginTop: '40px' }}>
                    Contact us
                </div>


                <div style={{ display: 'flex', justifyContent: 'center', width: '90%',marginTop:'70px' }}>

                    
                    <div style={{ width: '33%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ fontSize: 16, marginBottom: 15 }}>Phone</div>
                            <img src="/phone.svg" style={{ width: 27, height: 27 }} />
                    </div>

                
                    <div style={{ width: '33%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
                        <div style={{ fontSize: 16, marginBottom: 15 }}>Whatsapp</div>
                            <img src="/whatsapp.svg" style={{ width: 27, height: 27 }} />
                    </div>

                    <div style={{ width: '33%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        <div style={{ fontSize: 16, marginBottom: 15 }}>Email</div>
                            <img src="/email.svg" style={{ width: 27, height: 27 }} />
                    </div>

                </div>

            </div>

        
            <div style={{ background: '#f1f2f6',display:'flex',alignItems: 'center', justifyContent: 'center', padding: '12px', color: '#333', marginTop: 15 }}>
                <h3 style={{ fontWeight: 300, padding: 8 }}>
                    Phone : Available Monday to Saturday, 9:30 am - 7:30 pm
                </h3>
                
            </div>

        </div>
    )
}
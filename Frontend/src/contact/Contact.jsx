import React from 'react'
import Navbar from '../components/Navbar'
import Contacts from '../components/Contacts'
import Footer from '../components/Footer'

function Contactus() {
    return (
        <>
            <Navbar />
            <div className='min-h-screen'>
                <Contacts />
            </div>
            <Footer />
        </>
    )
}

export default Contactus

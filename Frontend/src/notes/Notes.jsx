import React from 'react'
import Navbar from '../components/Navbar'
import Note from '../components/Note'
import Footer from '../components/Footer'

function Courses() {
    return (
        <>
            <Navbar />
            <div className='min-h-screen'>
                <Note />
            </div>
            <Footer />
        </>
    )
}

export default Courses

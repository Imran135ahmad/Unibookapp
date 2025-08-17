import React from 'react'
import { Link } from 'react-router-dom'
function Aboutus() {
    return (
        <div className='mt-20 font-bold  max-w-screen-2xl container mx-auto md:px-15 px-5 '>
            <center><span className='text-4xl text-blue-500'>About Us</span> </center>
            <p className='text-lg mt-5'>
                Welcome to Unibook – your trusted destination for books, notes, and study resources. We aim to make learning simple, accessible, and affordable for every student. At Unibook, you’ll find a wide collection of academic books, handwritten notes, guides, and reference materials that help you succeed in your studies.
                <br /><br />
                Our mission is to empower learners by providing high-quality study resources at one place, saving your time and effort. Whether you’re preparing for school, college, or competitive exams, Unibook is here to support your journey.
                <br /><br />
                We believe education should be convenient and stress-free. That’s why Unibook focuses on delivering reliable, well-organized, and student-friendly materials. With us, you’re not just buying notes or books—you’re investing in your future success.
                <br /><br />
                <span className='text-green-500'>Join thousands of learners who trust Unibook as their study partner. Let’s make learning smarter, together!</span>
            </p>
            <Link to="/">
                <button className='bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-green-700 duration-300 mt-6'>
                    Back</button>
            </Link>
        </div>

    )
}

export default Aboutus

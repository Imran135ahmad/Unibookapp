import React from 'react'
import Cards from './Cards'
import list from '../../public/list.json'
import { Link } from 'react-router-dom'
function Note() {
    return (
        <div className='max-w-screen-2xl container mx-auto md:px-15 px-5 '>
            <div className='mt-28 items-center justify-center text-center'>
                <h1 className='text-2xl font-semibold md:text-4xl '><span className='text-blue-500'>Unibook</span> Notes – Learn Anytime, Anywhere</h1>
                <p className='text-semibold mt-4 text-xl'>
                    Welcome to Unibook Notes – your one-stop destination for study materials, handwritten notes, and exam-ready resources.
                    <br />
                    Here, you’ll find: <br />

                    ✅ Subject-wise organized notes <br />

                    ✅ Easy-to-read, exam-focused content <br />

                    ✅ Downloadable PDFs for quick access <br />

                    ✅ Trusted by students for accuracy and clarity <br />

                    Whether you’re preparing for exams, revising topics, or looking for shortcut guides, Unibook Notes makes learning simple and effective. Stay ahead in your studies with reliable notes curated just for you.
                </p>
                <Link to="/">
                    <button className='bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-700 duration-300 mt-6'>
                        Back</button>
                </Link>
            </div>
            <div className='mt-4 grid grid-cols-1 md:grid-cols-4'>
                {
                    list.map((item) => (
                        <Cards key={item.id} item={item} />
                    ))
                }
            </div>
        </div>
    )
}

export default Note

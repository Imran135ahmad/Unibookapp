import React from 'react'
function Contacts() {
    return (
        <div className='flex flex-col items-center justify-center h-screen space-y-4 mt-10'>
            <form action="">
                <h3 className="font-bold text-2xl">Contact us </h3>
                {/* Name */}
                <div className='mt-4 space-y-2'>
                    <span>Name</span>
                    <br />
                    <input type="text" placeholder='Enter your name' className='w-80 px-3 py-1 border rounded-md outline-none'
                    />
                </div>
                <div className='mt-4 space-y-2'>
                    <span>Email</span>
                    <br />
                    <input type="email" placeholder='Enter your email' className='w-80 px-3 py-1 border rounded-md outline-none' />
                </div>
                <div>
                    <span>Massage</span>
                    <br />
                    <input type="text" placeholder='Type your massage' className='w-80 px-3 py-8 border rounded-md outline-none'
                    />
                </div>
                <div className='mt-4'>
                    <button className='bg-green-500 rounded-md px-3 py-1 hover:bg-green-700 text-white'>Submit</button>
                </div>
            </form>

        </div>
    )
}

export default Contacts

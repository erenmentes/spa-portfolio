import React from 'react'

const Home = () => {

    const handleScroll = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className='flex flex-col items-center justify-center scroll-smooth'>


            <header className="fixed top-0 left-0 w-full bg-transparent flex justify-center z-50">
                <nav className='flex h-[60px] w-[90%] max-w-7xl items-center px-4 bg-white/30 rounded-full bg-clip-padding backdrop-filter backdrop-blur-md border border-white/50 my-4 flex-wrap min-h-fit text-center justify-center sm:justify-between'>
                    <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-300'>Eren Menteş</h2>
                    <div className="flex gap-6 flex-wrap md:gap-16 ml-2 sm:ml-0 text-lg font-bold">
                        <button onClick={() => handleScroll('skills')} className="hover:underline">Skills</button>
                        <button onClick={() => handleScroll('projects')} className="hover:underline">Projects</button>
                        <button onClick={() => handleScroll('contact')} className="hover:underline">Contact</button>
                    </div>
                </nav>
            </header>


            <main className='max-w-[600px] items-center text-center justify-center min-h-screen'>
                <h1 className='text-5xl sm:text-6xl md:text-7xl lg:text-8xl mt-32'>Hi! I'm Eren.</h1>
                <p className='my-10 text-lg'>
                    Hello, my full name is Eren Menteş. I'm 17 years old. I am a fullstack web developer.
                    I'm currently working with <span className="font-extrabold bg-gradient-to-r from-green-600 via-sky-400 to-green-400 bg-clip-text text-transparent">MERN</span> Stack.
                    Outside of coding, I enjoy music, video games and anime.
                </p>
                <div className="flex items-center mx-auto justify-center my-8 flex-wrap gap-4">
                    <span className='bg-blue-200 px-2 py-0.5 rounded-full border border-blue-300'>Fullstack Web</span>
                    <span className='bg-blue-200 px-2 py-0.5 rounded-full border border-blue-300'>REST Api</span>
                    <span className='bg-blue-200 px-2 py-0.5 rounded-full border border-blue-300'>Rust & Go</span>
                </div>

                <div className="flex flex-col items-center justify-center my-8 mt-48">
                    <span className="text-gray-600 text-sm font-medium uppercase mb-2">Scroll for more</span>
                    <div className="w-[1px] h-24 bg-gradient-to-b from-black to-gray-100"></div>
                </div>
            </main>


            <section className='bg-black w-full text-white text-center items-center justify-center mx-auto max-h-fit py-8 pt-24 shadow-2xl shadow-black' id='skills'>
                <div className='flex flex-col items-center justify-center'>
                    <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mt-8 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent'>My Skills</h1>
                    <div className="skills flex flex-wrap items-center justify-center text-white my-8 gap-4 max-w-[700px] ">
                        {['HTML', 'CSS', 'JavaScript', 'Typescript', 'React', 'MongoDB', 'Mongoose', 'Expressjs', 'Nodejs', 'Git', 'Github', 'Postman', 'Linux'].map(skill => (
                            <span key={skill} className="group relative inline-block rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 transform hover:scale-105 cursor-pointer bg-white/10 backdrop-blur-md border border-white/50">
                                <span className="relative z-10 text-white">{skill}</span>
                            </span>
                        ))}
                    </div>
                </div>
            </section>


            <section className='min-h-screen min-w-screen py-8 pt-24 items-center text-center mx-auto flex flex-col bg-black text-white' id='projects'>
                <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mt-8 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent'>My Projects</h1>
                <div className="projects grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-16 gap-6 w-full max-w-6xl mx-auto px-4">
                    {[...Array(6)].map((_, i) => (
                        <a key={i} href="#" className="block transition-transform duration-300 hover:scale-105">
                            <div className="project-box border border-zinc-800 backdrop-blur-md bg-zinc-900/50 text-start p-6 rounded-2xl shadow-lg transition-all duration-300 hover:bg-zinc-800/60">
                                <h1 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold mb-2'>Project Title</h1>
                                <p className='text-slate-400 text-sm'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sequi repudiandae unde voluptas magni aliquid quaerat? At aut saepe laborum perspiciatis?</p>
                            </div>
                        </a>
                    ))}
                </div>
            </section>


            <section className='flex flex-col items-center text-center justify-center mx-auto py-8 pt-24 max-w-4xl min-h-screen' id='contact'>
                <h1 className='text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mt-8 bg-gradient-to-r from-black to-zinc-600 bg-clip-text text-transparent'>
                    Get In Touch
                </h1>
                <p className='mt-4 text-lg text-zinc-700'>
                    I'd love to hear your ideas, questions, or project proposals. How can i help you?
                </p>

                <div className='w-full mt-10 grid grid-cols-1 md:grid-cols-2 gap-8'>

                    <div className='p-6 sm:p-8 bg-white rounded-lg shadow-xl'>
                        <h2 className='text-2xl font-semibold text-zinc-800 mb-4'>Send a Message</h2>
                        <form className='flex flex-col space-y-4'>
                            <div>
                                <label htmlFor='name-2' className='block text-left text-sm font-medium text-zinc-700'>Full Name</label>
                                <input type='text' id='name-2' name='name-2' className='mt-1 block w-full px-4 py-2 border border-zinc-300 rounded-md shadow-sm focus:ring-zinc-500 focus:border-zinc-500' placeholder='Your first and last name' disabled/>
                            </div>
                            <div>
                                <label htmlFor='email-2' className='block text-left text-sm font-medium text-zinc-700'>Email Address</label>
                                <input type='email' id='email-2' name='email-2' className='mt-1 block w-full px-4 py-2 border border-zinc-300 rounded-md shadow-sm focus:ring-zinc-500 focus:border-zinc-500' placeholder='email@example.com' disabled/>
                            </div>
                            <div>
                                <label htmlFor='message-2' className='block text-left text-sm font-medium text-zinc-700'>Your Message</label>
                                <textarea id='message-2' name='message-2' rows='4' className='mt-1 block w-full px-4 py-2 border border-zinc-300 rounded-md shadow-sm focus:ring-zinc-500 focus:border-zinc-500' placeholder='You can write your message here...' disabled></textarea>
                            </div>
                            <button type='submit' className='w-full px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-zinc-600 hover:bg-zinc-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-zinc-500' disabled>
                                Send
                            </button>
                        </form>
                    </div>


                    <div className='p-6 sm:p-8 bg-white rounded-lg shadow-xl flex flex-col justify-center'>
                        <h2 className='text-2xl font-semibold text-zinc-800 mb-4'>Alternative Ways to Connect</h2>
                        <div className='space-y-6 text-left'>
                            <div className='flex items-center space-x-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-2 0V7a2 2 0 00-2-2H5a2 2 0 00-2 2v1m18 0v8a2 2 0 01-2 2H5a2 2 0 01-2-2v-8m9 10a2 2 0 100-4 2 2 0 000 4z" />
                                </svg>
                                <a href='mailto:info@example.com' className='text-lg text-zinc-700 hover:text-zinc-900'>info@example.com</a>
                            </div>
                            <div className='flex items-center space-x-4'>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-zinc-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-12a2 2 0 01-2-2v-2z" />
                                </svg>
                                <a href='tel:+905551234567' className='text-lg text-zinc-700 hover:text-zinc-900'>+90 555 123 45 67</a>
                            </div>
                        </div>

                        <div className='mt-8 text-left'>
                            <h3 className='text-xl font-semibold text-zinc-800 mb-4'>Follow me on Social Media</h3>
                            <div className='flex space-x-6'>
                                <a href='https://linkedin.com' target='_blank' rel='noopener noreferrer' aria-label='LinkedIn'>
                                    <img src="https://img.icons8.com/?size=100&id=8808&format=png&color=000000" alt="" width={48}/>
                                </a>
                                <a href='https://twitter.com' target='_blank' rel='noopener noreferrer' aria-label='Twitter'>
                                    <img src="https://img.icons8.com/?size=100&id=phOKFKYpe00C&format=png&color=000000" alt="" width={48}/>
                                </a>
                                <a href='https://github.com/erenmentes' target='_blank' rel='noopener noreferrer' aria-label='GitHub'>
                                    <img src="https://img.icons8.com/?size=100&id=3tC9EQumUAuq&format=png&color=000000" alt="" width={48}/>
                                </a>
                                <a href='https://instagram.com' target='_blank' rel='noopener noreferrer' aria-label='Instagram'>
                                    <img src="https://img.icons8.com/?size=100&id=32309&format=png&color=000000" alt="" width={48}/>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    )
}

export default Home

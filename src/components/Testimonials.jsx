import React from 'react'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Senior Developer',
    image: 'https://images.pexels.com/photos/20819286/pexels-photo-20819286.jpeg',
    content: 'This AI-powered development platform has revolutionized how we write code. The intelligent suggestions saves us hours everyday.',
  },
  {
    name: 'Marcus Rodriguez',
    role: 'Tech Lead',
    image: 'https://media.istockphoto.com/id/2194078950/photo/profile-picture-of-smiling-confident-arabic-businessman.jpg?b=1&s=612x612&w=0&k=20&c=fKAhUvsT3eFm2XDIVoytdrlYpYQWvYmt-hSuNG0_18Y=',
    content: 'The automated testing and debugging features are game-changers. We ship code',
  },
  {
    name: 'Emily Watson',
    role: 'CTO',
    image: 'https://media.istockphoto.com/id/2224866650/photo/woman-wears-casual-clothing-posing-standing-in-cozy-domestic-room.jpg?b=1&s=612x612&w=0&k=20&c=vYhgSb4gHXe7KnElioZcWlvRAzLIStPsmxgZDW1LNKM=',
    content: "Our development velocity increased by 300% since adopting this platform. It's ",
  },
]

export default function Testimonials() {
  return(
    <section
      id='testimonials'
      className='py-16 sm:py-20 px-10 sm:px-6 lg:px-8 relative'
    >
      <div className='max-w-7xl mx-auto'>
        <div className='flex flex-col lg:flex-row items-start gap-8 sm:gap-12 lg:gap-16'>
          {/*left-side header*/}
          <div className='lg:w-1/2 w-full text-center lg:text-left'>
            <h2 className='text-5xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6'>
              What developers are saying about us
            </h2>
            <p className='text-gray-400 text-base text-xl sm:text-lg mx-w-2xl mx-auto'>
              Everything you need to build, test and deploy applications with AI-powered development tools.
            </p>
          </div>
          {/*right-side testimonials*/}
          <div className="lg:w-1/2 w-full">
            <div className='space-y-6 sm:space-y-8'>
              {testimonials.map((testimonial, key) => (
                <div key={key} className='bg-slate-900/50 p-4 sm:p-6 backdrop-bur-sm border border-slate-800 rounded-xl sm:rounded-2xl'>
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="flex-shrink-0">
                      <div className='text-xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent'>
                        "
                      </div>
                    </div>
                    <div className="flex-grow">
                      <p className='text-white text-base sm:tet-lg leading-relaxed mb-3 sm:mb-4'>{testimonial.content}</p>
                      <div className='flex items-center space-x-2 sm:space-x-3'>
                        <img
                          src={testimonial.image}
                          alt={testimonial.name}
                          className='w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover'
                        />
                        <div>
                          <h4 className='font-semibold text-white test-sm sm:text-base'>
                            {testimonial.name}
                          </h4>
                          <p className='text-xs sm:text-sm text-gray-400'>
                            {testimonial.role}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
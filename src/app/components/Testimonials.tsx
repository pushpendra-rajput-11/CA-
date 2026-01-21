import { motion } from 'motion/react';
import { Star, Quote } from 'lucide-react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

export function Testimonials({ darkMode }: { darkMode: boolean }) {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      role: 'Business Owner',
      company: 'Kumar Enterprises',
      image: 'https://images.unsplash.com/photo-1556740758-90de374c12ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMGJ1c2luZXNzJTIwY2xpZW50c3xlbnwxfHx8fDE3NjU2MjkwMjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      rating: 5,
      text: 'P. S. R. & Company has been instrumental in managing our business finances. Their expertise in GST and tax planning has saved us significant amounts. Highly professional team!',
    },
    {
      name: 'Priya Sharma',
      role: 'Entrepreneur',
      company: 'Sharma Textiles',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      rating: 5,
      text: 'Excellent service! They helped me with MSME registration and business loan documentation. The process was smooth and hassle-free. Thank you for your dedicated support!',
    },
    {
      name: 'Amit Patel',
      role: 'CA Professional',
      company: 'Patel & Associates',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
      rating: 5,
      text: 'Working with P. S. R. & Company has been a great experience. Their knowledge of tax laws and compliance is exceptional. They always deliver on time with accuracy.',
    },
    {
      name: 'Sneha Desai',
      role: 'Startup Founder',
      company: 'TechVision Solutions',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400',
      rating: 5,
      text: 'As a startup, we needed guidance on multiple fronts - from registration to tax planning. P. S. R. & Company provided comprehensive support. Highly recommended!',
    },
    {
      name: 'Vikram Singh',
      role: 'Retail Business',
      company: 'Singh Trading Co.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
      rating: 5,
      text: 'Their team is very responsive and knowledgeable. They handle all our GST filings and tax returns efficiently. Great service at competitive prices!',
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className={`py-20 relative overflow-hidden ${
      darkMode ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-600 to-indigo-700'
    }`}>
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '50px 50px',
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className={`inline-block px-4 py-2 rounded-full mb-4 ${
            darkMode ? 'bg-gray-700 text-white' : 'bg-white/20 text-white'
          }`}>
            <Star className="w-4 h-4 inline mr-2" />
            Testimonials
          </div>
          <h2 className={`${darkMode ? 'text-white' : 'text-white'} mb-4`}>What Our Clients Say</h2>
          <p className={`${darkMode ? 'text-gray-300' : 'text-blue-100'} max-w-2xl mx-auto`}>
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="testimonials-slider"
        >
          <Slider {...settings}>
            {testimonials.map((testimonial, index) => (
              <div key={index} className="px-3">
                <motion.div
                  whileHover={{ y: -10 }}
                  className={`rounded-2xl p-6 shadow-xl h-full ${
                    darkMode ? 'bg-gray-800 text-white' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full object-cover border-4 border-blue-100"
                    />
                    <div className="flex-1">
                      <h4 className={`${darkMode ? 'text-white' : 'text-gray-900'}`}>{testimonial.name}</h4>
                      <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{testimonial.role}</p>
                      <p className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{testimonial.company}</p>
                    </div>
                    <Quote className={`w-8 h-8 flex-shrink-0 ${darkMode ? 'text-gray-500' : 'text-blue-200'}`} />
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>

                  <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} italic`}>"{testimonial.text}"</p>
                </motion.div>
              </div>
            ))}
          </Slider>
        </motion.div>
      </div>

      <style>{`
        .testimonials-slider .slick-dots {
          bottom: -50px;
        }
        .testimonials-slider .slick-dots li button:before {
          color: ${darkMode ? 'white' : 'white'};
          font-size: 12px;
        }
        .testimonials-slider .slick-dots li.slick-active button:before {
          color: ${darkMode ? 'white' : 'white'};
        }
      `}</style>
    </section>
  );
}

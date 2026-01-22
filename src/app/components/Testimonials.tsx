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
      image:
        'https://images.unsplash.com/photo-1556740758-90de374c12ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      rating: 5,
      text:
        'P. S. R. & Company has been instrumental in managing our business finances. Their expertise in GST and tax planning has saved us significant amounts.',
    },
    {
      name: 'Priya Sharma',
      role: 'Entrepreneur',
      company: 'Sharma Textiles',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
      rating: 5,
      text:
        'Excellent service! They helped me with MSME registration and business loan documentation. The process was smooth and hassle-free.',
    },
    {
      name: 'Amit Patel',
      role: 'CA Professional',
      company: 'Patel & Associates',
      image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400',
      rating: 5,
      text:
        'Their knowledge of tax laws and compliance is exceptional. They always deliver accurate work on time.',
    },
    {
      name: 'Sneha Desai',
      role: 'Startup Founder',
      company: 'TechVision Solutions',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400',
      rating: 5,
      text:
        'As a startup, we needed guidance from registration to tax planning. Their team provided complete support.',
    },
    {
      name: 'Vikram Singh',
      role: 'Retail Business',
      company: 'Singh Trading Co.',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
      rating: 5,
      text:
        'Very responsive and knowledgeable team. They handle all our GST filings smoothly.',
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    arrows: false,
    adaptiveHeight: true,
    responsive: [
      {
        breakpoint: 1280,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <section
      className={`py-20 relative overflow-hidden ${
        darkMode
          ? 'bg-gray-900'
          : 'bg-gradient-to-br from-blue-600 to-indigo-700'
      }`}
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4 ${
              darkMode ? 'bg-gray-700 text-white' : 'bg-white/20 text-white'
            }`}
          >
            <Star className="w-4 h-4" />
            Testimonials
          </div>

          <h2 className="text-white mb-4">What Our Clients Say</h2>
          <p className="text-blue-100 max-w-2xl mx-auto">
            Don&apos;t just take our word for it — hear from our satisfied clients
          </p>
        </motion.div>

        {/* Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="testimonials-slider"
        >
          <Slider {...settings}>
            {testimonials.map((t, i) => (
              <div key={i} className="px-2 sm:px-3">
                <motion.div
                  whileHover={
                    typeof window !== 'undefined' && window.innerWidth > 768
                      ? { y: -8 }
                      : {}
                  }
                  transition={{ duration: 0.3 }}
                  className={`rounded-2xl p-6 shadow-xl min-h-[320px] ${
                    darkMode ? 'bg-gray-800 text-white' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover border-4 border-blue-100"
                    />

                    <div className="flex-1">
                      <h4 className="text-lg font-semibold">{t.name}</h4>
                      <p className="text-sm opacity-80">{t.role}</p>
                      <p className="text-xs opacity-60">{t.company}</p>
                    </div>

                    <Quote className="w-7 h-7 text-blue-300" />
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(t.rating)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>

                  <p className="text-sm italic opacity-80">
                    &quot;{t.text}&quot;
                  </p>
                </motion.div>
              </div>
            ))}
          </Slider>
        </motion.div>
      </div>

      {/* Slider Fix Styles */}
      <style>{`
        .testimonials-slider {
          width: 100%;
        }

        .testimonials-slider .slick-track {
          display: flex;
        }

        .testimonials-slider .slick-slide {
          display: flex;
          height: auto;
        }

        .testimonials-slider .slick-slide > div {
          width: 100%;
        }

        .testimonials-slider .slick-dots {
          bottom: -40px;
        }

        .testimonials-slider .slick-dots li button:before {
          color: white;
          font-size: 10px;
          opacity: 0.6;
        }

        .testimonials-slider .slick-dots li.slick-active button:before {
          opacity: 1;
        }
      `}</style>
    </section>
  );
}

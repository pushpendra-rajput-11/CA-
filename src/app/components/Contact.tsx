import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import emailjs from "@emailjs/browser";

export function Contact({ darkMode }: { darkMode: boolean }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    emailjs
      .send(
        "service_jhc06iw", // <-- copy from EmailJS
        "template_w1lr3po", // <-- copy from EmailJS
        formData,
        "shMSugLOw4qTELwmv" // <-- copy from EmailJS (User ID / Public Key)
      )

      .then(() => {
        toast.success("Message sent successfully! We'll get back to you soon.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          message: "",
        }); // reset form
      })
      .catch((error) => {
        console.error(error);
        toast.error("Failed to send message. Please try again later.");
      });
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section
      id="contact"
      className={`py-20 bg-gradient-to-br ${darkMode ? "from-gray-900 to-gray-800" : "from-gray-50 to-white"
        }`}
    >
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4">
            <MessageSquare className="w-4 h-4 inline mr-2" />
            Contact Us
          </div>
          <h2 className={`${darkMode ? "text-white" : "text-gray-900"} mb-4`}>
            Get in Touch
          </h2>
          <p
            className={`${darkMode ? "text-gray-300" : "text-gray-600"
              } max-w-2xl mx-auto`}
          >
            Have questions or need assistance? Our team is here to help you
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h3
                className={`${darkMode ? "text-white" : "text-gray-900"} mb-6`}
              >
                Contact Information
              </h3>

              <div className="space-y-4">
                {[
                  {
                    icon: Phone,
                    title: "Phone",
                    content: "8305058540",
                    link: "tel:8305058540",
                    color: "from-blue-500 to-blue-600",
                  },
                  {
                    icon: Mail,
                    title: "Email",
                    content: "gst.mahendrarajput@gmail.com",
                    link: "mailto:gst.mahendrarajput@gmail.com",
                    color: "from-indigo-500 to-indigo-600",
                  },
                  {
                    icon: MapPin,
                    title: "Address",
                    content:
                      "S/83, Second floor, Yaswant Plaza near by railway station, Indore, India",
                    link: "#",
                    color: "from-purple-500 to-purple-600",
                  },
                ].map((item, index) => (
                  <motion.a
                    key={item.title}
                    href={item.link}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ x: 5 }}
                    className={`flex items-start gap-4 p-4 rounded-xl border transition-all group
  ${darkMode
                        ? "bg-gray-800 border-gray-700 hover:bg-gray-700"
                        : "bg-white border-gray-200 hover:shadow-lg"
                      }
`}
                  >
                    <div
                      className={`bg-gradient-to-br ${item.color} p-3 rounded-lg group-hover:scale-110 transition-transform`}
                    >
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className={`${darkMode ? "text-gray-400" : "text-gray-600"} mb-1`}>
  {item.title}
</p>
<p className={darkMode ? "text-white" : "text-gray-900"}>
  {item.content}
</p>

                    </div>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Working Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
             className={`rounded-xl p-6 border
  ${
    darkMode
      ? "bg-gray-800 border-gray-700"
      : "bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-100"
  }
`}

            >
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-6 h-6 text-blue-600" />
                <h4 className={darkMode ? "text-white" : "text-gray-900"}>
  Working Hours
</h4>
              </div>
<div className={`space-y-2 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>

                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>10:00 AM - 9:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>11:00 AM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </motion.div>

            {/* WhatsApp Button */}
            <motion.a
              href="https://wa.me/918305058540"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center justify-center gap-3 bg-green-500 text-white py-4 rounded-xl hover:bg-green-600 transition-colors shadow-lg"
            >
              <MessageSquare className="w-5 h-5" />
              <span>Chat on WhatsApp</span>
            </motion.a>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form
  onSubmit={handleSubmit}
  className={`rounded-2xl shadow-xl p-8 space-y-6 ${
    darkMode ? "bg-gray-800" : "bg-white"
  }`}
>

              <div>
                <label className={`${darkMode ? "text-gray-300" : "text-gray-700"} mb-2`}>
Full Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent
  ${
    darkMode
      ? "bg-gray-900 border-gray-700 text-white placeholder-gray-400"
      : "bg-white border-gray-300 text-gray-900"
  }
`}

                  placeholder="Enter your name"
                />
              </div>

              <div>
                <label className={`${darkMode ? "text-gray-300" : "text-gray-700"} mb-2`}>
Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent
  ${
    darkMode
      ? "bg-gray-900 border-gray-700 text-white placeholder-gray-400"
      : "bg-white border-gray-300 text-gray-900"
  }
`}

                  placeholder="Enter your email"
                />
              </div>

              <div>
                <label className={`${darkMode ? "text-gray-300" : "text-gray-700"} mb-2`}>

                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent
  ${
    darkMode
      ? "bg-gray-900 border-gray-700 text-white placeholder-gray-400"
      : "bg-white border-gray-300 text-gray-900"
  }
`}

                  placeholder="Enter your phone number"
                />
              </div>

              <div>
                <label className={`${darkMode ? "text-gray-300" : "text-gray-700"} mb-2`}>

                  Service Interested In
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent
  ${
    darkMode
      ? "bg-gray-900 border-gray-700 text-white placeholder-gray-400"
      : "bg-white border-gray-300 text-gray-900"
  }
`}

                >
                  <option value="">Select a service</option>
                  <option value="itr">Income Tax Return Filing</option>
                  <option value="gst-reg">GST Registration</option>
                  <option value="gst-filing">GST Return Filing</option>
                  <option value="tds">TDS Filing</option>
                  <option value="business-loan">Business Loan</option>
                  <option value="msme">MSME Registration</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Tell us how we can help you..."
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                <span>Send Message</span>
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 rounded-2xl overflow-hidden shadow-xl"
        >
          <iframe
            src="https://www.google.com/maps/search/S%2F83,+Second+floor,+Yashwant+Plaza+near+by+railway+station,+Indore/@22.7357735,75.8650144,6206m/data=!3m2!1e3!4b1?entry=ttu&g_ep=EgoyMDI1MTIwOS4wIKXMDSoASAFQAw%3D%3Dhttps://www.google.com/search?q=Yaswant+Plaza+near+by+railway+station%2C+Indore&sxsrf=AE3TifP4s2Q0HNkqfQBQ68FZwdI0xHTu-A%3A1765691307365"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="Office Location"
          />
        </motion.div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, Mail, Phone, Clock, Send, CheckCircle, 
  Globe, MessageSquare, ArrowRight, Share2, Heart, Camera
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const fontHeading = "font-['Urbanist',system-ui,-apple-system,sans-serif]";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    tourInterest: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    
    // Reset after showing success
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '', tourInterest: '' });
    }, 3000);
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--neutral-50)' }}>
      <Navbar forceScrolled />

      {/* ── Hero ── */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg"
            alt="Contact Visit Ethiopia"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
        </div>

        <div className="relative z-10 w-full px-4 md:px-8 lg:px-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-5 border border-white/20">
            <MessageSquare className="w-4 h-4 text-yellow-400" strokeWidth={1.5} />
            <span className="text-white/90 text-sm font-semibold" >Get in Touch</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-5 leading-tight tracking-tight" >
            Contact <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-amber-300">Visit Ethiopia</span>
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto font-light">
            Have questions about your trip? Our travel experts are here to help you plan the perfect Ethiopian adventure.
          </p>
        </div>
      </section>

      {/* ── Contact Info Cards ── */}
      <section className="bg-white border-b border-stone-200">
        <div className="w-full px-4 md:px-8 lg:px-16 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <MapPin className="w-6 h-6" strokeWidth={1.5} />, title: 'Visit Us', lines: ['Bole District', 'Africa Avenue', 'Addis Ababa, Ethiopia'] },
              { icon: <Mail className="w-6 h-6" strokeWidth={1.5} />, title: 'Email Us', lines: ['info@travel-eth.com', 'bookings@travel-eth.com', 'support@travel-eth.com'] },
              { icon: <Phone className="w-6 h-6" strokeWidth={1.5} />, title: 'Call Us', lines: ['+251 911 234 567', '+251 911 234 568', 'Mon-Sat 8am-6pm'] },
              { icon: <Clock className="w-6 h-6" strokeWidth={1.5} />, title: 'Office Hours', lines: ['Monday - Friday: 8AM - 6PM', 'Saturday: 9AM - 4PM', 'Sunday: Closed'] },
            ].map((item, i) => (
              <div key={i} className="text-center p-6 bg-stone-50 rounded-2xl border border-stone-100 hover:shadow-md transition-shadow">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-green-100 text-green-700 mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-stone-800 mb-3" >{item.title}</h3>
                {item.lines.map((line, j) => (
                  <p key={j} className="text-stone-500 text-sm">{line}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main Content: Form + Map/Info ── */}
      <section className="py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-sm border border-stone-100">
              <h2 className="text-2xl font-bold text-stone-900 mb-2" >Send Us a Message</h2>
              <p className="text-stone-500 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-700 mb-4">
                    <CheckCircle className="w-8 h-8" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-xl font-bold text-stone-900 mb-2" >Message Sent!</h3>
                  <p className="text-stone-500">Thank you for reaching out. We'll respond shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <Label className="text-stone-700">Full Name</Label>
                      <Input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <Label className="text-stone-700">Email Address</Label>
                      <Input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <Label className="text-stone-700">Subject</Label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all bg-white"
                    >
                      <option value="">Select a subject</option>
                      <option value="booking">Tour Booking Inquiry</option>
                      <option value="custom">Custom Tour Request</option>
                      <option value="general">General Question</option>
                      <option value="support">Customer Support</option>
                      <option value="partnership">Partnership Opportunity</option>
                    </select>
                  </div>

                  <div>
                    <Label className="text-stone-700">Interested Tour (Optional)</Label>
                    <select
                      name="tourInterest"
                      value={formData.tourInterest}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-stone-200 focus:border-green-500 focus:ring-2 focus:ring-green-500/20 outline-none transition-all bg-white"
                    >
                      <option value="">Select a tour</option>
                      <option value="historic-north">Historic Northern Circuit</option>
                      <option value="simien-trek">Simien Mountains Trek</option>
                      <option value="danakil">Danakil Extreme Expedition</option>
                      <option value="omo-valley">Omo Valley Tribal Journey</option>
                      <option value="coffee">Ethiopian Coffee Trail</option>
                      <option value="bale">Bale Mountains Wildlife Safari</option>
                      <option value="custom">Custom Tour</option>
                    </select>
                  </div>

                  <div>
                    <Label className="text-stone-700">Your Message</Label>
                    <Textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Tell us about your travel plans, questions, or special requirements..."
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    variant="gradient"
                    className="w-full py-4"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" strokeWidth={1.5} />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              )}
            </div>

            {/* Right Side: Map & Additional Info */}
            <div className="space-y-8">
              {/* Map Placeholder */}
              <div className="bg-stone-100 rounded-3xl overflow-hidden h-80 relative">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/4/42/Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg/1280px-Simien_Mountains_Landscape%2C_Ethiopia_%282466091417%29.jpg"
                  alt="Ethiopia Landscape"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="text-center text-white">
                    <MapPin className="w-12 h-12 mx-auto mb-3" strokeWidth={1.5} />
                    <p className="text-lg font-bold" >Addis Ababa, Ethiopia</p>
                    <p className="text-white/70 text-sm">Bole District, Africa Avenue</p>
                  </div>
                </div>
              </div>

              {/* Quick Contact Options */}
              <div className="bg-green-50 rounded-3xl p-8 border border-green-100">
                <h3 className="text-xl font-bold text-stone-900 mb-4" >Why Choose Us?</h3>
                <ul className="space-y-3">
                  {[
                    'Local expertise with 10+ years experience',
                    '24/7 support during your trip',
                    'Licensed, professional guides',
                    'Flexible booking & cancellation',
                    'Sustainable tourism practices'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-stone-600">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" strokeWidth={2} />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social Media */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-stone-100 text-center">
                <h3 className="text-lg font-bold text-stone-900 mb-4" >Follow Our Journey</h3>
                <div className="flex justify-center gap-4">
                  {[
                    { icon: <Globe className="w-5 h-5" />, label: 'Website' },
                    { icon: <Share2 className="w-5 h-5" />, label: 'Social' },
                    { icon: <Camera className="w-5 h-5" />, label: 'Photos' },
                    { icon: <Heart className="w-5 h-5" />, label: 'Follow' },
                  ].map((social, i) => (
                    <a
                      key={i}
                      href="#"
                      className="w-12 h-12 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 hover:bg-green-600 hover:text-white transition-all duration-300"
                      aria-label={social.label}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="bg-red-50 rounded-2xl p-6 border border-red-100">
                <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2" >
                  <Phone className="w-5 h-5" />
                  24/7 Emergency Line
                </h4>
                <p className="text-red-700 text-2xl font-bold" >+251 911 999 999</p>
                <p className="text-red-600/70 text-sm mt-1">For urgent matters during your trip</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Section ── */}
      <section className="py-16 px-4 md:px-8 lg:px-16 bg-white border-t border-stone-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-stone-900 text-center mb-12" >Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { q: 'How far in advance should I book?', a: 'We recommend booking at least 2-3 months in advance, especially for peak season (October-March).' },
              { q: 'Do you offer private tours?', a: 'Yes! All our tours can be customized for private groups with flexible itineraries.' },
              { q: 'What payment methods do you accept?', a: 'We accept bank transfers, credit cards, and PayPal. A 30% deposit secures your booking.' },
              { q: 'Is travel insurance included?', a: 'Travel insurance is not included but we strongly recommend purchasing comprehensive coverage.' },
              { q: 'Can I customize my itinerary?', a: 'Absolutely! Contact us for a custom tour designed around your interests and schedule.' },
              { q: 'What is your cancellation policy?', a: 'Full refund up to 30 days before departure. 50% refund 15-30 days prior.' },
            ].map((faq, i) => (
              <div key={i} className="bg-stone-50 rounded-2xl p-6 border border-stone-100">
                <h4 className="font-bold text-stone-800 mb-2" >{faq.q}</h4>
                <p className="text-stone-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-green-800 to-green-950">
        <div className="max-w-3xl mx-auto text-center text-white">
          <div className="flex justify-center mb-4">
            <div className="flex h-1 w-20 rounded-full overflow-hidden">
              <div className="flex-1 bg-green-400" />
              <div className="flex-1 bg-yellow-400" />
              <div className="flex-1 bg-red-400" />
            </div>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 tracking-tight" >
            Ready to Start Your Journey?
          </h2>
          <p className="text-white/70 text-lg mb-8 font-light max-w-lg mx-auto">
            Browse our curated tours or contact us for a custom itinerary tailored to your dreams.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/tours"
              className="px-8 py-4 rounded-full font-bold text-base bg-yellow-400 text-green-900 hover:bg-yellow-300 transition-all duration-300 shadow-lg no-underline inline-flex items-center justify-center gap-2"
            >
              Browse Tours
              <ArrowRight className="w-5 h-5" strokeWidth={2} />
            </Link>
            <Link to="/destinations"
              className="px-8 py-4 rounded-full font-bold text-base text-white border-2 border-white/30 hover:border-white/60 hover:bg-white/10 transition-all duration-300 no-underline inline-flex items-center justify-center"
            >
              Explore Destinations
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

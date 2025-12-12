import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import { FiDollarSign, FiCalendar, FiUsers, FiTrendingUp, FiCheck } from 'react-icons/fi';

const features = [
  {
    icon: FiDollarSign,
    title: 'Set Your Own Rates',
    description: 'You control your pricing. Keep 85% of what you earn with transparent, automated payouts.',
  },
  {
    icon: FiCalendar,
    title: 'Flexible Scheduling',
    description: 'Teach on your own schedule. Set your availability and let learners book sessions that work for you.',
  },
  {
    icon: FiUsers,
    title: 'Global Reach',
    description: 'Connect with motivated learners from around the world who are eager to learn from your expertise.',
  },
  {
    icon: FiTrendingUp,
    title: 'Grow Your Brand',
    description: 'Build your reputation with reviews, testimonials, and a professional profile that showcases your skills.',
  },
];

const steps = [
  {
    number: 1,
    title: 'Create Your Profile',
    description: 'Sign up and build your mentor profile. Highlight your expertise, experience, and teaching style.',
  },
  {
    number: 2,
    title: 'Set Up Your Services',
    description: 'Create 1-on-1 sessions, group courses, or cohort programs. Set your pricing and availability.',
  },
  {
    number: 3,
    title: 'Start Getting Bookings',
    description: 'Learners discover your profile and book sessions. You get notified and can prepare for each session.',
  },
  {
    number: 4,
    title: 'Teach & Earn',
    description: 'Conduct sessions via our integrated video platform. Get paid automatically after each session.',
  },
];

const testimonials = [
  {
    name: 'Robin Dey Rudro',
    role: 'Full-Stack Engineer',
    quote: 'SkillConnect helped me monetize my expertise while helping aspiring developers. I love the flexible scheduling!',
    avatar: 'https://ui-avatars.com/api/?name=Robin+Dey+Rudro&background=3B82F6&color=fff',
    earnings: '$3,200/month',
  },
  {
    name: 'Md. Abdullah Al Saim',
    role: 'Product Designer',
    quote: 'The platform makes it so easy to manage my mentees and track sessions. Highly recommend for any professional!',
    avatar: 'https://ui-avatars.com/api/?name=Abdullah+Al+Saim&background=14B8A6&color=fff',
    earnings: '$2,800/month',
  },
];

const benefits = [
  'Integrated video conferencing',
  'Automated scheduling & reminders',
  'Secure payment processing',
  'Student management dashboard',
  'Performance analytics',
  'Marketing & promotion support',
];

function StartTeachingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-brand-teal to-teal-700 py-20 text-white">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-white blur-3xl" />
            <div className="absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-white blur-3xl" />
          </div>
          
          <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="inline-flex items-center rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                  🚀 Join 2,000+ Mentors
                </span>
                <h1 className="mt-6 text-4xl font-bold sm:text-5xl lg:text-6xl">
                  Share Your Expertise. Earn on Your Terms.
                </h1>
                <p className="mt-6 text-lg text-teal-100">
                  Turn your knowledge into income by mentoring learners worldwide. Set your schedule, 
                  control your rates, and build your reputation as an expert.
                </p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <Link
                    to="/signup"
                    className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-brand-teal shadow-lg transition hover:bg-gray-100"
                  >
                    Get Started for Free
                  </Link>
                  <Link
                    to="/about"
                    className="inline-flex items-center justify-center rounded-full border-2 border-white px-8 py-4 text-base font-semibold text-white transition hover:bg-white/10"
                  >
                    Learn More
                  </Link>
                </div>
                <p className="mt-6 text-sm text-teal-100">
                  ✓ No upfront fees &nbsp; ✓ Keep 85% of earnings &nbsp; ✓ Get paid weekly
                </p>
              </div>

              <div className="relative">
                <div className="rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-sm">
                  <h3 className="text-2xl font-bold">Average Mentor Earnings</h3>
                  <div className="mt-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-teal-100">Per Session</span>
                      <span className="text-3xl font-bold">$45</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-teal-100">Sessions/Week</span>
                      <span className="text-3xl font-bold">15</span>
                    </div>
                    <div className="h-px bg-white/20" />
                    <div className="flex items-center justify-between">
                      <span className="font-semibold">Monthly Income</span>
                      <span className="text-4xl font-bold">$2,700</span>
                    </div>
                  </div>
                  <p className="mt-4 text-sm text-teal-100">
                    * Average earnings based on active mentors teaching 15 hours/week
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="rounded-full bg-brand-teal/10 px-3 py-1 text-sm font-semibold text-brand-teal">
                Why Teach on SkillConnect
              </span>
              <h2 className="mt-4 text-3xl font-bold text-gray-900 sm:text-4xl">
                Everything You Need to Succeed
              </h2>
            </div>

            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div key={feature.title} className="text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-teal/10">
                    <feature.icon className="h-8 w-8 text-brand-teal" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">{feature.title}</h3>
                  <p className="mt-2 text-sm text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-gray-50 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">How It Works</h2>
              <p className="mt-4 text-lg text-gray-600">
                Get started in minutes and begin teaching today
              </p>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {steps.map((step) => (
                <div key={step.number} className="relative">
                  <div className="flex flex-col items-center text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-teal text-xl font-bold text-white">
                      {step.number}
                    </div>
                    <h3 className="mt-4 text-lg font-semibold text-gray-900">{step.title}</h3>
                    <p className="mt-2 text-sm text-gray-600">{step.description}</p>
                  </div>
                  {step.number < steps.length && (
                    <div className="absolute right-0 top-6 hidden h-px w-full bg-gray-200 lg:block" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <span className="rounded-full bg-brand-teal/10 px-3 py-1 text-sm font-semibold text-brand-teal">
                  Platform Features
                </span>
                <h2 className="mt-4 text-3xl font-bold text-gray-900">
                  All the Tools You Need in One Place
                </h2>
                <p className="mt-4 text-lg text-gray-600">
                  Focus on teaching while we handle the technology, payments, and logistics.
                </p>
                <ul className="mt-8 grid gap-4 sm:grid-cols-2">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3">
                      <FiCheck className="mt-1 h-5 w-5 flex-shrink-0 text-brand-teal" />
                      <span className="text-sm text-gray-700">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative">
                <div className="aspect-video rounded-2xl bg-gradient-to-br from-brand-teal/20 to-blue-100 p-1">
                  <div className="flex h-full items-center justify-center rounded-2xl bg-white">
                    <p className="text-gray-400">[Dashboard Preview Placeholder]</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-gray-50 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
                What Our Mentors Say
              </h2>
            </div>

            <div className="mt-12 grid gap-8 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <div key={testimonial.name} className="rounded-2xl border border-gray-200 bg-white p-8">
                  <div className="flex items-center gap-4">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="h-16 w-16 rounded-full"
                    />
                    <div>
                      <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                      <p className="text-sm text-gray-600">{testimonial.role}</p>
                      <p className="mt-1 text-sm font-semibold text-brand-teal">
                        {testimonial.earnings}
                      </p>
                    </div>
                  </div>
                  <p className="mt-6 text-gray-700 italic">"{testimonial.quote}"</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-brand-teal py-16 text-white">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold sm:text-4xl">Ready to Start Teaching?</h2>
            <p className="mt-4 text-lg text-teal-100">
              Join thousands of mentors who are already earning by sharing their expertise.
            </p>
            <div className="mt-8">
              <Link
                to="/signup"
                className="inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-base font-semibold text-brand-teal shadow-lg transition hover:bg-gray-100"
              >
                Create Your Free Account
              </Link>
            </div>
            <p className="mt-6 text-sm text-teal-100">
              No credit card required • Set up in 5 minutes • Start earning today
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default StartTeachingPage;

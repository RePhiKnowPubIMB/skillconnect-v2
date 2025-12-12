import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import TeacherCard from '../components/TeacherCard.jsx';

const categories = ['All', 'Development', 'Design', 'Data & AI', 'Business', 'Marketing'];

function BrowseMentorsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchMentors();
  }, []);

  const fetchMentors = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_API_URL}/users/teachers`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch mentors');
      }
      
      const data = await response.json();
      
      // Transform backend data to match TeacherCard expectations
      const transformedMentors = data.map(teacher => ({
        id: teacher._id,
        name: teacher.name,
        specialty: teacher.teacherProfile?.title || teacher.role || 'Professional Mentor',
        bio: teacher.teacherProfile?.bio || teacher.bio || 'Experienced professional ready to help you grow.',
        skills: teacher.teacherProfile?.skills || [],
        rating: teacher.teacherProfile?.rating || 5.0,
        reviews: teacher.teacherProfile?.totalReviews || 0,
        startingPrice: teacher.teacherProfile?.hourlyRate || 50,
        category: teacher.teacherProfile?.category || 'Other',
        avatar: teacher.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(teacher.name)}&background=3B82F6&color=fff`,
        href: `/mentors/${teacher._id}`,
      }));
      
      setMentors(transformedMentors);
      setError('');
    } catch (err) {
      console.error('Error fetching mentors:', err);
      setError('Failed to load mentors. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  const filteredMentors = mentors.filter((mentor) => {
    const matchesCategory = selectedCategory === 'All' || mentor.category === selectedCategory;
    const matchesSearch = 
      mentor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mentor.skills.some(skill => skill.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-brand-blue to-blue-700 py-16 text-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl font-bold sm:text-5xl">Find Your Perfect Mentor</h1>
              <p className="mt-4 text-lg text-blue-100">
                Connect with expert mentors for 1-on-1 sessions and accelerate your learning journey.
              </p>
              <div className="mt-8 flex justify-center">
                <div className="relative w-full max-w-2xl">
                  <input
                    type="text"
                    placeholder="Search by name, skill, or expertise..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-full px-6 py-4 text-gray-900 shadow-lg focus:outline-none focus:ring-4 focus:ring-white/30"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="glass-header border-b border-white/20 py-6">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold text-gray-700">Categories:</span>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    selectedCategory === category
                      ? 'glow-blue bg-brand-blue text-white shadow-lg shadow-brand-blue/30'
                      : 'glass-card border-white/20 text-gray-700 hover:border-brand-blue hover:text-brand-blue'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">
                {filteredMentors.length} {filteredMentors.length === 1 ? 'Mentor' : 'Mentors'} Available
              </h2>
              <select className="glass-card rounded-lg border-white/30 px-4 py-2 text-sm text-gray-700 focus:border-brand-blue focus:outline-none focus:ring-2 focus:ring-brand-blue/20">
                <option>Sort by: Recommended</option>
                <option>Highest Rated</option>
                <option>Most Sessions</option>
                <option>Lowest Price</option>
                <option>Highest Price</option>
              </select>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="glow-blue mx-auto h-12 w-12 animate-spin rounded-full border-4 border-brand-blue border-t-transparent"></div>
                  <p className="mt-4 text-gray-700">Loading mentors...</p>
                </div>
              </div>
            ) : error ? (
              <div className="glass-card rounded-2xl border-red-300 bg-red-50/70 p-12 text-center">
                <p className="text-lg font-semibold text-red-900">{error}</p>
                <button
                  onClick={fetchMentors}
                  className="mt-4 rounded-full bg-red-600 px-6 py-2 text-sm font-semibold text-white hover:bg-red-700"
                >
                  Try Again
                </button>
              </div>
            ) : filteredMentors.length > 0 ? (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredMentors.map((mentor) => (
                  <TeacherCard key={mentor.id} mentor={mentor} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
                <p className="text-lg font-semibold text-gray-900">No mentors found</p>
                <p className="mt-2 text-sm text-gray-500">
                  Try adjusting your search or filters to find what you're looking for.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-white py-16">
          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900">Become a Mentor</h2>
            <p className="mt-4 text-lg text-gray-600">
              Share your expertise with learners worldwide and earn while helping others grow.
            </p>
            <div className="mt-8">
              <Link
                to="/teach"
                className="inline-flex items-center justify-center rounded-full bg-brand-teal px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-teal/30 transition hover:bg-teal-600"
              >
                Start Teaching Today
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default BrowseMentorsPage;

import { useEffect, useState, useMemo } from 'react';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import CourseCard from '../components/CourseCard.jsx';
import TeacherCard from '../components/TeacherCard.jsx';

const categories = ['Design', 'Development', 'Career', 'Marketing', 'Security'];
const skills = ['UI/UX', 'Figma', 'React', 'Leadership', 'Cybersecurity', 'Interview Prep', 'Data Analysis'];

const ratingOptions = [
  { label: '4.5 stars & up', value: 4.5 },
  { label: '4.0 stars & up', value: 4.0 },
  { label: '3.0 stars & up', value: 3.0 },
];

const priceOptions = ['All', 'Free', '$', '$$', '$$$'];

function BrowsePage() {
  const [serviceType, setServiceType] = useState('All');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [ratingThreshold, setRatingThreshold] = useState(null);
  const [priceTier, setPriceTier] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchListings();
  }, []);

  const fetchListings = async () => {
    try {
      // Fetch courses from MongoDB
      const coursesResponse = await fetch('http://localhost:5000/api/courses');
      const courses = coursesResponse.ok ? await coursesResponse.json() : [];
      
      // Fetch teachers/mentors from MongoDB
      const teachersResponse = await fetch('http://localhost:5000/api/users?role=teacher');
      const teachers = teachersResponse.ok ? await teachersResponse.json() : [];

      // Combine courses and teachers into listings
      const coursesWithType = courses.map(course => ({
        ...course,
        type: 'course',
        id: course._id,
        href: `/courses/${course._id}`,
      }));

      const teachersWithType = teachers.map(teacher => ({
        ...teacher,
        type: 'mentor',
        id: teacher._id,
        name: teacher.name,
        specialty: teacher.headline || 'Mentor',
        bio: teacher.bio || '',
        href: `/mentors/${teacher._id}`,
      }));

      setListings([...coursesWithType, ...teachersWithType]);
    } catch (error) {
      console.error('Error fetching listings:', error);
    } finally {
      setLoading(false);
    }
  };

  const toggleSelection = (value, setter) => {
    setter((prev) => (prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]));
  };

  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      if (serviceType !== 'All' && item.type !== (serviceType === 'Courses' ? 'course' : 'mentor')) {
        return false;
      }

      if (selectedCategories.length > 0 && !selectedCategories.includes(item.category)) {
        return false;
      }

      if (selectedSkills.length > 0) {
        const itemSkills = item.skills || [];
        const hasSkillMatch = selectedSkills.some((skill) => itemSkills.includes(skill));
        if (!hasSkillMatch) {
          return false;
        }
      }

      if (ratingThreshold && item.rating < ratingThreshold) {
        return false;
      }

      if (priceTier !== 'All' && item.priceTier !== priceTier) {
        return false;
      }

      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const haystack = `${item.title || item.name} ${item.description || ''} ${item.bio || ''} ${item.mentor || ''}`.toLowerCase();
        if (!haystack.includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [serviceType, selectedCategories, selectedSkills, ratingThreshold, priceTier, searchTerm]);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto flex w-full max-w-7xl flex-1 gap-8 px-4 py-10 sm:px-6 lg:px-8">
        <aside className="glass-card hidden w-72 shrink-0 rounded-3xl p-6 shadow-xl lg:block">
          <div className="sticky top-24 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Search</p>
              <input
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search services, mentors, or skills"
                className="mt-3 w-full rounded-xl border border-white/30 bg-white/50 px-4 py-2 text-sm text-gray-700 backdrop-blur-sm outline-none focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20"
              />
            </div>

            <details open>
              <summary className="cursor-pointer text-sm font-semibold text-gray-900">Service Type</summary>
              <div className="mt-3 space-y-2 text-sm">
                {['All', 'Courses', '1-on-1 Mentors'].map((option) => (
                  <label key={option} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="serviceType"
                      value={option}
                      checked={serviceType === option}
                      onChange={() => setServiceType(option)}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </details>

            <details open>
              <summary className="cursor-pointer text-sm font-semibold text-gray-900">Topics & Categories</summary>
              <div className="mt-3 space-y-2 text-sm">
                {categories.map((category) => (
                  <label key={category} className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(category)}
                      onChange={() => toggleSelection(category, setSelectedCategories)}
                    />
                    {category}
                  </label>
                ))}
              </div>
            </details>

            <details>
              <summary className="cursor-pointer text-sm font-semibold text-gray-900">Skills</summary>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {skills.map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSelection(skill, setSelectedSkills)}
                    className={`rounded-full px-3 py-1 font-semibold ${
                      selectedSkills.includes(skill)
                        ? 'bg-brand-blue text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-brand-blue/10 hover:text-brand-blue'
                    }`}
                  >
                    {skill}
                  </button>
                ))}
              </div>
            </details>

            <details>
              <summary className="cursor-pointer text-sm font-semibold text-gray-900">Rating</summary>
              <div className="mt-3 space-y-2 text-sm">
                {ratingOptions.map((option) => (
                  <label key={option.value} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="rating"
                      value={option.value}
                      checked={ratingThreshold === option.value}
                      onChange={() => setRatingThreshold(option.value)}
                    />
                    {option.label}
                  </label>
                ))}
                <button
                  type="button"
                  onClick={() => setRatingThreshold(null)}
                  className="text-xs font-semibold text-brand-blue"
                >
                  Clear rating filter
                </button>
              </div>
            </details>

            <details>
              <summary className="cursor-pointer text-sm font-semibold text-gray-900">Price</summary>
              <div className="mt-3 space-y-2 text-sm">
                {priceOptions.map((option) => (
                  <label key={option} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="price"
                      value={option}
                      checked={priceTier === option}
                      onChange={() => setPriceTier(option)}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </details>
          </div>
        </aside>

        <section className="flex-1">
          <header className="rounded-3xl bg-white p-6 shadow-xl">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-blue">Marketplace</p>
            <h1 className="mt-2 text-3xl font-bold text-gray-900">Browse services and mentors</h1>
            <p className="mt-3 text-sm text-gray-600">
              Apply filters to fine-tune your search across self-paced courses and personalized mentorship experiences.
            </p>
          </header>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {loading ? (
              <div className="col-span-full flex justify-center py-12">
                <div className="text-center">
                  <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand-blue border-t-transparent mx-auto"></div>
                  <p className="mt-4 text-gray-600">Loading...</p>
                </div>
              </div>
            ) : filteredListings.length > 0 ? (
              filteredListings.map((item) =>
                item.type === 'course' ? (
                  <CourseCard key={item.id} course={item} />
                ) : (
                  <TeacherCard key={item.id} mentor={item} />
                ),
              )
            ) : (
              <div className="col-span-full rounded-3xl bg-white p-12 text-center shadow-xl">
                <h2 className="text-xl font-semibold text-gray-900">No matches yet</h2>
                <p className="mt-3 text-sm text-gray-600">
                  Try adjusting your filters or search query to discover more mentors and courses.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default BrowsePage;

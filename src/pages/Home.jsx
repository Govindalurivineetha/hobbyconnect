
import { Link } from 'react-router-dom';

const Home = ({ isLoggedIn, currentUser }) => {
  const featuredHobbies = [
    {
      id: 1,
      name: 'Photography',
      image: '/photography workshop.jpg',
      description: 'Capture moments, share techniques, and improve your skills'
    },
    {
      id: 2,
      name: 'Gardening',
      image: '/gardening.jpg',
      description: 'Grow your own plants, share tips, and connect with nature'
    },
    {
      id: 3,
      name: 'Woodworking',
      image: 'wood.jpg',
      description: 'Craft beautiful projects, share designs, and learn new techniques'
    },
    {
      id: 4,
      name: 'Cooking',
      image: '/baking.jpg',
      description: 'Explore recipes, share your creations, and improve your culinary skills'
    }
  ];

  const recentPosts = [
    {
      id: 1,
      title: 'Best DSLR Cameras for Beginners',
      author: 'photolover42',
      hobby: 'Photography',
      commentCount: 15,
      date: 'April 6, 2025'
    },
    {
      id: 2,
      title: 'Spring Planting Guide',
      author: 'gardenmaster',
      hobby: 'Gardening',
      commentCount: 23,
      date: 'April 5, 2025'
    },
    {
      id: 3,
      title: 'Making a Wooden Coffee Table',
      author: 'woodcrafter',
      hobby: 'Woodworking',
      commentCount: 8,
      date: 'April 4, 2025'
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg shadow-lg p-8 mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Welcome to HobbyConnect</h1>
        <p className="text-xl mb-6">Connect with fellow enthusiasts, share your passion, and master new skills!</p>
        
        {!isLoggedIn && (
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-100">
              Join Now
            </button>
            <button className="bg-transparent border-2 border-white text-white px-6 py-2 rounded-lg font-semibold hover:bg-white/10">
              Learn More
            </button>
          </div>
        )}
      </div>
      
      {/* Personalized Content for Logged In Users */}
      {isLoggedIn && (
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4">Welcome back, {currentUser.username}!</h2>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 p-4 rounded">
                <h3 className="font-semibold text-lg">Your Hobbies</h3>
                <ul className="mt-2">
                  {currentUser.hobbies.map((hobby, index) => (
                    <li key={index} className="mb-1">
                      <Link to={`/hobbies/${hobby.toLowerCase()}`} className="text-blue-600 hover:underline">
                        {hobby}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="bg-green-50 p-4 rounded">
                <h3 className="font-semibold text-lg">Upcoming Events</h3>
                <p className="mt-2 text-sm">Photography Workshop - May 15</p>
                <p className="mt-1 text-sm">Gardening Meetup - May 22</p>
                <Link to="/events" className="mt-2 inline-block text-green-600 hover:underline">
                  See all events
                </Link>
              </div>
              
              <div className="bg-purple-50 p-4 rounded">
                <h3 className="font-semibold text-lg">New Messages</h3>
                <p className="mt-2 text-sm">2 new messages in Photography Lovers</p>
                <p className="mt-1 text-sm">5 replies to your forum posts</p>
                <Link to="/messages" className="mt-2 inline-block text-purple-600 hover:underline">
                  View messages
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Featured Hobbies */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-6">Explore Hobbies</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredHobbies.map(hobby => (
            <div key={hobby.id} className="bg-white rounded-lg shadow overflow-hidden">
              <img 
                src={hobby.image} 
                alt={hobby.name} 
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h3 className="font-bold text-lg mb-2">{hobby.name}</h3>
                <p className="text-gray-600 mb-4">{hobby.description}</p>
                <Link 
                  to={`/hobbies/${hobby.name.toLowerCase()}`}
                  className="text-blue-600 font-medium hover:underline"
                >
                  Explore →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Recent Posts */}
      <section className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">Recent Discussions</h2>
          <Link to="/forums" className="text-blue-600 hover:underline">View all →</Link>
        </div>
        
        <div className="bg-white rounded-lg shadow overflow-hidden">
          {recentPosts.map((post, index) => (
            <div 
              key={post.id} 
              className={`p-4 flex flex-col md:flex-row md:items-center justify-between ${
                index !== recentPosts.length - 1 ? 'border-b border-gray-200' : ''
              }`}
            >
              <div>
                <Link to={`/forums/post/${post.id}`} className="font-semibold text-lg hover:text-blue-600">
                  {post.title}
                </Link>
                <div className="mt-1 text-sm text-gray-600">
                  Posted by <span className="font-medium">{post.author}</span> in <Link to={`/hobbies/${post.hobby.toLowerCase()}`} className="text-blue-600 hover:underline">{post.hobby}</Link>
                </div>
              </div>
              
              <div className="mt-2 md:mt-0 text-sm text-gray-500 flex items-center">
                <span>{post.commentCount} comments</span>
                <span className="mx-2">•</span>
                <span>{post.date}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Features */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Why Join HobbyConnect?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-blue-600 text-2xl mb-4">💬</div>
            <h3 className="font-bold text-xl mb-2">Connect & Discuss</h3>
            <p className="text-gray-600">Join forums dedicated to your favorite hobbies and participate in meaningful discussions.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-green-600 text-2xl mb-4">📚</div>
            <h3 className="font-bold text-xl mb-2">Share Knowledge</h3>
            <p className="text-gray-600">Create blogs and tutorials to share your expertise and learn from others.</p>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <div className="text-purple-600 text-2xl mb-4">🎯</div>
            <h3 className="font-bold text-xl mb-2">Find Events</h3>
            <p className="text-gray-600">Discover workshops, meetups, and virtual events related to your interests.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
const Profile = ({ user, isLoggedIn }) => {
    if (!isLoggedIn) {
      return (
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-3xl font-bold mb-4">Profile Access</h1>
          <p className="text-xl mb-6">Please log in to view your profile</p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700">
            Log In
          </button>
        </div>
      );
    }
  
    const userProjects = [
      {
        id: 1,
        title: "Sunset at the Lake",
        type: "Photography",
        image: "/api/placeholder/300/200",
        likes: 42,
        comments: 8,
        date: "April 4, 2025"
      },
      {
        id: 2,
        title: "Wooden Bookshelf",
        type: "Woodworking",
        image: "/api/placeholder/300/200",
        likes: 29,
        comments: 5,
        date: "March 26, 2025"
      },
      {
        id: 3,
        title: "Herb Garden",
        type: "Gardening",
        image: "/api/placeholder/300/200",
        likes: 35,
        comments: 7,
        date: "March 18, 2025"
      }
    ];
  
    const userActivity = [
      {
        id: 1,
        type: "comment",
        content: "Great tips! I'll try these techniques on my next shoot.",
        post: "Low Light Photography Tips",
        date: "April 7, 2025"
      },
      {
        id: 2,
        type: "forum",
        content: "Has anyone tried the new Canon EOS R8?",
        replies: 6,
        date: "April 5, 2025"
      },
      {
        id: 3,
        type: "event",
        content: "RSVP'd to Photography Workshop",
        date: "April 3, 2025"
      }
    ];
  
    return (
      <div className="container mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 h-32 rounded-t-lg"></div>
          <div className="px-8 pb-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-16 mb-4">
              <img
                src="/api/placeholder/128/128"
                alt={user.username}
                className="w-32 h-32 rounded-full border-4 border-white"
              />
              <div className="sm:ml-6 mt-4 sm:mt-0 text-center sm:text-left">
                <h1 className="text-2xl font-bold">{user.username}</h1>
                <p className="text-gray-600">Member since January 2025</p>
              </div>
            </div>
  
            <div className="flex flex-wrap gap-2 mb-6">
              {user.hobbies.map((hobby, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                >
                  {hobby}
                </span>
              ))}
            </div>
  
            <div className="flex justify-between items-center">
              <div className="flex space-x-4">
                <div>
                  <span className="font-bold text-lg">24</span>
                  <span className="text-gray-600 ml-1">Posts</span>
                </div>
                <div>
                  <span className="font-bold text-lg">156</span>
                  <span className="text-gray-600 ml-1">Followers</span>
                </div>
                <div>
                  <span className="font-bold text-lg">95</span>
                  <span className="text-gray-600 ml-1">Following</span>
                </div>
              </div>
  
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Edit Profile
              </button>
            </div>
          </div>
        </div>
  
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow mb-8">
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold">My Projects</h2>
              </div>
  
              <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {userProjects.map(project => (
                    <div key={project.id} className="border rounded-lg overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-40 object-cover"
                      />
                      <div className="p-3">
                        <div className="flex justify-between items-center mb-1">
                          <h3 className="font-semibold">{project.title}</h3>
                          <span className="text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded">
                            {project.type}
                          </span>
                        </div>
  
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <div>
                            <span>{project.likes} likes</span>
                            <span className="mx-1">•</span>
                            <span>{project.comments} comments</span>
                          </div>
                          <span>{project.date}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
  
                <div className="mt-4 text-center">
                  <button className="text-blue-600 hover:underline">
                    View All Projects
                  </button>
                </div>
              </div>
            </div>
  
            <div className="bg-white rounded-lg shadow">
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold">Recent Activity</h2>
              </div>
  
              <div className="divide-y divide-gray-200">
                {userActivity.map(activity => (
                  <div key={activity.id} className="p-4">
                    <div className="flex items-start">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                          activity.type === "comment"
                            ? "bg-blue-100 text-blue-600"
                            : activity.type === "forum"
                            ? "bg-green-100 text-green-600"
                            : "bg-purple-100 text-purple-600"
                        }`}
                      >
                        {activity.type === "comment"
                          ? "💬"
                          : activity.type === "forum"
                          ? "📢"
                          : "📅"}
                      </div>
  
                      <div>
                        <div className="font-medium">{activity.content}</div>
                        {activity.post && (
                          <div className="text-sm text-gray-600">
                            on {activity.post}
                          </div>
                        )}
                        {activity.replies && (
                          <div className="text-sm text-gray-600">
                            {activity.replies} replies
                          </div>
                        )}
                        <div className="text-xs text-gray-500 mt-1">
                          {activity.date}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
  
          {/* Right Column */}
          <div>
            <div className="bg-white rounded-lg shadow mb-6">
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold">My Groups</h2>
              </div>
  
              <div className="p-4">
                <div className="space-y-4">
                  <div className="flex items-center">
                    <img
                      src="/api/placeholder/48/48"
                      alt="Photography Lovers"
                      className="w-12 h-12 rounded-lg mr-3"
                    />
                    <div>
                      <h3 className="font-medium">Photography Lovers</h3>
                      <p className="text-sm text-gray-600">243 members</p>
                    </div>
                  </div>
  
                  <div className="flex items-center">
                    <img
                      src="/api/placeholder/48/48"
                      alt="DIY Woodcrafts"
                      className="w-12 h-12 rounded-lg mr-3"
                    />
                    <div>
                      <h3 className="font-medium">DIY Woodcrafts</h3>
                      <p className="text-sm text-gray-600">158 members</p>
                    </div>
                  </div>
  
                  <div className="flex items-center">
                    <img
                      src="/api/placeholder/48/48"
                      alt="Urban Gardeners"
                      className="w-12 h-12 rounded-lg mr-3"
                    />
                    <div>
                      <h3 className="font-medium">Urban Gardeners</h3>
                      <p className="text-sm text-gray-600">192 members</p>
                    </div>
                  </div>
                </div>
  
                <div className="mt-4 text-center">
                  <button className="text-blue-600 hover:underline">
                    View All Groups
                  </button>
                </div>
              </div>
            </div>
  
            <div className="bg-white rounded-lg shadow mb-6">
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold">Upcoming Events</h2>
              </div>
  
              <div className="p-4">
                <div className="space-y-4">
                  <div className="border rounded-lg p-3">
                    <h3 className="font-medium">Photography Workshop</h3>
                    <p className="text-sm text-gray-600 mb-2">
                      May 15, 2025 • 2:00 PM
                    </p>
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-0.5 rounded">
                      Going
                    </span>
                  </div>
  
                  <div className="border rounded-lg p-3">
                    <h3 className="font-medium">Gardening Meetup</h3>
                    <p className="text-sm text-gray-600 mb-2">
                      May 22, 2025 • 10:00 AM
                    </p>
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">
                      Interested
                    </span>
                  </div>
                </div>
  
                <div className="mt-4 text-center">
                  <button className="text-blue-600 hover:underline">
                    View All Events
                  </button>
                </div>
              </div>
            </div>
  
            <div className="bg-white rounded-lg shadow">
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-xl font-semibold">Suggestions For You</h2>
              </div>
  
              <div className="p-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img
                        src="/api/placeholder/40/40"
                        alt="Watercolor Artists"
                        className="w-10 h-10 rounded-full mr-3"
                      />
                      <div>
                        <h3 className="font-medium">Watercolor Artists</h3>
                        <p className="text-xs text-gray-600">178 members</p>
                      </div>
                    </div>
                    <button className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full hover:bg-blue-700">
                      Join
                    </button>
                  </div>
  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img
                        src="/api/placeholder/40/40"
                        alt="Electronics DIY"
                        className="w-10 h-10 rounded-full mr-3"
                      />
                      <div>
                        <h3 className="font-medium">Electronics DIY</h3>
                        <p className="text-xs text-gray-600">216 members</p>
                      </div>
                    </div>
                    <button className="text-xs bg-blue-600 text-white px-3 py-1 rounded-full hover:bg-blue-700">
                      Join
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default Profile;
  
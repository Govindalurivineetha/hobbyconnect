
const Forums = ({ isLoggedIn }) => {
    const categories = [
      {
        id: 1,
        name: 'Photography',
        topics: 245,
        posts: 1872,
        description: 'Discuss techniques, equipment, and share your best shots'
      },
      {
        id: 2,
        name: 'Gardening',
        topics: 187,
        posts: 1453,
        description: 'Talk about plants, gardening methods, and seasonal tips'
      },
      {
        id: 3,
        name: 'Woodworking',
        topics: 132,
        posts: 984,
        description: 'Share projects, discuss tools, and exchange woodworking knowledge'
      },
      {
        id: 4,
        name: 'Cooking',
        topics: 213,
        posts: 1756,
        description: 'Exchange recipes, cooking techniques, and culinary experiences'
      },
      {
        id: 5,
        name: 'Knitting',
        topics: 98,
        posts: 756,
        description: 'Share patterns, techniques, and your latest creations'
      },
      {
        id: 6,
        name: 'Model Building',
        topics: 76,
        posts: 529,
        description: 'Discuss kits, techniques, and showcase your models'
      }
    ];
  
    const popularThreads = [
      {
        id: 1,
        title: 'Best DSLR Cameras for Beginners',
        author: 'photolover42',
        replies: 24,
        views: 342,
        lastActive: '2 hours ago'
      },
      {
        id: 2,
        title: 'Spring Planting Guide 2025',
        author: 'gardenmaster',
        replies: 18,
        views: 257,
        lastActive: '6 hours ago'
      },
      {
        id: 3,
        title: 'Dovetail Joints - Tips and Tricks',
        author: 'woodcrafter',
        replies: 15,
        views: 198,
        lastActive: '1 day ago'
      }
    ];
  
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold">Forums</h1>
          {isLoggedIn && (
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Create New Topic
            </button>
          )}
        </div>
        
        {/* Forum Categories */}
        <div className="bg-white rounded-lg shadow mb-8">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Categories</h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {categories.map(category => (
              <div key={category.id} className="p-4 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg text-blue-600">
                      <a href={`/forums/category/${category.id}`}>{category.name}</a>
                    </h3>
                    <p className="text-gray-600 mt-1">{category.description}</p>
                  </div>
                  <div className="text-right text-sm text-gray-500">
                    <div>{category.topics} topics</div>
                    <div>{category.posts} posts</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Popular Threads */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-xl font-semibold">Popular Threads</h2>
          </div>
          
          <div className="divide-y divide-gray-200">
            {popularThreads.map(thread => (
              <div key={thread.id} className="p-4 hover:bg-gray-50">
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div>
                    <h3 className="font-semibold">
                      <a href={`/forums/thread/${thread.id}`} className="hover:text-blue-600">
                        {thread.title}
                      </a>
                    </h3>
                    <div className="text-sm text-gray-600 mt-1">
                      Started by <span className="font-medium">{thread.author}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4 mt-2 md:mt-0 text-sm text-gray-500">
                    <div>{thread.replies} replies</div>
                    <div>{thread.views} views</div>
                    <div>Active {thread.lastActive}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  export default Forums;
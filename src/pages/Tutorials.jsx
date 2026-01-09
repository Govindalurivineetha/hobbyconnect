const Tutorials = () => {
    const categories = [
      "Photography", "Gardening", "Woodworking", "Cooking", 
      "Knitting", "Model Building", "Painting", "Electronics"
    ];
    
    const featuredTutorials = [
      {
        id: 1,
        title: "DSLR Photography Basics",
        author: "photolover42",
        category: "Photography",
        level: "Beginner",
        duration: "45 min",
        rating: 4.8,
        views: 2453,
        thumbnail: "/api/placeholder/600/338"
      },
      {
        id: 2,
        title: "Build a Wooden Coffee Table",
        author: "woodcrafter",
        category: "Woodworking",
        level: "Intermediate",
        duration: "2 hours",
        rating: 4.9,
        views: 1872,
        thumbnail: "/api/placeholder/600/338"
      },
      {
        id: 3,
        title: "Growing Herbs Indoors",
        author: "gardenmaster",
        category: "Gardening",
        level: "Beginner",
        duration: "30 min",
        rating: 4.7,
        views: 1653,
        thumbnail: "/api/placeholder/600/338"
      }
    ];
    
    const recentTutorials = [
      {
        id: 4,
        title: "Portrait Photography Lighting",
        author: "photolover42",
        category: "Photography",
        level: "Intermediate",
        thumbnail: "/api/placeholder/300/169"
      },
      {
        id: 5,
        title: "Sourdough Bread Making",
        author: "breadmaker",
        category: "Cooking",
        level: "Intermediate",
        thumbnail: "/api/placeholder/300/169"
      },
      {
        id: 6,
        title: "Knitting a Basic Scarf",
        author: "yarncrafts",
        category: "Knitting",
        level: "Beginner",
        thumbnail: "/api/placeholder/300/169"
      },
      {
        id: 7,
        title: "Starting an Urban Garden",
        author: "gardenmaster",
        category: "Gardening",
        level: "Beginner",
        thumbnail: "/api/placeholder/300/169"
      },
      {
        id: 8,
        title: "Basic Electronics Circuit",
        author: "techguru",
        category: "Electronics",
        level: "Beginner",
        thumbnail: "/api/placeholder/300/169"
      },
      {
        id: 9,
        title: "Watercolor Painting Basics",
        author: "artlover",
        category: "Painting",
        level: "Beginner",
        thumbnail: "/api/placeholder/300/169"
      }
    ];
  
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Video Tutorials</h1>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Create Tutorial
          </button>
        </div>
        
        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm">
            All Categories
          </button>
          
          {categories.map((category, index) => (
            <button 
              key={index} 
              className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-full text-sm"
            >
              {category}
            </button>
          ))}
        </div>
        
        {/* Featured Tutorials */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured Tutorials</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTutorials.map(tutorial => (
              <div key={tutorial.id} className="bg-white rounded-lg shadow overflow-hidden">
                <div className="relative">
                  <img 
                    src={tutorial.thumbnail} 
                    alt={tutorial.title} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                      <div className="w-0 h-0 border-t-8 border-b-8 border-l-12 border-transparent border-l-blue-600 ml-1"></div>
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                    {tutorial.duration}
                  </div>
                </div>
                
                <div className="p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">{tutorial.level}</span>
                    <div className="flex items-center text-xs">
                      <span className="text-yellow-500">★</span>
                      <span className="ml-1">{tutorial.rating}</span>
                      <span className="mx-1">•</span>
                      <span>{tutorial.views} views</span>
                    </div>
                  </div>
                  
                  <h3 className="font-bold mb-2">
                    <a href={`/tutorials/${tutorial.id}`} className="hover:text-blue-600">{tutorial.title}</a>
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img 
                        src="/api/placeholder/24/24" 
                        alt={tutorial.author} 
                        className="w-6 h-6 rounded-full mr-2"
                      />
                      <span className="text-xs font-medium">{tutorial.author}</span>
                    </div>
                    
                    <span className="text-xs text-gray-500">{tutorial.category}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Recent Tutorials */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Recent Tutorials</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {recentTutorials.map(tutorial => (
              <div key={tutorial.id} className="bg-white rounded-lg shadow overflow-hidden">
                <div className="relative">
                  <img 
                    src={tutorial.thumbnail} 
                    alt={tutorial.title} 
                    className="w-full h-32 object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 flex items-center justify-center">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                      <div className="w-0 h-0 border-t-6 border-b-6 border-l-8 border-transparent border-l-blue-600 ml-1"></div>
                    </div>
                  </div>
                </div>
                
                <div className="p-3">
                  <div className="flex justify-between items-center mb-1">
                    <span className="bg-blue-100 text-blue-800 text-xs px-1.5 py-0.5 rounded">{tutorial.level}</span>
                    <span className="text-xs text-gray-500">{tutorial.category}</span>
                  </div>
                  
                  <h3 className="font-medium text-sm line-clamp-2 mb-1">
                    <a href={`/tutorials/${tutorial.id}`} className="hover:text-blue-600">{tutorial.title}</a>
                  </h3>
                  
                  <div className="flex items-center text-xs text-gray-500">
                    <span>{tutorial.author}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  export default Tutorials;
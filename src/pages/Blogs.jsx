const Blogs = () => {
    const featuredBlogs = [
      {
        id: 1,
        title: "The Art of Landscape Photography",
        excerpt: "Learn how to capture stunning landscapes with these proven techniques...",
        author: "photolover42",
        category: "Photography",
        date: "April 5, 2025",
        image: "/api/placeholder/800/400",
        readTime: "8 min read"
      },
      {
        id: 2,
        title: "Growing Vegetables in Small Spaces",
        excerpt: "Even with limited space, you can grow a productive vegetable garden...",
        author: "gardenmaster",
        category: "Gardening",
        date: "April 3, 2025",
        image: "/api/placeholder/800/400",
        readTime: "5 min read"
      }
    ];
  
    const recentBlogs = [
      {
        id: 3,
        title: "Essential Woodworking Tools for Beginners",
        excerpt: "Starting your woodworking journey? Here's what you need...",
        author: "woodcrafter",
        category: "Woodworking",
        date: "April 2, 2025",
        image: "/api/placeholder/400/200",
        readTime: "6 min read"
      },
      {
        id: 4,
        title: "Perfecting Sourdough Bread",
        excerpt: "Master the art of baking delicious sourdough with these tips...",
        author: "breadmaker",
        category: "Cooking",
        date: "April 1, 2025",
        image: "/api/placeholder/400/200",
        readTime: "7 min read"
      },
      {
        id: 5,
        title: "Knitting Patterns for Beginners",
        excerpt: "Start your knitting journey with these simple patterns...",
        author: "yarncrafts",
        category: "Knitting",
        date: "March 30, 2025",
        image: "/api/placeholder/400/200",
        readTime: "4 min read"
      },
      {
        id: 6,
        title: "Tips for Building Scale Models",
        excerpt: "Improve your model building skills with these expert tips...",
        author: "modelmaster",
        category: "Model Building",
        date: "March 29, 2025",
        image: "/api/placeholder/400/200",
        readTime: "5 min read"
      }
    ];
  
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Hobby Blogs</h1>
          <div className="flex space-x-2">
            <select className="border rounded px-3 py-2">
              <option>All Categories</option>
              <option>Photography</option>
              <option>Gardening</option>
              <option>Woodworking</option>
              <option>Cooking</option>
              <option>Knitting</option>
            </select>
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Write a Blog
            </button>
          </div>
        </div>
  
        {/* Featured Blogs */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Featured</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredBlogs.map(blog => (
              <div key={blog.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{blog.category}</span>
                    <span className="mx-2">•</span>
                    <span>{blog.date}</span>
                    <span className="mx-2">•</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-2">
                    <a href={`/blogs/${blog.id}`} className="hover:text-blue-600">{blog.title}</a>
                  </h3>
                  <p className="text-gray-600 mb-4">{blog.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img 
                        src="/api/placeholder/32/32" 
                        alt={blog.author} 
                        className="w-8 h-8 rounded-full mr-2"
                      />
                      <span className="text-sm font-medium">{blog.author}</span>
                    </div>
                    <a href={`/blogs/${blog.id}`} className="text-blue-600 hover:underline">
                      Read more →
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
  
        {/* Recent Blogs */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Recent Posts</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recentBlogs.map(blog => (
              <div key={blog.id} className="bg-white rounded-lg shadow overflow-hidden">
                <img 
                  src={blog.image} 
                  alt={blog.title} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <div className="flex items-center text-xs text-gray-600 mb-2">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{blog.category}</span>
                    <span className="mx-2">•</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h3 className="font-bold mb-2">
                    <a href={`/blogs/${blog.id}`} className="hover:text-blue-600">{blog.title}</a>
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{blog.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <img 
                        src="/api/placeholder/24/24" 
                        alt={blog.author} 
                        className="w-6 h-6 rounded-full mr-2"
                      />
                      <span className="text-xs font-medium">{blog.author}</span>
                    </div>
                    <span className="text-xs text-gray-500">{blog.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };
  
  export default Blogs;
  
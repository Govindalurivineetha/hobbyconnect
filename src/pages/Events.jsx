import { useState } from 'react';

const Events = () => {
  const [view, setView] = useState('grid'); 
  
  const upcomingEvents = [
    {
      id: 1,
      title: "Photography Workshop",
      description: "Learn the basics of DSLR photography in this hands-on workshop",
      date: "May 15, 2025",
      time: "2:00 PM - 5:00 PM",
      location: "Central Community Center",
      type: "In-person",
      organizer: "Photography Lovers",
      category: "Photography",
      attendees: 24,
      image: "/photography workshop.jpg"
    },
    {
      id: 2,
      title: "Gardening Meetup",
      description: "Spring planting tips and seed exchange",
      date: "May 22, 2025",
      time: "10:00 AM - 12:00 PM",
      location: "City Botanical Gardens",
      type: "In-person",
      organizer: "Urban Gardeners",
      category: "Gardening",
      attendees: 18,
      image: "/gardening.jpg"
    },
    {
      id: 3,
      title: "Woodworking Online Demo",
      description: "Live demonstration of joinery techniques",
      date: "May 25, 2025",
      time: "7:00 PM - 8:30 PM",
      location: "Zoom",
      type: "Virtual",
      organizer: "DIY Woodcrafts",
      category: "Woodworking",
      attendees: 42,
      image: "/wood.jpg"
    },
    {
      id: 4,
      title: "Baking Class: Artisan Breads",
      description: "Learn to bake different types of artisan breads",
      date: "June 5, 2025",
      time: "6:00 PM - 8:00 PM",
      location: "Downtown Culinary School",
      type: "In-person",
      organizer: "Bread Enthusiasts",
      category: "Cooking",
      attendees: 15,
      image: "/baking.jpg"
    }
  ];
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Events & Meetups</h1>
        <div className="flex items-center space-x-2">
          <div className="flex border rounded overflow-hidden">
            <button 
              className={`px-3 py-1 ${view === 'grid' ? 'bg-blue-600 text-white' : 'bg-white'}`}
              onClick={() => setView('grid')}
            >
              Grid
            </button>
            <button 
              className={`px-3 py-1 ${view === 'calendar' ? 'bg-blue-600 text-white' : 'bg-white'}`}
              onClick={() => setView('calendar')}
            >
              Calendar
            </button>
          </div>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Create Event
          </button>
        </div>
      </div>
      
      {/* Filters */}
      <div className="bg-white p-4 rounded-lg shadow mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
            <select className="w-full border rounded px-3 py-2">
              <option>All Categories</option>
              <option>Photography</option>
              <option>Gardening</option>
              <option>Woodworking</option>
              <option>Cooking</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <select className="w-full border rounded px-3 py-2">
              <option>All Locations</option>
              <option>In-person</option>
              <option>Virtual</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Date Range</label>
            <select className="w-full border rounded px-3 py-2">
              <option>Upcoming</option>
              <option>This Week</option>
              <option>This Month</option>
              <option>Next Month</option>
            </select>
          </div>
          
          <div className="flex items-end">
            <button className="w-full bg-blue-100 text-blue-700 px-4 py-2 rounded hover:bg-blue-200">
              Apply Filters
            </button>
          </div>
        </div>
      </div>
      
      {/* Events Grid View */}
      {view === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {upcomingEvents.map(event => (
            <div key={event.id} className="bg-white rounded-lg shadow overflow-hidden">
              <img 
                src={event.image} 
                alt={event.title} 
                className="w-full h-40 object-cover"
              />
              
              <div className="p-4">
                <div className="flex items-center text-xs text-gray-600 mb-2">
                  <span className={`px-2 py-1 rounded ${
                    event.type === 'In-person' ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'
                  }`}>
                    {event.type}
                  </span>
                  <span className="mx-2">•</span>
                  <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{event.category}</span>
                </div>
                
                <h3 className="font-bold mb-2">
                  <a href={`/events/${event.id}`} className="hover:text-blue-600">{event.title}</a>
                </h3>
                
                <p className="text-gray-600 text-sm mb-3">{event.description}</p>
                
                <div className="mb-3">
                  <div className="flex items-center text-sm mb-1">
                    <span className="font-medium">Date:</span>
                    <span className="ml-2 text-gray-600">{event.date}</span>
                  </div>
                  <div className="flex items-center text-sm mb-1">
                    <span className="font-medium">Time:</span>
                    <span className="ml-2 text-gray-600">{event.time}</span>
                  </div>
                  <div className="flex items-center text-sm">
                    <span className="font-medium">Location:</span>
                    <span className="ml-2 text-gray-600">{event.location}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{event.attendees} attendees</span>
                  <button className="bg-blue-600 text-white text-sm px-3 py-1 rounded hover:bg-blue-700">
                    RSVP
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      
      {/* Events Calendar View */}
      {view === 'calendar' && (
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-center mb-4">
            <h2 className="text-xl font-bold">May 2025</h2>
          </div>
          
          <div className="grid grid-cols-7 gap-1 mb-2 text-center font-medium">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>
          
          <div className="grid grid-cols-7 gap-1 text-sm">
            {/* Week 1 */}
            <div className="bg-gray-100 h-24 p-1"></div>
            <div className="bg-gray-100 h-24 p-1"></div>
            <div className="bg-gray-100 h-24 p-1"></div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">1</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">2</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">3</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">4</div>
            </div>
            
            {/* Week 2 */}
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">5</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">6</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">7</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">8</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">9</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">10</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">11</div>
            </div>
            
            {/* Week 3 */}
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">12</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">13</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">14</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">15</div>
              <div className="bg-blue-100 text-blue-800 p-1 rounded text-xs mt-1 truncate">
                Photography Workshop
              </div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">16</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">17</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">18</div>
            </div>
            
            {/* Week 4 */}
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">19</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">20</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">21</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">22</div>
              <div className="bg-green-100 text-green-800 p-1 rounded text-xs mt-1 truncate">
                Gardening Meetup
              </div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">23</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">24</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">25</div>
              <div className="bg-purple-100 text-purple-800 p-1 rounded text-xs mt-1 truncate">
                Woodworking Demo
              </div>
            </div>
            
            {/* Week 5 */}
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">26</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">27</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">28</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">29</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">30</div>
            </div>
            <div className="bg-gray-100 h-24 p-1">
              <div className="text-gray-500">31</div>
            </div>
            <div className="bg-gray-100 h-24 p-1"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
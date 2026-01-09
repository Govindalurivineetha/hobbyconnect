import { Link } from 'react-router-dom';

const Sidebar = ({ isLoggedIn }) => {
  const popularHobbies = [
    'Photography',
    'Gardening',
    'Woodworking',
    'Cooking',
    'Knitting',
    'Model Building',
    'Painting',
    'Electronics'
  ];

  return (
    <div className="bg-gray-100 w-64 p-4 hidden md:block">
      <div className="mb-6">
        <h3 className="font-bold text-lg mb-2">Popular Hobbies</h3>
        <ul className="space-y-2">
          {popularHobbies.map((hobby, index) => (
            <li key={index}>
              <Link to={`/hobbies/${hobby.toLowerCase()}`} className="text-blue-600 hover:underline">
                {hobby}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      
      {isLoggedIn && (
        <div className="mb-6">
          <h3 className="font-bold text-lg mb-2">My Groups</h3>
          <ul className="space-y-2">
            <li><Link to="/groups/photography-lovers" className="text-blue-600 hover:underline">Photography Lovers</Link></li>
            <li><Link to="/groups/diy-woodcrafts" className="text-blue-600 hover:underline">DIY Woodcrafts</Link></li>
            <li><Link to="/groups/urban-gardeners" className="text-blue-600 hover:underline">Urban Gardeners</Link></li>
          </ul>
        </div>
      )}
      
      <div>
        <h3 className="font-bold text-lg mb-2">Upcoming Events</h3>
        <div className="space-y-3">
          <div className="bg-white p-2 rounded shadow-sm">
            <p className="font-semibold">Photography Workshop</p>
            <p className="text-sm text-gray-600">May 15, 2025</p>
          </div>
          <div className="bg-white p-2 rounded shadow-sm">
            <p className="font-semibold">Gardening Meetup</p>
            <p className="text-sm text-gray-600">May 22, 2025</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
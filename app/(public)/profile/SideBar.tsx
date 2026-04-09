import {
  FaUser,
  FaCalendarAlt,
  FaLink,
  FaCreditCard,
  FaLock,
  FaHistory,
  FaTrash,
} from 'react-icons/fa';

const menuItems = [
  { id: 1, label: 'My Profile', icon: <FaUser /> },
  { id: 2, label: 'My Booking', icon: <FaCalendarAlt /> },
  { id: 3, label: 'Payment Links', icon: <FaLink /> },
  { id: 4, label: 'Saved Cards & MFS', icon: <FaCreditCard /> },
  { id: 6, label: 'Change Password', icon: <FaLock /> },
  { id: 7, label: 'Login History', icon: <FaHistory /> },
  { id: 8, label: 'Account Delete', icon: <FaTrash /> },
];

interface SideBarProps {
  setSideBar: (value: string) => void;
  activeSidebar: string;
}

export default function SideBar({ setSideBar, activeSidebar }: SideBarProps) {
  const handleClick = (label: string) => {
    setSideBar(label);
  };

  return (
    <main className='md:p-3 lg:p-5 bg-white md:drop-shadow-xl rounded-lg'>
      <div className='space-y-1 text-black'>
        {menuItems.map((item) => (
          <div
            key={item.id}
            onClick={() => handleClick(item.label)}
            className={`flex items-center space-x-2 cursor-pointer p-2 transition-colors duration-300 rounded-lg ${
              activeSidebar === item.label
                ? 'bg-prime text-white'
                : 'hover:text-prime'
            }`}
          >
            {item.icon}
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </main>
  );
}

import { useState, useEffect } from 'react';
import Icon from '../assets/blue-official.png';
import { FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
    const [hoveredIndex, setHoveredIndex] = useState(null); 
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [navbarTop, setNavbarTop] = useState(70);

    const menuItems = [
        'HOME',
        'ABOUT',
        "INTERNSHIP'S",
        'CAREERS',
        'COURSES',
        'TECH BLOGS'
    ];

    const dropdownItems = [
        'Digital Marketing',
        'App Development',
        'Web Development',
        '2D/3D Architecture',
        'Graphic Designing',
        'Frontend Development'
    ];

    const dropdownItems2 = ['SEMINARS'];

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    // scroll  responsive navbar top = "0 ........"
    useEffect(() => {
        const handleScroll = () => {
            if (window.innerWidth >= 1280) { // for xl screens
                if (window.scrollY > 50) {
                    setNavbarTop(0);
                } else {
                    setNavbarTop(70);
                }
            } else {
                setNavbarTop(0); // for smaller screens 
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll(); 

        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, []);

    return (
        <div className="h-[max-content] w-[100%] flex justify-center">
            <nav
                className="navbar01 xl:h-[80px] xl:w-[90%] lg:w-[90%] md:w-[100%] sm:w-[100%] w-[100%] lg:h-[80px] md:h-[80px] sm:h-[80px] h-[80px] xl:bg-[#D6E1EE] lg:bg-white md:bg-white sm:bg-white bg-white xl:rounded-xl xl:flex  md:flex sm:flex flex shadow-xl justify-around items-center z-50 transition-all duration-300"
                style={{ position: 'fixed', top: `${navbarTop}px` }}
            >
                <button className="xl:h-[40px] lg:h-[40px] md:h-[40px] sm:h-[40px] h-[30px] text-sm text-white xl:w-[128px] lg:w-[128px] md:w-[128px] sm:w-[128px] w-[110px] xl:hidden lg:hidden rounded-xl bg-[#3275DB]">
                    IPORTAL LOGIN
                </button>

                {/* Logo */}
                <img src={Icon} alt="Logo" className="xl:h-[52px] lg:h-[53px] md:h-[80px] sm:h-[80px] h-[70%]" />

                {/* Menu Items */}
                <ul className="justify-around xl:flex lg:flex md:hidden sm:hidden hidden w-[58%]  font-semibold font-sans relative">
                    {menuItems.map((item, index) => (
                        <li
                            key={index}
                            onMouseEnter={() => setHoveredIndex(index)} 
                            onMouseLeave={() => setHoveredIndex(null)} 
                            className={`transition-all duration-300 cursor-pointer relative ${
                                hoveredIndex === index && [1, 4, 5].includes(index)
                                    ? 'text-blue-500'
                                    : hoveredIndex === index
                                    ? 'text-black'
                                    : hoveredIndex !== null
                                    ? 'text-gray-500'
                                    : 'text-black'
                            }`}
                        >
                            {item}

                            {/* Dropdown for "INTERNSHIP'S" */}
                            {index === 2 && hoveredIndex === 2 && (
                                <ul
                                    onMouseEnter={() => setHoveredIndex(2)} 
                                    onMouseLeave={() => setHoveredIndex(null)} 
                                    className="absolute top-[160%] left-0 bg-white shadow-xl rounded-lg py-2 w-[200px]"
                                >
                                    {dropdownItems.map((dropdownItem, dropdownIndex) => (
                                        <li
                                            key={dropdownIndex}
                                            className="px-4 py-2 text-gray-700 hover:bg-gray-100 hover:text-black transition-all cursor-pointer"
                                        >
                                            {dropdownItem}
                                        </li>
                                    ))}
                                </ul>
                            )}

                            {/* Dropdown for "CAREERS" */}
                            {index === 3 && hoveredIndex === 3 && (
                                <ul
                                    onMouseEnter={() => setHoveredIndex(3)} 
                                    onMouseLeave={() => setHoveredIndex(null)}
                                    className="absolute top-[160%] left-0 bg-white shadow-xl rounded-lg py-2 w-[200px]"
                                >
                                    {dropdownItems2.map((dropdownItem2, dropdownIndex2) => (
                                        <li
                                            key={dropdownIndex2}
                                            className="px-4 py-2 text-gray-700 hover:bg-gray-300 hover:text-black transition-all cursor-pointer"
                                        >
                                            {dropdownItem2}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="flex justify-center xl:w-[160px] items-center overflow-hidden ">
                    {/* Button */}
                    <button className="h-[40px] text-sm text-white w-[200px] xl:flex lg:hidden md:hidden sm:hidden hidden justify-center items-center rounded-xl bg-[#3275DB]">
                        IPORTAL LOGIN
                    </button>

                    {/* Bar Icon */}
                    <FaBars className="xl:hidden lg:hidden text-2xl cursor-pointer ml-3" onClick={toggleMenu} />
                </div>

                <div
                    className={`fixed top-0 left-0 h-full w-full bg-white z-50 flex flex-col items-center justify-center transform transition-transform duration-300 ${
                        isMenuOpen ? 'translate-y-0' : '-translate-y-full'
                    }`}
                >
                    <FaTimes
                        className="absolute top-5 right-5 text-3xl cursor-pointer"
                        onClick={toggleMenu}
                    />
                    <ul className="text-center space-y-6 font-semibold text-lg">
                        {menuItems.map((item, index) => (
                            <li key={index} className="cursor-pointer hover:text-blue-500">
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>
        </div>
    );
}

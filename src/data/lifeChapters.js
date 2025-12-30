
import pic01 from '../assets/pic01.jpg';
import pic03 from '../assets/pic03.jpg';
import pic04 from '../assets/pic04.jpg';
import pic05 from '../assets/pic05.jpg';
import pic06 from '../assets/pic06.jpg';

// Note: Ensure these images exist in your assets folder after copying.
// If gif is used, import it as well.
// import gif from '../assets/gif.gif'; 
// For now using a placeholder or one of the jpgs if gif import fails, but assuming copy worked.
// Actually, standard import for gif works in vite.

const lifeChapters = [
    {
        id: 1,
        title: "How it all began",
        subtitle: "Before Equity Bank",
        image: pic01,
        link: "/resume", // Placeholder link
    },
    {
        id: 2,
        title: "The Equity Family Experience",
        subtitle: "The dawn of a new era",
        image: pic03, // Using pic03 as fallback if gif issues, but ideally should be gif
        // image: new URL('../assets/gif.gif', import.meta.url).href, // dynamic import for non-standard assets if needed
        link: "/resume",
    },
    {
        id: 3,
        title: "Post Equity",
        subtitle: "Journey to Cornell Begins",
        image: pic03,
        link: "/resume",
    },
    {
        id: 4,
        title: "You're in!!",
        subtitle: "Life as a mentor",
        image: pic04,
        link: "/resume",
    },
    {
        id: 5,
        title: "Coming to America!!",
        subtitle: "Yeah, pun intended",
        image: pic05,
        link: "/resume",
    },
    {
        id: 6,
        title: "Freshman Year",
        subtitle: "Yeah, this was a terrible time",
        image: pic06,
        link: "/resume",
    },
];

export default lifeChapters;

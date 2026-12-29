import { useEffect, useState } from 'react';

// The id of the section across the middle of the screen
const useActiveSection = (sections) => {
    const [active, setActive] = useState(sections[0]?.id);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            const middle = entries.find((entry) => entry.isIntersecting);
            if (middle) setActive(middle.target.id);
        }, { rootMargin: '-50% 0px -50% 0px' });
        sections.forEach(({ id }) => {
            const element = document.getElementById(id);
            if (element) observer.observe(element);
        });
        return () => observer.disconnect();
    }, [sections]);

    return active;
};

export default useActiveSection;

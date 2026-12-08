import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import './SectionNav.css';

/* Real page sections, in document order. Philosophy is nested inside
   the background section, so both can intersect the tracking band at
   once; the later entry wins. */
const SECTIONS = [
  { id: 'intro', number: '00', label: 'Intro' },
  { id: 'about', number: '01', label: 'Background' },
  { id: 'philosophy', number: '02', label: 'Philosophy' },
  { id: 'education', number: '03', label: 'Experience' },
  { id: 'projects', number: '04', label: 'Products' },
  { id: 'stack', number: '05', label: 'Toolkit' },
  { id: 'contact', number: '06', label: 'Contact' },
];

/* Below this width the rail becomes a bottom bar of numbers only. */
const MOBILE_QUERY = '(max-width: 700px)';

export default function SectionNav() {
  const [activeId, setActiveId] = useState(SECTIONS[0].id);
  const [touchOpen, setTouchOpen] = useState(false);
  const [marker, setMarker] = useState({ x: 0, y: 0, w: 0, h: 0 });
  const listRef = useRef(null);
  const linkRefs = useRef({});

  useEffect(() => {
    const elements = SECTIONS.map((section) => document.getElementById(section.id)).filter(
      Boolean
    );
    if (!elements.length) return undefined;

    const visible = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        });

        const next = [...SECTIONS].reverse().find((section) => visible.has(section.id));
        if (next) setActiveId(next.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const measure = () => {
    const link = linkRefs.current[activeId];
    if (!link) return;
    /* offset* works for both the vertical rail and the horizontal
       bottom bar, so one measurement serves both orientations. */
    setMarker({
      x: link.offsetLeft,
      y: link.offsetTop,
      w: link.offsetWidth,
      h: link.offsetHeight,
    });
  };

  useLayoutEffect(measure, [activeId]);

  /* Row geometry changes when the panel expands or the viewport
     resizes, so keep the highlight aligned. */
  useEffect(() => {
    const list = listRef.current;
    if (!list) return undefined;

    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeId]);

  /* Touch devices wider than the mobile breakpoint expand on first tap.
     The mobile bottom bar never expands — a tap navigates straight
     through to the section. */
  const handleClick = (event) => {
    if (window.matchMedia(MOBILE_QUERY).matches) return;
    if (!window.matchMedia('(hover: none)').matches) return;

    const link = event.target.closest('a');

    if (!touchOpen) {
      event.preventDefault();
      setTouchOpen(true);
      return;
    }

    setTouchOpen(false);
    if (link) {
      window.setTimeout(() => {
        if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
      }, 0);
    }
  };

  return (
    <nav
      className="section-nav"
      aria-label="Section navigation"
      data-open={touchOpen ? 'true' : undefined}
      onClick={handleClick}
    >
      <div className="section-nav__rail">
        <span
          className="section-nav__highlight"
          aria-hidden="true"
          style={{
            '--marker-x': `${marker.x}px`,
            '--marker-y': `${marker.y}px`,
            '--marker-w': `${marker.w}px`,
            '--marker-h': `${marker.h}px`,
          }}
        />

        <ul className="section-nav__list" ref={listRef}>
          {SECTIONS.map((section) => (
            <li key={section.id} className="section-nav__item">
              <a
                ref={(element) => {
                  linkRefs.current[section.id] = element;
                }}
                className="section-nav__link"
                href={`#${section.id}`}
                aria-current={activeId === section.id ? 'location' : undefined}
                aria-label={`${section.number} — ${section.label}`}
              >
                <span className="section-nav__number">{section.number}</span>
                <span className="section-nav__divider" aria-hidden="true" />
                <span className="section-nav__label">{section.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

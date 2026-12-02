// Adapted from the BubbleMenu usage example for the CDN build.
// Compiled by build.js; `BubbleMenu` is defined by BubbleMenu.jsx,
// which is loaded first in INDEX.HTML.
const menuItems = [
  {
    label: 'Home',
    href: '#home',
    ariaLabel: 'Home',
    rotation: -8,
    hoverStyles: { bgColor: '#C18A50', textColor: '#ffffff' }
  },
  {
    label: 'Story',
    href: '#story',
    ariaLabel: 'Our story',
    rotation: 8,
    hoverStyles: { bgColor: '#211a14', textColor: '#ffffff' }
  },
  {
    label: 'Our Coffee',
    href: '#beans',
    ariaLabel: 'Our coffee',
    rotation: 8,
    hoverStyles: { bgColor: '#8b6b43', textColor: '#ffffff' }
  },
  {
    label: 'Contact',
    href: '#contact',
    ariaLabel: 'Contact',
    rotation: -8,
    hoverStyles: { bgColor: '#6b5540', textColor: '#ffffff' }
  }
];

const logo = (
  <span
    style={{
      fontWeight: 700,
      fontFamily: "'Courier New', Courier, monospace",
      letterSpacing: '1px',
      color: '#211a14'
    }}
  >
    AURUM
  </span>
);

const bubbleMenuRoot = document.getElementById('bubble-menu-root');
if (bubbleMenuRoot) {
  ReactDOM.createRoot(bubbleMenuRoot).render(
    <BubbleMenu
      logo={logo}
      items={menuItems}
      menuAriaLabel="Toggle navigation"
      menuBg="#ffffff"
      menuContentColor="#211a14"
      useFixedPosition={true}
      animationEase="back.out(1.5)"
      animationDuration={0.5}
      staggerDelay={0.12}
    />
  );
}

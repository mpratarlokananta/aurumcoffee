// Adapted from the CardStack demo for the CDN build.
// Compiled by build.js to card-stack-app.js; no Babel is used at runtime.

// Unsplash stock images (coffee / beans).
const coffeeItems = [
  {
    id: 1,
    title: "Arabica",
    description: "Smooth, floral notes from high-altitude plantations",
    imageSrc:
      "https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Robusta",
    description: "Bold intensity with a rich, lingering crema",
    imageSrc:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Liberica",
    description: "A rare bean with a distinctive fruity finish",
    imageSrc:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Signature Roast",
    description: "Our house blend, roasted to order for maximum freshness",
    imageSrc:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 5,
    title: "Cold Brew",
    description: "Slow-steeped for a naturally sweet, mellow cup",
    imageSrc:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=1200&q=80",
  },
];

// CardStack uses fixed pixel sizes, so scale the fan down on smaller screens.
function responsiveLayout() {
  const width = window.innerWidth;

  if (width < 480) {
    return {
      cardWidth: Math.max(230, Math.min(300, width - 56)),
      cardHeight: 190,
      maxVisible: 3,
      overlap: 0.58,
      spreadDeg: 32,
      depthPx: 80,
      activeLiftPx: 12,
      stageMinHeight: 260,
    };
  }

  if (width < 768) {
    return {
      cardWidth: 340,
      cardHeight: 225,
      maxVisible: 5,
      overlap: 0.52,
      spreadDeg: 40,
      depthPx: 110,
      activeLiftPx: 16,
      stageMinHeight: 320,
    };
  }

  return {
    cardWidth: 520,
    cardHeight: 320,
    maxVisible: 7,
    overlap: 0.48,
    spreadDeg: 48,
    depthPx: 140,
    activeLiftPx: 22,
    stageMinHeight: 380,
  };
}

function ResponsiveCardStack() {
  const [layout, setLayout] = React.useState(responsiveLayout);

  React.useEffect(() => {
    const onResize = () => setLayout(responsiveLayout());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <CardStack
      items={coffeeItems}
      initialIndex={0}
      {...layout}
      autoAdvance
      intervalMs={2000}
      pauseOnHover
      showDots
    />
  );
}

const cardStackRoot = document.getElementById("beans-card-stack");
if (cardStackRoot) {
  ReactDOM.createRoot(cardStackRoot).render(<ResponsiveCardStack />);
}

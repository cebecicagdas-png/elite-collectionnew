import React, { useState } from 'react';
import { ChevronRight, Download, Layers } from 'lucide-react';

export default function EliteCollectionComplete() {
  const [selectedStory, setSelectedStory] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const products = [
    {
      id: 1,
      title: "Alpine Architecture Collection",
      image: "🏠",
      price: "€14.800",
      designer: "Marcus Bergström",
      role: "Master Craftsman & Designer",
      description: "Minimalist luxury furniture set for child's workspace. Swedish precision engineering.",
      color: "#8B7355",
      specs: {
        materials: "Carrara marble + walnut wood + merino wool",
        dimensions: "Desk: 120x60x75cm | Chair: 45x50x90cm | Shelf: 90x25x120cm",
        weight: "Total 85kg",
        production: "6 weeks | Müller Design Works, Switzerland",
        quality: "EU Furniture Directive | OEKO-TEX certified",
        warranty: "Lifetime guarantee"
      },
      fullStory: "A child's workspace shapes their learning journey. This collection brings Swedish minimalism and Swiss precision to create an environment where focus flourishes. Every piece has been engineered for ergonomic excellence and durability—this desk will outlive the child's education.",
      highlights: [
        "Adjustable height desk (60-90cm electric motor)",
        "Embedded USB-C charging port",
        "LED task lighting (2700-6500K spectrum)",
        "Climate-controlled storage with RFID tracking",
        "White-glove installation included"
      ]
    },
    {
      id: 2,
      title: "Renaissance Lab Kit",
      image: "🗺️",
      price: "€13.500",
      designer: "Dr. Petra Steinbock",
      role: "Geologist & Education Specialist",
      description: "Cartography tools + geology specimens. Renaissance surveying techniques for modern discovery.",
      color: "#D4A574",
      specs: {
        contents: "Surveying tools (6) | Drawing materials (complete set) | Geology specimens (12 sets) | 200-page manual | Video course (10 hours)",
        tools: "Transit theodolite | 50m measuring chain | Professional level meter | Magnetic + GPS compass",
        specimens: "Minerals, rocks, fossils, soil samples, crystal growing kit",
        production: "4 weeks | Lufft Optical, Munich + Senckenberg Museum collaboration",
        quality: "Museum-grade materials | Archival preservation"
      },
      fullStory: "Renaissance cartographers mapped the world with just a theodolite and patience. This kit teaches a child the same methodology—to observe, measure, understand. Every line drawn on paper is a discovery made by their own hands.",
      highlights: [
        "Museum-quality surveying instruments",
        "12 complete geology specimen sets",
        "Leather-bound field notebook included",
        "Partnership with Senckenberg Museum",
        "UNESCO-recognized methodology"
      ]
    },
    {
      id: 3,
      title: "Artisan Perfume Laboratory",
      image: "🧪",
      price: "€11.200",
      designer: "Christophe Laudamiel",
      role: "Master Perfumer, ISIPCA Grasse",
      description: "Professional fragrance creation lab. Design scents using Grasse mastery techniques.",
      color: "#E8C9A0",
      specs: {
        materials: "45 essential oils (top, heart, base notes) | Professional glassware | Precision scale (±0.01g) | Distillation apparatus",
        contents: "Reference scents (8 iconic fragrances) | 500ml ethanol base | 25 creation bottles | Labels + packaging",
        reference: "Fragrance wheel | Master recipe collection (100+ formulas) | 8-hour video tutorials",
        production: "3 weeks | Symrise/Givaudan essences | ISIPCA partnership",
        storage: "Custom wooden case with velvet compartments"
      },
      fullStory: "For 300 years, Grasse has been the world's perfume capital. A child who learns to blend scents doesn't just create a fragrance—they learn chemistry, emotional expression, and the art of composition. Every formula they write is their unique signature.",
      highlights: [
        "45 professional-grade essential oils",
        "Precision chemistry tools (±0.01g accuracy)",
        "ISIPCA master formulas included",
        "Reference collection of iconic scents",
        "Certification upon completion"
      ]
    },
    {
      id: 4,
      title: "Microbiology Discovery Observatory",
      image: "🔬",
      price: "€15.800",
      designer: "Prof. Dr. Emmanuelle Raz",
      role: "Biologist & Science Education Pioneer",
      description: "Museum-grade Zeiss microscope system with 100 prepared slides and live culture kit.",
      color: "#2E8B57",
      specs: {
        microscope: "Zeiss Axio Lab A1 | Magnification 4x-100x | Resolution 0.2 micrometers | Motorized XY stage | LED illumination",
        slides: "100 prepared slides (histology, botany, microbiology, entomology)",
        cultures: "Live culture kit with safe, educational specimens | Incubator included | Staining supplies",
        digital: "USB camera (5MP) | Microscopy analysis software | 10,000+ reference image library",
        storage: "Wooden anti-vibration cabinet | Climate control | Safety protocols"
      },
      fullStory: "When a child first sees a living cell through a microscope, the universe shifts. This is not simulation—this is real biology. Real tissues. Real cells. Real discovery. The methodology of science begins here.",
      highlights: [
        "Zeiss world-class optics",
        "Museum-grade specimen collection",
        "Digital imaging + analysis software",
        "Live culture experimentation allowed",
        "Safety protocols included"
      ]
    },
    {
      id: 5,
      title: "Cryptography & Code Breaking",
      image: "🔐",
      price: "€12.500",
      designer: "Prof. Simon Singh",
      role: "Cryptography Author & BBC Producer",
      description: "Enigma machine replica + 12 historical cipher systems. Code-breaking mastery.",
      color: "#4A4E69",
      specs: {
        enigma: "Full-functional Enigma replica | 3 rotors | Plugboard (20 plug pairs) | LED bulbs | Historically accurate wirings",
        ciphers: "Caesar cipher | Vigenère square | Pigpen cipher | RSA encryption (simplified) | Morse code | Binary | Steganography",
        tools: "6 wooden cipher wheels | Decryption calculator (brass) | 100 laminated cipher tables | 100+ puzzle worksheets",
        history: "Enigma history book (100 pages) | WWII declassified intercepts | Turing/Babbage biographies | Modern cryptography primers",
        software: "Desktop application (Windows/Mac/Linux) | 3D rotor simulator | Message encoder/decoder | Frequency analyzer | Challenge games"
      },
      fullStory: "Bletchley Park's youngest codebreakers were only teenagers. They understood that cryptography is not magic—it's mathematics. This kit teaches the same: logic, pattern recognition, and the power of persistence.",
      highlights: [
        "Fully functional Enigma replica",
        "Partnership with Bletchley Park",
        "12 historical cipher systems",
        "WWII declassified documents",
        "Competitive challenge mode"
      ]
    },
    {
      id: 6,
      title: "Atelier Textile Design Studio",
      image: "🧵",
      price: "€16.200",
      designer: "Larissa Ayton",
      role: "Textile Artist & V&A Museum Consultant",
      description: "Professional table loom + 200 premium yarns + professional dye collection.",
      color: "#C77DFF",
      specs: {
        loom: "Ashford Table Loom (60cm width) | 8 shafts | Solid rimu wood | Lifetime warranty",
        yarns: "200 spools (wool, silk, cotton, linen, metallics) | 50+ specialty yarns | Total 15kg organized by color",
        dyes: "Fiber-reactive dyes (24 colors) | Natural dyes (indigo, madder, weld) | Professional fixatives | Dyeing equipment",
        software: "WinWeave simulator (professional) | Color mixing software | Pattern generator (1000+ library) | 20-hour video tutorials",
        tools: "10 shuttles | 50 bobbins | Complete finishing supplies | Blocking equipment | Gallery-quality frames",
        storage: "120x80x60cm wooden shelving unit | Climate-controlled (40-60% humidity) | Organized by color"
      },
      fullStory: "Weaving is meditation in motion. A child who sits at this loom learns color theory, mathematical patterns, and the profound satisfaction of creating something real with their own hands. Eight hours of work becomes a garment. A week becomes an heirloom.",
      highlights: [
        "Professional Ashford loom",
        "200 premium yarns (silk, wool, specialty)",
        "Complete dyeing system included",
        "1000+ pattern library",
        "Lifetime support + community access"
      ]
    },
    {
      id: 7,
      title: "Computational Thinking Robot",
      image: "🤖",
      price: "€17.400",
      designer: "Prof. Cynthia Breazeal",
      role: "MIT Media Lab Director & Roboticist",
      description: "MIT-designed AI robot that learns from child's programming. Mutual learning system.",
      color: "#FF006E",
      specs: {
        hardware: "Quad-core ARM processor (3GHz) | 4GB RAM | 32GB SSD | HD camera (1080p) | Lidar + IMU sensors | 8 touch sensors",
        actuators: "4 precision servo motors | 2-finger gripper (2kg grip force) | Omni-directional movement | ±5mm accuracy",
        runtime: "Li-ion battery (14.8V, 3000mAh) | 8-hour continuous operation | 30-min fast charging | Autonomous dock",
        software: "Blockly visual programming | Python support | TensorFlow ML environment | 500+ community projects | Digital twin simulator",
        training: "50-hour structured curriculum | 200+ code examples | Challenge scenarios (increasing difficulty) | Monthly competitions | University-recognized certification",
        accessories: "2 extra batteries | 3 sensor expansion packs | LEGO-compatible building blocks | Quick-start guides (10 languages)"
      },
      fullStory: "This robot learns from your child the same way your child learns from it. It's not a toy to play with—it's a partner to think with. Artificial intelligence stops being abstract and becomes collaborative.",
      highlights: [
        "MIT-designed learning system",
        "Adaptive AI algorithm",
        "5 programming languages",
        "University-recognized certification",
        "Monthly challenge competitions"
      ]
    },
    {
      id: 8,
      title: "Culinary Precision Collection",
      image: "🍳",
      price: "€13.800",
      designer: "Grant Achatz",
      role: "Alinea Chef, 3-Michelin Stars",
      description: "Molecular gastronomy lab from Michelin-star kitchens. Precision cooking meets edible art.",
      color: "#FF4500",
      specs: {
        equipment: "Precision scale (0.01g accuracy) | Digital thermometer (±0.5°C) | Sous vide machine (±0.5°C) | Spherification kit | Immersion blender (40,000 RPM)",
        ingredients: "100+ specialty items | 50 spice varieties | Edible flowers (50 types) | Molecular ingredients (sodium alginate, agar, hydrocolloids) | 10 specialty oils",
        knives: "Damascus steel 5-piece set | Professional-grade sharpening system | Chef's quality handles",
        plating: "Premium white ceramic (5 sizes) | Microplane zesters | Precision tweezers | Squeeze bottles (3 sizes) | Ring molds (5 sizes)",
        education: "100 recipes (basic to advanced) | Michelin-star chef interviews (5 videos) | Flavor pairing science | Food safety & nutrition | AI recipe customizer",
        storage: "Rotating spice tower (100-bottle capacity) | Refrigerated storage | 30 glass ingredient jars | Climate-controlled cabinet"
      },
      fullStory: "Cooking is not just nourishment—cooking is science and art combined. A child who learns precision cooking learns patience, measurement, creativity, and the magic of transformation. Every plate becomes an expression.",
      highlights: [
        "Professional Michelin-star tools",
        "100+ specialty ingredients",
        "Damascus steel knife collection",
        "Molecular gastronomy kit included",
        "Michelin-star chef mentorship"
      ]
    },
    {
      id: 9,
      title: "Historical Architecture Scale Models",
      image: "🏛️",
      price: "€12.800",
      designer: "David Chipperfield",
      role: "Pritzker Prize Architect",
      description: "10 iconic buildings as museum-quality porcelain models with historical documentation.",
      color: "#8B0000",
      specs: {
        models: "10 porcelain pieces (Parthenon, Sagrada Familia, Fallingwater, Chrysler Building, Tokyo Metropolitan, Guggenheim, Beijing Stadium, Casa Batlló, Reichstag, Burj Khalifa)",
        material: "High-fired porcelain (1240°C) | Matte museum-quality glazes | ±2mm accuracy | Hand-painted architectural details",
        display: "Walnut wood bases (unified design) | Nameplates (4 languages) | Museum-grade shelving (150x50x100cm) | LED directional lighting | Glass dust protection case",
        education: "Architecture history book (150 pages, illustrated) | Architect biographies (10 profiles) | Timeline of architecture (poster) | Construction technique explanations | Documentary videos (20 hours, masters)",
        reference: "Comparison charts (style, period, innovation) | Virtual 3D tours | Conservation information | Contemporary relevance"
      },
      fullStory: "Architecture is the only art form we encounter every day without thinking about it. These models make visible what we take for granted. A child who understands these buildings understands culture, innovation, and the dreams of humanity.",
      highlights: [
        "10 porcelain architectural replicas",
        "Hand-painted museum-quality details",
        "Professional display system included",
        "150-page architecture history book",
        "Documentary video collection (20 hours)"
      ]
    },
    {
      id: 10,
      title: "Scientific Illustration Academy",
      image: "🦋",
      price: "€14.500",
      designer: "Merle Reinikka",
      role: "Botanical Illustrator & Naturalist",
      description: "Darwin's observation techniques. Drawing the natural world with scientific precision.",
      color: "#228B22",
      specs: {
        tools: "40-piece pencil set (Faber-Castell, 9H-9B) | Technical fine liners (0.1-0.8mm) | Natural hair brushes (8 sizes) | Charcoal set | Kneaded erasers | Blending stumps | Electric sharpener | Archival fixative spray",
        paper: "Watercolor paper (Arches, 300gsm, 20 sheets) | Botanical paper (250gsm, 30 sheets) | Sketch paper (140gsm, 50 sheets) | Tracing paper | Premium cardstock",
        optical: "10x LED magnifying glass | Drawing grid (3mm squares) | Proportional divider | Light box (adjustable) | Reference mirror | Viewfinder",
        specimens: "Preserved botanical samples (100+ items) | Zoological specimens (insects, shells, feathers, bone structures) | Mineral & crystal samples (15) | Dried flowers, leaves, seeds",
        education: "Darwin's Beagle journal annotations | Marie Curie sketches (reproductions) | Technique manual (200 pages) | Video tutorials (30 hours) | Weekly challenge series (52 projects) | Mentorship access",
        portfolio: "Leather portfolio case | Archival mounting boards | Framing options (UV-protective) | Online exhibition gallery | Professional grading & certification"
      },
      fullStory: "Darwin filled notebooks with sketches. Every observation was a drawing. A child who learns to draw scientifically learns to see—truly see—the world. Not as decoration, but as wonder. Not as surface, but as structure. Not as object, but as story.",
      highlights: [
        "Darwin's observation methodology",
        "Museum-quality specimens",
        "40-piece professional pencil set",
        "30-hour master video tutorials",
        "Portfolio exhibition & mentorship"
      ]
    }
  ];

  // Story Detail Page
  if (selectedStory) {
    const story = products.find(p => p.id === selectedStory);
    return (
      <div style={{ minHeight: '100vh', background: '#FAFAF8' }}>
        <header style={{ padding: '1.5rem 2rem', borderBottom: '1px solid #EFEFED', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '14px', fontWeight: '700', letterSpacing: '1px' }}>ÉLITE</div>
          <button onClick={() => setSelectedStory(null)} style={{ background: 'none', border: 'none', fontSize: '13px', cursor: 'pointer', color: '#999', fontWeight: '500' }}>← Back to Stories</button>
        </header>

        <main style={{ maxWidth: '1000px', margin: '0 auto', padding: '3rem 2rem' }}>
          {/* Hero */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start', marginBottom: '4rem' }}>
            <div style={{
              fontSize: '120px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: `linear-gradient(135deg, rgba(${parseInt(story.color.slice(1,3),16)},${parseInt(story.color.slice(3,5),16)},${parseInt(story.color.slice(5,7),16)},0.08) 0%, transparent 100%)`,
              aspectRatio: '1',
              borderRadius: '8px'
            }}>
              {story.image}
            </div>

            <div>
              <h1 style={{ fontSize: '36px', lineHeight: '1.2', marginBottom: '1rem', color: '#1A1A1A', fontWeight: '600' }}>
                {story.title}
              </h1>

              <p style={{ fontSize: '24px', color: story.color, fontWeight: '700', marginBottom: '1.5rem' }}>
                {story.price}
              </p>

              <p style={{ fontSize: '16px', lineHeight: '1.8', color: '#666', marginBottom: '2rem' }}>
                {story.fullStory}
              </p>

              {/* Highlights */}
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.5px', color: '#999', marginBottom: '1rem' }}>Key Features</h3>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {story.highlights.map((h, i) => (
                    <li key={i} style={{ fontSize: '13px', color: '#666', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ color: story.color }}>✓</span> {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Designer */}
              <div style={{ paddingTop: '1.5rem', borderTop: '1px solid #EFEFED' }}>
                <p style={{ fontSize: '11px', textTransform: 'uppercase', color: '#999', letterSpacing: '0.5px', marginBottom: '0.5rem' }}>Designed By</p>
                <p style={{ fontSize: '16px', fontWeight: '600', color: '#1A1A1A', marginBottom: '0.25rem' }}>{story.designer}</p>
                <p style={{ fontSize: '13px', color: '#999' }}>{story.role}</p>
              </div>
            </div>
          </div>

          {/* Specifications */}
          <div style={{ background: '#FFF', border: '1px solid #EFEFED', borderRadius: '8px', padding: '2rem' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '1.5rem', color: '#1A1A1A' }}>Technical Specifications</h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '2rem' }}>
              {Object.entries(story.specs).map(([key, value], i) => (
                <div key={i}>
                  <p style={{ fontSize: '11px', textTransform: 'uppercase', color: '#999', letterSpacing: '0.5px', marginBottom: '0.5rem' }}>
                    {key.replace(/([A-Z])/g, ' $1').toUpperCase()}
                  </p>
                  <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.6' }}>{value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem' }}>
            <button style={{
              flex: 1,
              padding: '1rem',
              background: '#1A1A1A',
              color: '#FFF',
              border: 'none',
              borderRadius: '4px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              letterSpacing: '0.5px'
            }}>
              REQUEST CUSTOM QUOTE
            </button>
            <button style={{
              flex: 1,
              padding: '1rem',
              background: '#FFF',
              color: '#1A1A1A',
              border: '1px solid #EFEFED',
              borderRadius: '4px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: 'pointer',
              letterSpacing: '0.5px'
            }}>
              DOWNLOAD SPECS
            </button>
          </div>
        </main>
      </div>
    );
  }

  // Main Stories Page
  return (
    <div style={{ minHeight: '100vh', background: '#FAFAF8' }}>
      {/* Header */}
      <header style={{ padding: '2rem', borderBottom: '1px solid #EFEFED', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ fontSize: '16px', fontWeight: '700', letterSpacing: '1px' }}>ÉLITE COLLECTION</div>
        <nav style={{ display: 'flex', gap: '1.5rem', fontSize: '13px' }}>
          <a href="#" style={{ color: '#1A1A1A', textDecoration: 'none', fontWeight: '600' }}>Stories</a>
          <a href="#" style={{ color: '#999', textDecoration: 'none' }}>Shop</a>
          <a href="#" style={{ color: '#999', textDecoration: 'none' }}>About</a>
        </nav>
      </header>

      {/* Hero */}
      <section style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 2rem 3rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '44px', lineHeight: '1.2', marginBottom: '1rem', color: '#1A1A1A', fontWeight: '600' }}>
          Stories That Shape Futures
        </h1>
        <p style={{ fontSize: '16px', color: '#999', maxWidth: '600px', margin: '0 auto', lineHeight: '1.7' }}>
          Ten collections. Ten designers. Ten stories. Each piece carries a legacy that transforms how a child sees the world.
        </p>
      </section>

      {/* Products Grid */}
      <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 2rem 4rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => setSelectedStory(product.id)}
              style={{
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                background: '#FFF',
                border: '1px solid #EFEFED',
                borderRadius: '6px',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-3px)';
                e.currentTarget.style.borderColor = product.color;
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.borderColor = '#EFEFED';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{
                height: '160px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '60px',
                background: `linear-gradient(135deg, rgba(${parseInt(product.color.slice(1,3),16)},${parseInt(product.color.slice(3,5),16)},${parseInt(product.color.slice(5,7),16)},0.08) 0%, transparent 100%)`
              }}>
                {product.image}
              </div>

              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '0.5rem', color: '#1A1A1A', lineHeight: '1.3' }}>
                  {product.title}
                </h3>

                <p style={{ fontSize: '13px', color: '#999', marginBottom: '1rem', lineHeight: '1.5' }}>
                  {product.description}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: product.color }}>{product.price}</span>
                  <span style={{ fontSize: '11px', color: '#999' }}>{product.designer}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '11px', color: '#999', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Discover</span>
                  <span style={{ fontSize: '14px', color: product.color, fontWeight: '600' }}>→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: '#1A1A1A', color: '#FFF', padding: '3rem 2rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '28px', marginBottom: '1rem', fontWeight: '600' }}>Begin Your Collection</h2>
        <p style={{ fontSize: '14px', color: '#CCC', marginBottom: '1.5rem' }}>
          Limited to 50 pieces per year. For those who understand the difference.
        </p>
        <button style={{
          padding: '0.75rem 2rem',
          background: '#FFF',
          color: '#1A1A1A',
          border: 'none',
          borderRadius: '4px',
          fontSize: '13px',
          fontWeight: '600',
          cursor: 'pointer',
          letterSpacing: '0.5px',
          textTransform: 'uppercase'
        }}>
          REQUEST CONSULTATION
        </button>
      </section>

      {/* Footer */}
      <footer style={{ background: '#1A1A1A', color: '#FFF', padding: '2rem', fontSize: '12px', textAlign: 'center', borderTop: '1px solid #333' }}>
        <p style={{ margin: '0 0 0.5rem 0' }}>© 2026 ÉLITE COLLECTION. Handcrafted for those who know the difference.</p>
        <p style={{ margin: '0', color: '#999' }}>Each collection: Limited edition. Museum quality. Lifetime guarantee.</p>
      </footer>
    </div>
  );
}

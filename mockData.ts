import { AITool, ProjectItem, StudioTemplate } from '../types';

export const AI_TOOLS: AITool[] = [
  {
    id: 'skin-face-analysis',
    name: 'AI Skin & Face Analysis',
    category: 'skin-face',
    categoryLabel: 'AI Skin and Face Analysis',
    shortDesc: 'Deep facial metrics, skin health scoring, symmetry, and pore-level radiance diagnosis in seconds.',
    description: 'Advanced computer vision that scans facial topology, moisture balance, pigment uniformity, and skin tone to recommend personalized enhancements.',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    badge: 'Popular',
    creditsCost: 1,
    features: ['Symmetry Heatmap', 'Texture & Hydration Index', 'Tone Calibration', 'Age & Radiance Metric'],
    options: [
      { name: 'Analysis Depth', type: 'select', default: 'Clinical Micro-Scan', options: ['Quick Scan', 'Clinical Micro-Scan', 'Full Dermatological Topology'] },
      { name: 'Radiance Boost', type: 'slider', min: 0, max: 100, default: 75 },
      { name: 'Detect Undertones', type: 'toggle', default: true }
    ]
  },
  {
    id: 'beauty-retouch',
    name: 'Beauty & Retouching Studio',
    category: 'beauty',
    categoryLabel: 'Beauty',
    shortDesc: 'Pro-grade blemish healing, realistic makeup transfer, eye brilliance, and studio contouring.',
    description: 'High-end editorial retouching engine that keeps natural micro-textures while removing unwanted imperfections, whitening smile, and applying digital cosmetics.',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
    badge: 'Trending',
    creditsCost: 2,
    features: ['Natural Pore Preservation', 'Catchlight Brightener', 'Soft Contour Sculpt', 'Teeth Whitening'],
    options: [
      { name: 'Skin Smoothness', type: 'slider', min: 0, max: 100, default: 60 },
      { name: 'Eye Sparkle', type: 'slider', min: 0, max: 100, default: 80 },
      { name: 'Lip Tint Style', type: 'select', default: 'Velvet Rose', options: ['Natural Nude', 'Velvet Rose', 'Burgundy Matte', 'Glossy Coral'] },
      { name: 'Remove Stray Hair', type: 'toggle', default: true }
    ]
  },
  {
    id: 'fashion-tryon',
    name: 'Fashion & Virtual Try-On',
    category: 'fashion',
    categoryLabel: 'Fashion',
    shortDesc: 'Instant outfit swaps, runway styling, luxury fabrics, and silhouette-aware virtual tailoring.',
    description: 'Generate hyper-realistic wardrobe swaps adhering to exact body posture, lighting gradients, and fabric draping physics.',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=800&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80',
    badge: 'New 2.0',
    creditsCost: 3,
    features: ['Haute Couture Presets', 'Crease & Shadow Physics', 'Color & Pattern Match', 'Accessory Sync'],
    options: [
      { name: 'Wardrobe Style', type: 'select', default: 'Modern Parisian Minimal', options: ['Modern Parisian Minimal', 'Tailored Italian Suit', 'Cyberpunk Streetwear', 'Silk Evening Gown', 'Vintage Denim Jacket'] },
      { name: 'Fabric Detail Level', type: 'slider', min: 1, max: 5, default: 5 },
      { name: 'Preserve Body Posture', type: 'toggle', default: true }
    ]
  },
  {
    id: 'hair-beard-studio',
    name: 'Hair & Beard Transformation',
    category: 'hair-beard',
    categoryLabel: 'Hair and Beard',
    shortDesc: 'Experiment with modern cuts, density adjustments, beard styling, and vivid color transitions.',
    description: 'AI strand-by-strand hair generation that preserves hairline dynamics, highlights, and natural volume with zero synthetic artifacts.',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    badge: 'Pro',
    creditsCost: 2,
    features: ['Hairstyle Re-sculpting', 'Beard Trim & Fill', 'Volumizing Engine', 'Organic Strand Lighting'],
    options: [
      { name: 'Hairstyle Preset', type: 'select', default: 'Textured Fade Quiff', options: ['Textured Fade Quiff', 'Classic Side Part', 'Beach Waves Blonde', 'Clean Buzzcut', 'Sleek Bob Cut'] },
      { name: 'Beard Density', type: 'slider', min: 0, max: 100, default: 70 },
      { name: 'Hair Color', type: 'select', default: 'Espresso Brown', options: ['Espresso Brown', 'Platinum Ash', 'Copper Auburn', 'Midnight Black', 'Honey Golden'] }
    ]
  },
  {
    id: 'ai-lighting-relight',
    name: 'Cinematic Relighting & Background',
    category: 'extras',
    categoryLabel: 'AI Extras',
    shortDesc: 'Studio 3-point lighting simulation, golden hour rays, and photorealistic backdrop swaps.',
    description: 'Reposition digital key lights, rim lights, and softboxes to turn any casual snapshot into a magazine cover-grade photograph.',
    image: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    badge: 'Studio FX',
    creditsCost: 2,
    features: ['3D Depth Mapping', 'Chromatic Mood Grading', 'Volumetric Glow', 'Bokeh Defocus'],
    options: [
      { name: 'Light Temperature', type: 'slider', min: 2000, max: 8000, default: 4500 },
      { name: 'Atmospheric Style', type: 'select', default: 'Golden Sunset Flare', options: ['Golden Sunset Flare', 'Moody Neon Cyber', 'High-Key Studio White', 'Editorial Monochrome', 'Ethereal Forest Mist'] },
      { name: 'Add Rim Highlight', type: 'toggle', default: true }
    ]
  },
  {
    id: 'ai-upscale-extras',
    name: '8K Ultra Upscale & Restore',
    category: 'extras',
    categoryLabel: 'AI Extras',
    shortDesc: 'Super-resolution neural upscaling, vintage photo restoration, and detail recovery.',
    description: 'Transform low-resolution, blurry, or vintage photos into sharp 8K master files with reconstructed eyelashes, iris detail, and fabric weave.',
    image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80',
    badge: '8K Master',
    creditsCost: 1,
    features: ['800% Resolution Scale', 'Noise Removal', 'Deblur & Sharpen', 'Iris & Eyelash Detailer'],
    options: [
      { name: 'Upscale Factor', type: 'select', default: '4x (Ultra HD)', options: ['2x (Full HD)', '4x (Ultra HD)', '8x (Cinema Master)'] },
      { name: 'Detail Reconstruction', type: 'slider', min: 0, max: 100, default: 85 },
      { name: 'Denoise Film Grain', type: 'toggle', default: false }
    ]
  }
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-01',
    title: 'Vogue Editorial Master',
    toolId: 'beauty-retouch',
    toolName: 'Beauty & Retouching Studio',
    category: 'beauty',
    thumbnail: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80',
    createdAt: '12 mins ago',
    resolution: '4096 x 3072',
    status: 'completed'
  },
  {
    id: 'proj-02',
    title: 'Milano Fashion Week Wardrobe',
    toolId: 'fashion-tryon',
    toolName: 'Fashion & Virtual Try-On',
    category: 'fashion',
    thumbnail: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=600&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=800&q=80',
    createdAt: '2 hours ago',
    resolution: '3840 x 2160',
    status: 'completed'
  },
  {
    id: 'proj-03',
    title: 'Executive Headshot Grooming',
    toolId: 'hair-beard-studio',
    toolName: 'Hair & Beard Transformation',
    category: 'hair-beard',
    thumbnail: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    createdAt: 'Yesterday',
    resolution: '4000 x 3000',
    status: 'completed'
  },
  {
    id: 'proj-04',
    title: 'Golden Sunset Studio Relighting',
    toolId: 'ai-lighting-relight',
    toolName: 'Cinematic Relighting & Background',
    category: 'extras',
    thumbnail: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=600&q=80',
    beforeImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    createdAt: '2 days ago',
    resolution: '5120 x 2880',
    status: 'completed'
  }
];

export const STUDIO_TEMPLATES: StudioTemplate[] = [
  {
    id: 'tpl-1',
    title: 'Old Money Luxury Tailoring',
    category: 'fashion',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
    prompt: 'Cashmere charcoal coat, tailored crisp shirt, golden hour glow, Milan street background',
    tags: ['Luxury', 'Formal', 'Coat', 'Milan'],
    popularity: 98
  },
  {
    id: 'tpl-2',
    title: 'High-Fashion Glass Skin & Glow',
    category: 'beauty',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&q=80',
    prompt: 'Dewy glass skin, glossy berry lips, clean studio softbox lighting, high cheekbone catchlight',
    tags: ['Glow', 'Editorial', 'Studio', 'Dewy'],
    popularity: 95
  },
  {
    id: 'tpl-3',
    title: 'Nordic Viking Groomed Beard',
    category: 'hair-beard',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=600&q=80',
    prompt: 'Sculpted dense beard, taper fade quiff, dramatic side rim light, crisp focal sharpness',
    tags: ['Beard', 'Barber', 'Rugged', 'Modern'],
    popularity: 91
  },
  {
    id: 'tpl-4',
    title: 'Cyberpunk Neon Portrait Lighting',
    category: 'extras',
    image: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=600&q=80',
    prompt: 'Dual-tone magenta and cyan volumetric rim light, rainy reflections, moody bokeh',
    tags: ['Neon', 'Cyberpunk', 'Relight', 'Cinematic'],
    popularity: 88
  }
];

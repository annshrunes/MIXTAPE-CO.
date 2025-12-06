import React, { useState, useEffect, useRef } from 'react';
import { Type, Check, Play, Plus, Share2, Copy, Link as LinkIcon, X } from 'lucide-react';
import { supabase } from './supabaseClient'; // Import Supabase Client

/**
 * UTILITIES & CONSTANTS
 */

// PRECISE COLOR PALETTES EXTRACTED FROM YOUR IMAGES
const CASSETTE_VARIANTS = [
  { id: 'design-2', name: 'Design 02', type: 'image', src: '/assets/Untitled%20design%20(2)%20(1).png' },
  { id: 'design-3', name: 'Design 03', type: 'image', src: '/assets/Untitled%20design%20(3)%20(1).png' },
  { id: 'design-4', name: 'Design 04', type: 'image', src: '/assets/Untitled%20design%20(4)%20(1).png' },
  { id: 'design-5', name: 'Design 05', type: 'image', src: '/assets/Untitled%20design%20(5)%20(1).png' },
  { id: 'design-6', name: 'Design 06', type: 'image', src: '/assets/Untitled%20design%20(6)%20(1).png' },
  { id: 'design-7', name: 'Design 07', type: 'image', src: '/assets/Untitled%20design%20(7)%20(1).png' },
  { id: 'design-8', name: 'Design 08', type: 'image', src: '/assets/Untitled%20design%20(8)%20(1).png' },
  { id: 'design-9', name: 'Design 09', type: 'image', src: '/assets/Untitled%20design%20(9)%20(1).png' },
  { id: 'design-10', name: 'Design 10', type: 'image', src: '/assets/Untitled%20design%20(10)%20(1).png' },
  { id: 'design-11', name: 'Design 11', type: 'image', src: '/assets/Untitled%20design%20(11)%20(1).png' },
  { id: 'design-12', name: 'Design 12', type: 'image', src: '/assets/Untitled%20design%20(12)%20(1).png' },
  { id: 'design-13', name: 'Design 13', type: 'image', src: '/assets/Untitled%20design%20(13)%20(1).png' },
  { id: 'design-14', name: 'Design 14', type: 'image', src: '/assets/Untitled%20design%20(14)%20(1).png' },
  { id: 'design-15', name: 'Design 15', type: 'image', src: '/assets/Untitled%20design%20(15)%20(1).png' },
  { id: 'design-16', name: 'Design 16', type: 'image', src: '/assets/Untitled%20design%20(16)%20(1).png' },
  { id: 'design-17', name: 'Design 17', type: 'image', src: '/assets/Untitled%20design%20(17)%20(1).png' },
];

const BACKGROUNDS = [
  { name: 'Cream', value: '#F0EAD6', text: '#5C4B4B', scrollbar: '#Cdc2a5' }, // Darker Cream
  { name: 'Sage', value: '#CBD5C0', text: '#2F3E2F', scrollbar: '#94a18e' },   // Darker Sage
  { name: 'Lavender', value: '#E6E6FA', text: '#4B0082', scrollbar: '#b8b8d9' }, // Darker Lavender
  { name: 'Blush', value: '#FFE4E1', text: '#5C3A3A', scrollbar: '#dcb8b8' },   // Darker Blush
  { name: 'Midnight', value: '#1A1A2E', text: '#E0E0E0', scrollbar: '#0f0f1c' }, // Darker Midnight
  { name: 'Forest', value: '#2F4F4F', text: '#E0E0E0', scrollbar: '#1a2b2b' },   // Darker Forest
  { name: 'Plum', value: '#4A3B52', text: '#E0E0E0', scrollbar: '#2d2433' },     // Darker Plum
];

const FONTS = {
  serif: '"Playfair Display", "Times New Roman", serif',
  sans: '"Inter", "Helvetica Neue", sans-serif',
  hand: '"Courier New", Courier, monospace',
};

const DEFAULT_TRACKS = [
  { id: 'track-1', name: 'Synthwave', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 'track-2', name: 'Lofi Beat', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3' },
  { id: 'track-3', name: 'Piano Dreams', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-15.mp3' },
];

/**
 * COMPONENT: HIGH-FIDELITY CASSETTE SVG
 */
const CassetteTape = ({ variant, title, isPlaying, onClick }) => {
  const isSplit = variant.type === 'split';
  const isClear = variant.type === 'clear';
  const isCustom = variant.type === 'custom';
  const isImage = variant.type === 'image';

  // Helper for split gradients or solid fills
  const getBodyFill = () => {
    if (isCustom || isImage) return 'none'; // handled by image
    if (isSplit) return 'none'; // We draw two paths
    return variant.body;
  };

  return (
    <div
      onClick={onClick}
      className={`relative w-full max-w-lg aspect-[3/2] mx-auto transition-transform duration-500 cursor-pointer group ${isPlaying ? 'scale-[1.01]' : 'hover:scale-[1.01]'}`}
    >
      <div className="w-full h-full rounded-[24px] flex items-center justify-center overflow-hidden relative shadow-2xl select-none bg-black/5">

        {/* CUSTOM IMAGE RENDERER */}
        {isCustom || isImage ? (
          <div className="relative w-full h-full bg-black/5">
            <img src={isCustom ? variant.customImage : variant.src} alt="Custom Cassette" className="w-full h-full object-contain p-1" />
            <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent pointer-events-none rounded-[20px]" />

            {/* Overlay Title for Image Variants */}
            {isImage && (
              <div className="absolute top-[22%] left-[12%] right-[12%] h-[12%] flex items-center justify-center">
                <h2
                  className="text-xl md:text-2xl text-center truncate w-full font-bold tracking-widest uppercase opacity-90 rotate-[-0.5deg]"
                  style={{ fontFamily: FONTS.hand, color: '#222', textShadow: '0 1px 2px rgba(255,255,255,0.5)' }}
                >
                  {title || ""}
                </h2>
              </div>
            )}
          </div>
        ) : (
          /* VECTOR SVG RENDERER */
          <svg viewBox="0 0 600 400" className="w-full h-full drop-shadow-2xl">
            <defs>
              {/* Grain Texture for Plastic Realism */}
              <filter id="noise" x="0" y="0" width="100%" height="100%">
                <feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="3" stitchTiles="stitch" />
                <feColorMatrix type="saturate" values="0" />
                <feComponentTransfer>
                  <feFuncA type="linear" slope="0.15" />
                </feComponentTransfer>
                <feComposite operator="in" in2="SourceGraphic" />
              </filter>

              {/* Plastic Shine */}
              <linearGradient id="shine" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="white" stopOpacity="0.1" />
                <stop offset="45%" stopColor="white" stopOpacity="0" />
                <stop offset="55%" stopColor="white" stopOpacity="0" />
                <stop offset="100%" stopColor="white" stopOpacity="0.2" />
              </linearGradient>

              {/* Tape Reel Gradient */}
              <radialGradient id="reelGradient">
                <stop offset="80%" stopColor="#3E2723" />
                <stop offset="100%" stopColor="#1a100e" />
              </radialGradient>
            </defs>

            {/* --- CASSETTE BODY SHELL --- */}
            {isSplit ? (
              <g>
                {/* Left Half */}
                <path d="M 20 20 L 300 20 L 300 380 L 20 380 Q 20 380 20 360 L 20 40 Q 20 20 40 20 Z" fill={variant.left} />
                {/* Right Half */}
                <path d="M 300 20 L 560 20 Q 580 20 580 40 L 580 360 Q 580 380 560 380 L 300 380 Z" fill={variant.right} />
                {/* Seam Line */}
                <line x1="300" y1="20" x2="300" y2="380" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
              </g>
            ) : (
              <rect x="20" y="20" width="560" height="360" rx="20" fill={getBodyFill()} />
            )}

            {/* --- INTERNAL MECHANISM (Visible for Clears) --- */}
            {isClear && (
              <g opacity="0.4">
                {/* Internal posts/walls */}
                <path d="M 80 80 L 520 80 L 520 320 L 80 320 Z" fill="none" stroke="rgba(0,0,0,0.3)" strokeWidth="2" />
                <circle cx="120" cy="350" r="10" fill="rgba(0,0,0,0.2)" />
                <circle cx="480" cy="350" r="10" fill="rgba(0,0,0,0.2)" />
              </g>
            )}

            {/* --- LABEL AREA --- */}
            {/* Main Label Block */}
            <path d="M 45 45 L 555 45 L 555 135 L 45 135 Z" fill={variant.label} />

            {/* The Top White Strip (Crucial for the "look") */}
            <rect x="45" y="45" width="510" height="25" fill={variant.strip} />

            {/* The "Hollow Rectangle" on the Left */}
            <rect x="60" y="110" width="40" height="15" fill="none" stroke={variant.strip} strokeWidth="3" opacity="0.8" />

            {/* The "Hollow Triangle" on the Right */}
            <path d="M 510 125 L 540 125 L 525 100 Z" fill="none" stroke={variant.strip} strokeWidth="3" opacity="0.8" />

            {/* --- TITLE TEXT --- */}
            <foreignObject x="65" y="75" width="470" height="50">
              <div className="flex items-center justify-center h-full">
                <h2
                  className="text-2xl md:text-3xl text-center truncate w-full font-bold tracking-widest uppercase opacity-80"
                  style={{ fontFamily: FONTS.hand, color: '#222' }}
                >
                  {title || ""}
                </h2>
              </div>
            </foreignObject>

            {/* --- WINDOW FRAME --- */}
            {/* The darker recessed area */}
            <path d="M 115 145 L 485 145 L 485 305 L 115 305 Z" fill="#1c1c1c" opacity={isClear ? 0.8 : 1} />

            {/* Scale Markings under window */}
            <g transform="translate(190, 290)" opacity="0.6">
              <text x="0" y="0" fill="#888" fontSize="10" fontFamily="monospace">100</text>
              <text x="100" y="0" fill="#888" fontSize="10" fontFamily="monospace">50</text>
              <text x="200" y="0" fill="#888" fontSize="10" fontFamily="monospace">0</text>
              {/* Tick marks */}
              <line x1="25" y1="-5" x2="195" y2="-5" stroke="#555" strokeWidth="1" strokeDasharray="5 15" />
            </g>

            {/* The actual clear window plastic */}
            <path d="M 155 155 L 445 155 L 445 280 L 155 280 Z" fill="#444" opacity="0.5" stroke="#111" strokeWidth="1" />

            {/* --- REELS SYSTEM --- */}
            <g>
              {/* LEFT REEL */}
              <g className={isPlaying ? "animate-spin-slow" : ""} style={{ transformOrigin: '175px 220px' }}>
                {/* Spool Hub */}
                <circle cx="175" cy="220" r="42" fill="#fff" />
                {/* Teeth */}
                {[0, 60, 120, 180, 240, 300].map(deg => (
                  <rect key={deg} x="169" y="190" width="12" height="14" fill={variant.reels} transform={`rotate(${deg} 175 220)`} />
                ))}
                {/* Pin */}
                <circle cx="175" cy="220" r="12" fill="#111" />
              </g>

              {/* RIGHT REEL */}
              <g className={isPlaying ? "animate-spin-slow" : ""} style={{ transformOrigin: '425px 220px' }}>
                <circle cx="425" cy="220" r="42" fill="#fff" />
                {[0, 60, 120, 180, 240, 300].map(deg => (
                  <rect key={deg} x="419" y="190" width="12" height="14" fill={variant.reels} transform={`rotate(${deg} 425 220)`} />
                ))}
                <circle cx="425" cy="220" r="12" fill="#111" />
              </g>

              {/* MAGNETIC TAPE */}
              {/* Left (Fuller if playing starts) */}
              <circle cx="175" cy="220" r="58" fill="none" stroke="url(#reelGradient)" strokeWidth="16" strokeDasharray="365" strokeDashoffset={isPlaying ? "100" : "250"} className="transition-all duration-[10s] ease-linear" />
              {/* Right (Emptier) */}
              <circle cx="425" cy="220" r="50" fill="none" stroke="url(#reelGradient)" strokeWidth="12" strokeDasharray="365" strokeDashoffset="0" />
            </g>

            {/* --- BOTTOM TRAPEZOID (Head Area) --- */}
            <path d="M 100 320 L 500 320 L 520 370 L 80 370 Z" fill={isClear ? 'rgba(0,0,0,0.1)' : '#1a1a1a'} opacity={isClear ? 1 : 0.2} />
            {/* Pressure Pad */}
            <rect x="260" y="330" width="80" height="25" rx="4" fill="#111" opacity="0.8" />
            <circle cx="180" cy="345" r="8" fill="#111" opacity="0.6" />
            <circle cx="420" cy="345" r="8" fill="#111" opacity="0.6" />

            {/* --- SCREWS (5 Point) --- */}
            {[
              { cx: 35, cy: 35 }, { cx: 565, cy: 35 }, { cx: 35, cy: 365 }, { cx: 565, cy: 365 }, { cx: 300, cy: 350 }
            ].map((pos, i) => (
              <g key={i}>
                <circle cx={pos.cx} cy={pos.cy} r="6" fill="#222" opacity="0.5" />
                <path d={`M ${pos.cx - 3} ${pos.cy - 3} L ${pos.cx + 3} ${pos.cy + 3} M ${pos.cx + 3} ${pos.cy - 3} L ${pos.cx - 3} ${pos.cy + 3}`} stroke="#555" strokeWidth="1.5" />
              </g>
            ))}

            {/* --- TEXTURE & SHINE OVERLAYS --- */}
            {/* Subtle Plastic Grain */}
            <rect x="20" y="20" width="560" height="360" rx="20" fill="url(#noise)" opacity="0.15" style={{ mixBlendMode: 'overlay' }} />
            {/* Reflection */}
            <rect x="20" y="20" width="560" height="360" rx="20" fill="url(#shine)" pointerEvents="none" />

          </svg>
        )}

        {/* Hover Hint */}
        {!isPlaying && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/10 rounded-[20px]">
            <Play fill="white" className="text-white drop-shadow-md w-16 h-16 opacity-90" />
          </div>
        )}
      </div>


    </div>
  );
};

/**
 * COMPONENT: MAIN APP
 */
export default function App() {
  const [bgTheme, setBgTheme] = useState(BACKGROUNDS[0]);
  const [activeVariant, setActiveVariant] = useState(CASSETTE_VARIANTS[0]);
  const [mixtapeTitle, setMixtapeTitle] = useState("MIXTAPE 01");
  const [message, setMessage] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [step, setStep] = useState(1);

  const [showShareModal, setShowShareModal] = useState(false); // Controls the Success Modal
  const [showToast, setShowToast] = useState(false); // Controls the "Copied" toast
  const [generatedLink, setGeneratedLink] = useState(""); // Holds the link to share
  const shareLinkRef = useRef(""); // Sync reference for clipboard operations
  const fileInputRef = useRef(null);
  const [audioSrc, setAudioSrc] = useState(null);
  const audioRef = useRef(null);
  const audioInputRef = useRef(null);
  const [selectedTrackId, setSelectedTrackId] = useState(null);

  // State to hold the base64 audio for export
  const [audioBase64, setAudioBase64] = useState(null);

  // Load state from URL on mount
  // Load state from URL (QueryParams or DB ID)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    // OPTION 1: Load from Database (Short ID)
    if (params.has('id')) {
      const loadFromDb = async () => {
        const { data, error } = await supabase
          .from('cassettes')
          .select('*')
          .eq('id', params.get('id'))
          .single();

        if (data) {
          setMixtapeTitle(data.title);
          setMessage(data.message);
          setBgTheme(BACKGROUNDS[data.bg_index || 0]); // Use index for compact storage

          // Restore Variant
          if (data.variant_id.startsWith('custom-')) {
            if (data.custom_image_base64) {
              setActiveVariant({
                id: data.variant_id,
                name: 'Custom Design',
                type: 'custom',
                customImage: data.custom_image_base64,
                color: '#333'
              });
            }
          } else {
            const preset = CASSETTE_VARIANTS.find(v => v.id === data.variant_id);
            if (preset) setActiveVariant(preset);
          }

          // Restore Audio
          if (data.track_url) {
            setAudioSrc(data.track_url);
            setSelectedTrackId(null);
            setAudioBase64(null);
          }
          setStep(4); // GO TO VIEW MODE
        }
      };
      loadFromDb();
      return;
    }

    // OPTION 2: Legacy URL Param (Base64)
    if (params.has('data')) {
      try {
        const decoded = JSON.parse(atob(params.get('data')));
        if (decoded.title) setMixtapeTitle(decoded.title);
        if (decoded.message) setMessage(decoded.message);
        if (decoded.bgIndex !== undefined) setBgTheme(BACKGROUNDS[decoded.bgIndex]);
        if (decoded.variantId) {
          const v = CASSETTE_VARIANTS.find(c => c.id === decoded.variantId);
          if (v) setActiveVariant(v);
        }
        if (decoded.trackId) {
          const track = DEFAULT_TRACKS.find(t => t.id === decoded.trackId);
          if (track) {
            setSelectedTrackId(track.id);
            setAudioSrc(track.url);
          }
        }
        setStep(4); // GO TO VIEW MODE
      } catch (e) {
        console.error("Failed to parse shared data", e);
      }
    }
  }, []);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // HANDLE MIXTAPE IMPORT (.json / .tape)
    if (file.name.endsWith('.json') || file.name.endsWith('.tape')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const data = JSON.parse(event.target.result);
          // Hydrate State
          if (data.title) setMixtapeTitle(data.title);
          if (data.message) setMessage(data.message);
          if (data.bg) setBgTheme(data.bg);
          // Restore variant
          if (data.variant) {
            // Check if it's a preset or custom
            const preset = CASSETTE_VARIANTS.find(v => v.id === data.variant.id);
            if (preset) {
              setActiveVariant(preset);
            } else if (data.variant.type === 'custom') {
              setActiveVariant(data.variant);
            }
          }
          // Restore Audio
          if (data.audio) {
            setAudioSrc(data.audio); // Base64 works as src directly
            setAudioBase64(data.audio);
            setSelectedTrackId(null);
            // Slight delay to allow render before play
            setTimeout(() => setIsPlaying(true), 800);
          } else if (data.trackId) {
            const track = DEFAULT_TRACKS.find(t => t.id === data.trackId);
            if (track) {
              setSelectedTrackId(track.id);
              setAudioSrc(track.url);
            }
          }
          // Go to step 1
          setStep(1);
          alert("Mixtape loaded successfully!");
        } catch (err) {
          console.error("Invalid mixtape file", err);
          alert("Could not load mixtape.");
        }
      };
      reader.readAsText(file);
      return;
    }

    // HANDLE IMAGE UPLOAD
    if (file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const customVariant = {
          id: 'custom-' + Date.now(),
          name: 'My Design',
          type: 'custom',
          customImage: event.target.result,
          color: '#333'
        };
        setActiveVariant(customVariant);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Playback failed", e);
          setIsPlaying(false);
        });
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const handleAudioUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Create Blob URL for immediate playback
      const url = URL.createObjectURL(file);
      setAudioSrc(url);
      setSelectedTrackId(null);

      // Also read as Base64 for Export
      const reader = new FileReader();
      reader.onload = (evt) => {
        setAudioBase64(evt.target.result);
      };
      reader.readAsDataURL(file);

      setIsPlaying(false); // Stop current playback
      // Optional: Auto-play when loaded?
      // setTimeout(() => setIsPlaying(true), 500); 
    }
  };

  const handleTrackSelect = (track) => {
    setSelectedTrackId(track.id);
    setAudioSrc(track.url);
    setAudioBase64(null); // Clear custom audio data
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (!audioSrc) {
      // If no music, prompt upload OR show warning
      alert("Please select a track or upload music!");
      return;
    }
    setIsPlaying(!isPlaying);
  };



  const copyLink = () => {
    // Lite Export (No Audio, No Custom Images base64 if too large)
    // For URL sharing, we stick to presets and text
    const payload = {
      title: mixtapeTitle,
      message: message,
      bgIndex: BACKGROUNDS.findIndex(b => b.name === bgTheme.name),
      variantId: activeVariant.id,
      trackId: selectedTrackId // Share the music selection too!
    };

    // Simple Base64 encode
    const str = btoa(JSON.stringify(payload));
    const url = `${window.location.origin}${window.location.pathname}?data=${str}`;

    // Sync State & Ref
    setGeneratedLink(url);
    shareLinkRef.current = url;

    // Open Modal
    setShowShareModal(true);
  };

  const [isUploading, setIsUploading] = useState(false);

  const handleShare = async () => {
    // If we have custom audio (Blob URL but no trackId), we MUST upload to Supabase to share via link.
    // If it's a default track, we can just use the standard copyLink (URL params).
    const needsCloud = !selectedTrackId && audioSrc;

    if (!needsCloud) {
      copyLink();
      return;
    }

    setIsUploading(true);
    try {
      let publicAudioUrl = null;

      // 1. Upload Audio if it is a Blob (custom upload)
      if (audioSrc && audioSrc.startsWith('blob:')) {
        const response = await fetch(audioSrc);
        const audioBlob = await response.blob();
        const fileName = `music-${Date.now()}.mp3`;

        const { error: uploadError } = await supabase.storage
          .from('mixtapes')
          .upload(fileName, audioBlob);

        if (uploadError) throw uploadError;

        const { data: publicUrlData } = supabase.storage
          .from('mixtapes')
          .getPublicUrl(fileName);

        publicAudioUrl = publicUrlData.publicUrl;
      }

      // 2. Insert Record
      const { data, error } = await supabase
        .from('cassettes')
        .insert([
          {
            title: mixtapeTitle,
            message: message,
            bg_index: BACKGROUNDS.findIndex(b => b.name === bgTheme.name),
            variant_id: activeVariant.id,
            track_url: publicAudioUrl,
            custom_image_base64: activeVariant.type === 'custom' ? activeVariant.customImage : ''
          }
        ])
        .select()
        .single();

      if (error) throw error;

      const shareUrl = `${window.location.origin}${window.location.pathname}?id=${data.id}`;
      // Sync State & Ref
      setGeneratedLink(shareUrl);
      shareLinkRef.current = shareUrl;

      // Open Modal (User must manually copy/share)
      setShowShareModal(true);

    } catch (err) {
      console.error("Upload failed:", err);
      alert(`Failed to share mixtape. Error: ${err.message || "Unknown Error"}`);
    } finally {
      setIsUploading(false);
    }
  };

  const copyToClipboard = async () => {
    const linkToCopy = shareLinkRef.current || generatedLink;
    if (!linkToCopy) {
      alert("No link to copy! Please try generating again.");
      return;
    }

    try {
      await navigator.clipboard.writeText(linkToCopy);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    } catch (err) {
      // Robust Fallback
      const textArea = document.createElement("textarea");
      textArea.value = linkToCopy;
      textArea.style.position = "fixed";
      textArea.style.left = "-9999px"; // Hide visually but keep in DOM
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2000);
      } catch (fallbackErr) {
        alert('Manual copy failed. Link: ' + linkToCopy);
      }
      document.body.removeChild(textArea);
    }
  };

  const shareNative = () => {
    const linkToShare = shareLinkRef.current || generatedLink;
    if (navigator.share && linkToShare) {
      navigator.share({
        title: 'Mixtape Co.',
        text: 'A mixtape just for you.',
        url: linkToShare,
      }).catch(console.error);
    }
  };

  return (
    <div
      className="min-h-screen w-full transition-colors duration-700 ease-in-out flex flex-col items-center justify-center py-12 px-4 overflow-hidden relative"
      style={{
        backgroundColor: bgTheme.value,
        color: bgTheme.text,
        fontFamily: FONTS.serif
      }}
    >
      {/* Hidden Audio Element */}
      <audio
        ref={audioRef}
        src={audioSrc}
        onEnded={() => setIsPlaying(false)}
        loop
      />

      {/* Background Texture (Fine Grain) */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.07] z-0"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.5' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}>
      </div>

      <main className="relative z-10 w-full max-w-2xl mx-auto space-y-10">

        {/* Header Quote */}
        <div className="text-center opacity-30 hover:opacity-60 transition-opacity duration-500">
          <h1 className="text-[10px] font-serif italic tracking-widest">
            "send a little music to someone you love"
          </h1>
        </div>

        <div className="h-2 md:h-4"></div>

        {/* Cassette Display */}
        <section className="relative">
          <CassetteTape
            variant={activeVariant}
            title={mixtapeTitle}
            isPlaying={isPlaying}
            onClick={togglePlay}
          />
        </section>

        {/* Controls */}
        <div className="bg-white/40 backdrop-blur-md rounded-3xl p-6 md:p-8 shadow-sm border border-white/50 transition-all duration-300">

          {step === 1 && (
            <div className="space-y-8 animate-fadeIn">

              {/* Title Input */}
              <div className="text-center space-y-2">
                <input
                  type="text"
                  value={mixtapeTitle}
                  onChange={(e) => setMixtapeTitle(e.target.value.slice(0, 18))}
                  placeholder="ENTER TITLE"
                  disabled={activeVariant.type === 'custom'}
                  className="w-full bg-transparent border-b border-current/20 text-center text-xl md:text-2xl font-mono focus:outline-none focus:border-current/60 py-2 transition-colors placeholder:opacity-30 uppercase disabled:opacity-20"
                />
                {!audioSrc && (
                  <div className="text-[10px] font-sans tracking-widest opacity-50 animate-pulse cursor-pointer">
                    [ SELECT MUSIC BELOW ]
                  </div>
                )}
              </div>

              {/* CONTROLS GRID */}
              <div className="space-y-8">

                {/* Music Selector */}
                <div className="space-y-4">
                  <h3 className="text-center font-serif italic text-lg opacity-60">music</h3>
                  <div className="flex flex-wrap justify-center gap-3 px-2">

                    {/* Default Tracks */}
                    {DEFAULT_TRACKS.map(track => (
                      <button
                        key={track.id}
                        onClick={() => handleTrackSelect(track)}
                        className={`group flex items-center space-x-2 pl-3 pr-4 py-1.5 rounded-full border transition-all duration-300 ${selectedTrackId === track.id ? 'bg-black text-white border-black shadow-md scale-105' : 'border-current/20 hover:bg-white/40 hover:border-current/40'}`}
                      >
                        <span className={`w-2 h-2 rounded-full ${selectedTrackId === track.id ? 'bg-green-400 animate-pulse' : 'bg-current opacity-30 group-hover:opacity-60'}`} />
                        <span className="text-xs tracking-wider uppercase font-sans">{track.name}</span>
                      </button>
                    ))}

                    {/* Divider */}
                    <div className="w-px h-6 bg-current/10 mx-2 self-center hidden md:block"></div>

                    {/* Upload Custom */}
                    <button
                      onClick={() => audioInputRef.current.click()}
                      className={`group flex items-center space-x-2 pl-3 pr-4 py-1.5 rounded-full border border-dashed transition-all duration-300 ${!selectedTrackId && audioSrc ? 'bg-white text-black border-black shadow-md' : 'border-current/30 hover:bg-white/40'}`}
                    >
                      <Plus size={12} className={`${!selectedTrackId && audioSrc ? 'opacity-100' : 'opacity-50'} group-hover:scale-110 transition-transform`} />
                      <span className="text-xs tracking-wider uppercase font-sans">Upload MP3</span>
                    </button>
                    <input
                      type="file"
                      ref={audioInputRef}
                      onChange={handleAudioUpload}
                      accept="audio/*"
                      className="hidden"
                    />
                  </div>

                  {/* Now Playing Indicator (Subtle) */}
                </div>


                {/* Now Playing Indicator (Separated) */}
                {step === 1 && audioSrc && (
                  <div className="flex justify-center -my-2 py-2 relative z-10">
                    <button onClick={togglePlay} className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] opacity-80 hover:opacity-100 bg-white/60 hover:bg-white/80 px-3 py-1.5 rounded-full backdrop-blur-md shadow-sm border border-white/20 transition-all cursor-pointer">
                      <span className={`w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)] ${isPlaying ? 'animate-pulse' : 'opacity-40'}`}></span>
                      {selectedTrackId ? 'Now Playing: ' + DEFAULT_TRACKS.find(t => t.id === selectedTrackId)?.name : 'Custom Track Loaded'}
                    </button>
                  </div>
                )}

                {/* Cassette Selector */}
                <div className="space-y-4">
                  <h3 className="text-center font-serif italic text-lg opacity-60">cassette</h3>
                  <div className="flex flex-wrap justify-center items-center gap-3 px-2">

                    {/* Add Music & Upload Design */}
                    <div className="flex gap-2">
                      {/* Upload Design (or Import Mixtape) */}
                      <div className="relative">
                        {/* Accepts images OR .tape/.json files */}
                        <input
                          type="file"
                          ref={fileInputRef}
                          onChange={handleFileUpload}
                          accept="image/*, .svg, .json, .tape"
                          className="hidden"
                        />
                        <button
                          onClick={() => fileInputRef.current.click()}
                          className="w-8 h-8 rounded-full border border-dashed border-current/40 hover:border-current hover:bg-white/20 transition-all flex items-center justify-center group"
                          title="Upload Design / Import Tape"
                        >
                          <Plus size={14} className="opacity-60 group-hover:scale-110 transition-transform" />
                        </button>
                      </div>
                    </div>

                    {/* Presets */}
                    {CASSETTE_VARIANTS.map((v) => (
                      <button
                        key={v.id}
                        onClick={() => setActiveVariant(v)}
                        className={`relative w-8 h-8 rounded-full overflow-hidden transition-all duration-300 shadow-sm bg-white ${activeVariant.id === v.id ? 'scale-125 ring-1 ring-offset-2 ring-offset-transparent ring-current shadow-md' : 'hover:scale-110 opacity-80 hover:opacity-100'}`}
                        title={v.name}
                      >
                        <div className="w-full h-full bg-cover bg-center absolute inset-0 blur-sm scale-150" style={{
                          backgroundImage: v.type === 'split'
                            ? `linear-gradient(135deg, ${v.left} 50%, ${v.right} 50%)`
                            : v.type === 'image' || v.type === 'custom'
                              ? `url('${v.customImage || v.src}')`
                              : ''
                          , backgroundColor: v.body
                        }} />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Background Selector */}
                <div className="space-y-4">
                  <h3 className="text-center font-serif italic text-lg opacity-60">background</h3>
                  <div className="flex flex-wrap justify-center gap-3">
                    {BACKGROUNDS.map((bg) => (
                      <button
                        key={bg.name}
                        onClick={() => setBgTheme(bg)}
                        className={`w-8 h-8 rounded-full border border-black/5 transition-transform ${bgTheme.name === bg.name ? 'scale-125 ring-1 ring-current ring-offset-2 ring-offset-transparent' : 'hover:scale-110 opacity-80 hover:opacity-100'}`}
                        style={{ backgroundColor: bg.value }}
                        title={bg.name}
                      />
                    ))}
                  </div>
                </div>

              </div>


              <div className="flex justify-center pt-2">
                <button
                  onClick={() => setStep(2)}
                  className="flex items-center space-x-2 px-8 py-3 bg-black/80 hover:bg-black text-white rounded-full transition-all font-sans text-sm tracking-wider shadow-lg transform active:scale-95"
                >
                  <span>Write Note</span>
                  <Type size={14} />
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6 animate-fadeIn">
              <div className="flex justify-between items-center">
                <h3 className="font-serif italic text-lg">Liner Notes</h3>
                <button onClick={() => setStep(1)} className="text-xs underline opacity-60">Back</button>
              </div>

              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write a message to your friend..."
                className="w-full h-32 bg-white/30 border border-current/10 rounded-lg p-4 font-mono text-sm focus:outline-none focus:ring-1 focus:ring-current/50 resize-none"
              />

              <div className="flex justify-center">
                <button
                  onClick={() => setStep(3)}
                  className="flex items-center space-x-2 px-8 py-3 bg-black/80 hover:bg-black text-white rounded-full transition-all font-sans text-sm tracking-wider shadow-lg transform active:scale-95"
                >
                  <span>Finish</span>
                  <Check size={14} />
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8 animate-fadeIn text-center">
              <div className="space-y-2">
                <h3 className="font-serif italic text-2xl">Ready to Share</h3>
                <p className="text-sm opacity-60 max-w-xs mx-auto">Send the link to a friend to play your mixtape.</p>
              </div>

              <div className="flex flex-col gap-4 max-w-xs mx-auto">
                {/* Primary Action: Cloud/Link Share */}
                <button
                  onClick={handleShare}
                  disabled={isUploading}
                  className="w-full flex items-center justify-center space-x-2 px-6 py-4 bg-black/80 hover:bg-black text-white rounded-xl transition-all font-sans text-sm tracking-widest shadow-lg transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <div className="flex flex-col items-center leading-tight">
                    <span className="font-bold flex items-center gap-2">
                      {isUploading ? 'SAVING...' : 'COPY LINK TO SHARE'} <Share2 size={14} />
                    </span>
                    <span className="text-[10px] opacity-60 normal-case font-normal">
                      {isUploading ? 'Uploading to cloud...' : audioSrc ? '(Includes Music & Art)' : '(Visual Only)'}
                    </span>
                  </div>
                </button>

                <button onClick={() => setStep(2)} className="text-xs underline opacity-40 hover:opacity-100 pt-2">Back to Edit</button>
              </div>
            </div>
          )}
          {step === 4 && (
            <div className="space-y-8 animate-fadeIn">
              <div className="text-center space-y-4">

                {/* Audio Indicator for View Mode */}
                {audioSrc && (
                  <div className="flex justify-center pb-4">
                    <button onClick={togglePlay} className="flex items-center gap-2 text-[9px] uppercase tracking-[0.2em] opacity-80 hover:opacity-100 bg-white/60 hover:bg-white/80 px-3 py-1.5 rounded-full backdrop-blur-md shadow-sm border border-white/20 transition-all cursor-pointer">
                      <span className={`w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)] ${isPlaying ? 'animate-pulse' : 'opacity-40'}`}></span>
                      {selectedTrackId ? DEFAULT_TRACKS.find(t => t.id === selectedTrackId)?.name : 'Custom Track'}
                    </button>
                  </div>
                )}

                {/* Read-Only Title */}
                <div className="space-y-1">
                  <h2 className="text-sm font-sans tracking-[0.2em] opacity-40 uppercase">Mixtape For You</h2>
                  <h1 className="text-3xl md:text-5xl font-serif italic text-current drop-shadow-sm">
                    {mixtapeTitle || "Untitled Tape"}
                  </h1>
                </div>

                {/* Play Hint */}
                {!isPlaying && (
                  <div className="flex justify-center">
                    <button onClick={togglePlay} className="flex items-center space-x-2 bg-black text-white px-6 py-2 rounded-full text-xs tracking-widest hover:scale-105 transition-transform">
                      <Play size={10} fill="currentColor" /> <span>PLAY TAPE</span>
                    </button>
                  </div>
                )}

                {/* The Note */}
                <div className="bg-white/60 p-6 md:p-8 rounded-xl border border-current/10 shadow-sm relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-current/20 to-transparent opacity-50"></div>
                  <p className="font-handwriting text-lg md:text-xl leading-relaxed opacity-90 whitespace-pre-wrap font-serif italic text-[#1a1a1a]">
                    "{message || "Enjoy the music..."}"
                  </p>
                  <div className="mt-4 text-[10px] opacity-40 font-sans tracking-widest uppercase flex justify-center items-center gap-2 text-black">
                    <span>— SENT VIA MIXTAPE CO.</span>
                  </div>
                </div>

                {/* Reset Action */}
                <div className="pt-8 border-t border-current/10">
                  <button
                    onClick={() => window.location.href = '/'}
                    className="text-xs tracking-widest border-b border-transparent hover:border-current opacity-40 hover:opacity-100 transition-all pb-1"
                  >
                    CREATE YOUR OWN MIXTAPE
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>

        <footer className="text-center pb-8 hover:opacity-80 transition-opacity space-y-2">
          <div className="opacity-30 text-[10px] font-serif italic tracking-widest">
            made with love & analog warmth
          </div>
          <div className="opacity-20 text-[10px] font-sans tracking-[0.2em]">
            MIXTAPE CO.
          </div>
        </footer>
      </main>

      {/* SUCCESS SHARE MODAL */}
      {showShareModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-[#f0f0f0] text-black w-full max-w-sm rounded-[32px] p-6 shadow-2xl space-y-6 relative overflow-hidden border border-white/20">
            {/* Header */}
            <div className="text-center space-y-1">
              <div className="flex justify-center mb-2">
                <div className="bg-green-100 p-3 rounded-full">
                  <Check size={24} className="text-green-600" />
                </div>
              </div>
              <h2 className="text-xl font-serif italic">Mixtape Saved!</h2>
              <p className="text-xs opacity-60 font-sans tracking-wide">Your tape is stored in the cloud.</p>
            </div>

            {/* Link Box */}
            <div className="bg-white p-3 rounded-xl border border-black/5 flex items-center gap-2">
              <LinkIcon size={14} className="opacity-40 shrink-0" />
              <input
                readOnly
                value={generatedLink}
                className="bg-transparent text-xs font-mono w-full focus:outline-none opacity-80 truncate text-black placeholder:text-gray-400"
                onClick={(e) => e.target.select()}
                placeholder="Generating link..."
              />
              <button
                onClick={copyToClipboard}
                className="p-2 -mr-1 hover:bg-black/5 rounded-full transition-colors active:scale-95 text-black/60 hover:text-black"
                title="Copy Link"
              >
                <Copy size={16} />
              </button>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              <button
                onClick={copyToClipboard}
                className="w-full flex items-center justify-center gap-2 bg-black text-white py-3 rounded-xl hover:bg-black/80 transition-all active:scale-95"
              >
                <div className="flex flex-col items-center leading-none">
                  <span className="text-sm font-bold tracking-widest uppercase">Copy Link</span>
                </div>
              </button>

              {/* Native Share (Mobile) */}
              {navigator.share && (
                <button
                  onClick={shareNative}
                  className="w-full flex items-center justify-center gap-2 bg-white border border-black/10 py-3 rounded-xl hover:bg-gray-50 transition-all active:scale-95"
                >
                  <Share2 size={16} />
                  <span className="text-xs font-bold tracking-widest uppercase">Share via...</span>
                </button>
              )}
            </div>

            {/* Close */}
            <button
              onClick={() => setShowShareModal(false)}
              className="absolute top-4 right-4 p-2 opacity-30 hover:opacity-100 hover:bg-black/5 rounded-full transition-all"
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* COPIED TOAST */}
      {showToast && (
        <div className="fixed bottom-12 left-1/2 -translate-x-1/2 bg-black/90 text-white px-6 py-3 rounded-full shadow-2xl flex items-center space-x-2 z-[60] animate-bounce-short backdrop-blur-md">
          <Check size={14} className="text-green-400" />
          <span className="text-[10px] font-bold tracking-widest">COPIED TO CLIPBOARD</span>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.4s ease-out forwards; }
        @keyframes bounce-short {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        .animate-bounce-short { animation: bounce-short 0.5s ease-in-out; }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 4s linear infinite;
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        /* Dynamic Scrollbar Injection */
        ::-webkit-scrollbar { width: 10px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb {
          background-color: ${bgTheme.scrollbar || 'rgba(0,0,0,0.2)'};
          border-radius: 999px;
          border: 2px solid transparent;
          background-clip: content-box;
          transition: background-color 0.5s ease;
        }
        ::-webkit-scrollbar-thumb:hover {
          background-color: ${bgTheme.scrollbar ? bgTheme.scrollbar + 'dd' : 'rgba(0,0,0,0.4)'};
        }
      `}</style>
    </div>
  );
}

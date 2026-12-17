/**
 * ============================================================================
 * EJAS PORTFOLIO — EASY PROJECT & CONTACT CONFIGURATION
 * ============================================================================
 * How to replace placeholders with your real work:
 *
 * 1. IMAGES:
 *    - Drop your project cover images into `assets/images/`
 *      (e.g., `assets/images/my-reel-cover.jpg`).
 *    - Update the `thumbnail` field below with that relative path.
 *
 * 2. VIDEOS (Optional per project):
 *    - Local MP4/WebM: Put your video in `assets/videos/` and set:
 *      videoUrl: "assets/videos/my-edit.mp4"
 *    - YouTube link: Paste any normal YouTube or Shorts URL, e.g.:
 *      videoUrl: "https://www.youtube.com/watch?v=YOUR_VIDEO_ID"
 *    - Vimeo link: Paste any Vimeo URL, e.g.:
 *      videoUrl: "https://vimeo.com/YOUR_VIDEO_ID"
 *    - Image-only graphic design project: Leave `videoUrl: ""` (empty string).
 *
 * 3. CATEGORIES (Must match one of these 4 exact values for filtering):
 *    - "Video Editing"
 *    - "Color Grading"
 *    - "Graphic Design"
 *    - "Motion Graphics"
 *
 * 4. GRID SIZE (`layout` option for desktop asymmetric editorial grid):
 *    - "wide"     -> Spans 6 of 12 columns (featured showcase frame)
 *    - "standard" -> Spans 3 of 12 columns (compact editorial frame)
 *    - "half"     -> Spans 6 of 12 columns
 * ============================================================================
 */

window.PORTFOLIO_CONFIG = {
  profile: {
    brandName: "EJAS",
    fullName: "Muhammed Ejas Aslam KT",
    role: "Video Editor & Graphic Designer",
    speciality: "Video Editing",
    experience: "Beginner",
    location: "Kerala, India",
    // Replace these placeholder contact details with your real links:
    email: "ejas.aslam@example.com",
    instagramHandle: "@ejas.creative",
    instagramUrl: "https://instagram.com/",
    behanceHandle: "behance.net/ejasaslam",
    behanceUrl: "https://www.behance.net/"
  },

  projects: [
    {
      id: "monsoon-drift",
      title: "Monsoon Drift — Short Film Cut",
      category: "Video Editing",
      year: "2026",
      layout: "wide",
      thumbnail: "assets/images/project-kerala-film.jpg",
      // Replace with your local .mp4 path (e.g. "assets/videos/monsoon-drift.mp4") or YouTube/Vimeo link
      videoUrl: "",
      hoverVideoUrl: "",
      tools: ["Adobe Premiere Pro", "Adobe After Effects"],
      duration: "02:14",
      summary:
        "An atmospheric narrative montage capturing Kerala's monsoon twilight. Built around rhythmic J-cuts, ambient sound layering, and deliberate slow-burn pacing to transform raw handheld footage into a cohesive visual story."
    },
    {
      id: "ridge-horizon",
      title: "Solitude Above Clouds",
      category: "Video Editing",
      year: "2026",
      layout: "standard",
      thumbnail: "assets/images/project-video-edit.jpg",
      videoUrl: "",
      hoverVideoUrl: "",
      tools: ["Adobe Premiere Pro"],
      duration: "01:08",
      summary:
        "Travel & adventure reel driven by speed-ramping, match-cut transitions, and cinematic sound design synchronized to minimal percussion."
    },
    {
      id: "obsidian-monolith",
      title: "Monolith Editorial Identity",
      category: "Graphic Design",
      year: "2026",
      layout: "standard",
      thumbnail: "assets/images/project-graphic-design.jpg",
      videoUrl: "",
      hoverVideoUrl: "",
      tools: ["Graphic Design", "Typography"],
      duration: "Print & Digital",
      summary:
        "Minimalist dark-mode poster series and brand stationery concept exploring stark Swiss typographic hierarchy, negative space, and tactile monochrome contrast."
    },
    {
      id: "nightfall-gt",
      title: "Nightfall GT — Commercial Grade",
      category: "Color Grading",
      year: "2026",
      layout: "standard",
      thumbnail: "assets/images/project-color-grade.jpg",
      videoUrl: "",
      hoverVideoUrl: "",
      tools: ["Adobe Premiere Pro (Lumetri)", "After Effects"],
      duration: "00:45",
      summary:
        "Mood-driven automotive color grade balancing wet asphalt speculars with warm tungsten street reflections against deep cyan-slate shadows for a commercial look."
    },
    {
      id: "kinetic-prism",
      title: "Prism — Title Sequence Study",
      category: "Motion Graphics",
      year: "2026",
      layout: "wide",
      thumbnail: "assets/images/project-motion-graphics.jpg",
      videoUrl: "",
      hoverVideoUrl: "",
      tools: ["Adobe After Effects"],
      duration: "00:32",
      summary:
        "Abstract 3D-inspired motion study combining custom easing curves, refractive light streaks, and minimalist typographic reveals designed for modern film intros."
    },
    {
      id: "amber-dusk-lut",
      title: "Amber Dusk — Tone & Skin Study",
      category: "Color Grading",
      year: "2026",
      layout: "standard",
      thumbnail: "assets/images/project-tone-study.jpg",
      videoUrl: "",
      hoverVideoUrl: "",
      tools: ["Adobe Premiere Pro"],
      duration: "Color Study",
      summary:
        "Studio portrait color grading exploration preserving natural skin tones under dramatic chiaroscuro lighting with a custom warm-amber highlight roll-off."
    }
  ]
};

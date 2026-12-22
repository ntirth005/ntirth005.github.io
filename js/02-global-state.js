/* =======================================================================
   2. GLOBAL STATE
   ======================================================================= */
let activeTileId = null;
let isAnimating = false;
const DEPTH_MODES = [
  { label: "High", tilt: 7.5 },
  { label: "Subtle", tilt: 3.5 },
  { label: "Off", tilt: 0 }
];
let depthModeIdx = 0;

let openCoreId = null; // null = all minimized initially
let openVibeId = null; // null = all minimized initially
let selectedJourneyIndex = 0;
let activeCoreCategory = "All";
let stageWireframe = false;
let resumeFocusMode = false;
let ghostMap = new Map();
let active3DStage = null;

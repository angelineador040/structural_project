// Each formula item stores a `latex` string that gets rendered to an SVG image.
const foldersData = {
  deflection: {
    title: "Deflection",
    breadcrumb: "Deflection",
    blurb: "Area-moment, double integration, superposition, and standard beam cases.",
    theme: {
      id: "Def.01",
      tabBg: "bg-primary-fixed",
      tabText: "text-on-primary-fixed",
      iconBg: "bg-primary-fixed",
      iconText: "text-on-primary-fixed",
      glow: "bg-primary-fixed/40",
      accent: "text-primary",
      hover: "group-hover:text-primary",
      materialIcon: "straighten"
    },
    items: [
      {
        title: "Area-Moment Method",
        type: "Moment-Area Theorems",
        latex: "\\theta_{B/A}=\\int_A^B \\frac{M}{EI}\\,dx \\qquad t_{B/A}=A_{M/EI}\\,\\bar{x}_B",
        desc: "Theorem 1: the change in slope between A and B equals the area of the M/EI diagram. Theorem 2: the tangential deviation of B from the tangent at A equals the first moment of that area about B.",
        whenToUse: "Beams with piecewise-constant EI and simple M/EI shapes such as rectangles, triangles, and parabolas."
      },
      {
        title: "Double Integration Method",
        type: "Elastic Curve",
        latex: "EI\\,\\frac{d^2y}{dx^2}=M \\qquad \\theta(x)=\\int\\frac{M}{EI}\\,dx+C_1 \\qquad y(x)=\\int\\!\\!\\int\\frac{M}{EI}\\,dx\\,dx+C_1x+C_2",
        desc: "The curvature of the elastic curve is M/EI. Integrate once for slope and twice for deflection, then solve the constants C₁ and C₂ from boundary and continuity conditions.",
        whenToUse: "When M(x) can be written as one continuous function over the whole beam."
      },
      {
        title: "Superposition Method",
        type: "Moment",
        latex: "(FEM)'_{AB} = \\frac{3PL}{16} \\\\[0.5em] (FEM)'_{AB} = (\\frac{P}{L^2})(b^2a+\\frac{a^2b}{2}) \\\\[0.5em] (FEM)'_{AB} = \\frac{wL^2}{8}",
        desc: "For linear elastic beams with small deflections, the effects of individual loads add directly. Combine tabulated formulas using the correct signs and matching support conditions.",
        whenToUse: "Several loads act at once, or the beam can be split into standard cases."
      },
      {
        title: "Simply Supported Beam",
        type: "Standard Beam Cases",
        latex: "\\begin{gathered}\\small\\text{Midspan}\\\\[0.3em]\\delta_{\\max}=\\frac{PL^3}{48EI}\\\\[0.3em]M_{\\max}=\\frac{PL}{4}\\end{gathered} \\qquad \\begin{gathered}\\small\\text{Load @ Any Point}\\\\[0.3em]\\delta_{\\mathrm{mid}}=\\frac{Pb(3L^2-4b^2)}{48EI}\\\\[0.3em]\\delta_{\\max}=\\frac{Pb(L^2-b^2)^{3/2}}{9\\sqrt{3}\\,EIL}\\\\[0.3em]M_{\\max}=\\frac{Pab}{L}\\end{gathered} \\qquad \\begin{gathered}\\small\\text{Uniform Load}\\\\[0.3em]\\delta_{\\max}=\\frac{5wL^4}{384EI}\\\\[0.3em]M_{\\max}=\\frac{wL^2}{8}\\end{gathered}",
        desc: "Closed-form deflection and maximum moment formulas for a simply supported beam under a midspan point load, an eccentric point load (with b ≥ a), and a full-span uniform load. All assume constant EI and linear elastic behavior.",
        whenToUse: "Quick deflection and moment checks or superposition on simply supported beams."
      },
      {
        title: "Cantilever Beam",
        type: "Standard Beam Cases",
        latex: "\\begin{gathered}\\small\\text{P @ Free End}\\\\[0.3em]\\delta_{\\max}=\\frac{PL^3}{3EI}\\\\[0.3em]M_{\\max}=-PL\\end{gathered} \\qquad \\begin{gathered}\\small\\text{P In Beam}\\\\[0.3em]\\delta_{\\max}=\\frac{Pa^2(3L-a)}{6EI}\\\\[0.3em]M_{\\max}=-Pa\\end{gathered} \\qquad \\begin{gathered}\\small\\text{Uniform Load}\\\\[0.3em]\\delta_{\\max}=\\frac{wL^4}{8EI}\\\\[0.3em]M_{\\max}=-\\frac{wL^2}{2}\\end{gathered}",
        desc: "Closed-form free-end deflection and fixed-end maximum moment formulas for a cantilever beam under a free-end point load, a point load at distance a from the fixed support, and a full-span uniform load.",
        whenToUse: "Quick deflection and moment checks or superposition on cantilever beams."
      },
      {
        title: "Point Load",
        type: "Point Load Deflection",
        latex: "\\delta = \\frac{Pab}{6EIL}(L^2 - a^2 - b^2)",
        desc: "Deflection directly under a concentrated load P placed at distances a and b from the two supports of a simply supported beam.",
        mnemonic: "si *Pab* at *GEIL*, naglalove.",
        whenToUse: "Simply supported beam with a point load at any position along the span; when a = b = L/2 it reduces to PL³/(48EI)."
      },
      {
        title: "Point-Load Analogous",
        type: "Integration Technique",
        latex: "\\delta = \\int \\frac{Pa^2(3L-a)}{6EI}",
        desc: "An idealized representation of a force applied at a single, infinitesimally small location on a structural member. Here, the distributed load is treated as a series of tiny point loads (P = ydx) and integrated over the boundaries of the area to find the total deflection.",
        whenToUse: "Cantilever with a distributed load; convert the load area to a concentrated point load P = ydx, apply the point-load formula, and integrate over the boundaries of the area."
      }
    ]
  },

  loads: {
    title: "Loads & Combinations",
    breadcrumb: "Loads",
    blurb: "Live-load reduction, NSCP 2015 LRFD/ASD combinations, moving loads, and wind pressure.",
    theme: {
      id: "Load.02",
      tabBg: "bg-secondary-fixed",
      tabText: "text-on-secondary-fixed",
      iconBg: "bg-secondary-fixed",
      iconText: "text-on-secondary-fixed",
      glow: "bg-secondary-fixed/40",
      accent: "text-secondary",
      hover: "group-hover:text-secondary",
      materialIcon: "weight"
    },
    items: [
      {
        title: "Live-Load Reduction",
        type: "NSCP 2015 / ASCE 7",
        latex: "L=L_0\\left(0.25+\\frac{4.57}{\\sqrt{K_{LL}A_T}}\\right)",
        desc: "Reduces the design live load for members with large tributary areas. K_{LL} is the live-load element factor and A_{T} is the tributary area in m². The result is subject to the code's lower limits.",
        whenToUse: "Floor beams, columns, and foundations supporting large tributary areas; check the code minimum before using the reduced value."
      },
      {
        title: "Strength (LRFD) Combinations",
        type: "LRFD / Strength Design",
        latex: "U=1.2D+1.6L+0.5(L_r\\ \\mathrm{or}\\ R) \\qquad U=1.2D+1.0W+L+0.5(L_r\\ \\mathrm{or}\\ R) \\qquad U=0.9D+1.0W",
        desc: "Factored demand is compared with design strength φR_{n}. The full NSCP set also includes 1.4D, roof live, rain, and seismic combinations. The largest resulting effect governs.",
        whenToUse: "Ultimate strength design of concrete, steel, and foundations."
      },
      {
        title: "Service (ASD) Combinations",
        type: "ASD / Service Design",
        latex: "D \\qquad D+L \\qquad D+0.75L+0.45W \\qquad 0.6D+0.6W",
        desc: "Service loads are compared with allowable stresses. The combined wind term is 0.75(0.6W) = 0.45W, and 0.6D + 0.6W checks uplift and overturning. The full NSCP set also includes roof live, rain, and seismic terms.",
        whenToUse: "Allowable stress design of steel, timber, and foundations."
      },
      {
        title: "Velocity Pressure",
        type: "NSCP 2015 / ASCE 7 Wind",
        latex: "q_z = 0.613\\,K_z K_{zt} K_d V^2 \\;\\mathrm{(N/m^2)} \\qquad q_z = 0.00256\\,K_z K_{zt} K_d V^2 \\;\\mathrm{(lb/ft^2)}",
        desc: "Velocity pressure evaluated at height z. Use 0.613 with basic wind speed V in m/s (SI, N/m²), or 0.00256 with V in mph (US, lb/ft²). K_{z} is the exposure factor, K_{zt} is the topographic factor, and K_{d} is the wind directionality factor.",
        whenToUse: "First step in wind load analysis to convert basic wind speed into velocity pressure at a given height z."
      },
      {
        title: "Design Wind Pressure",
        type: "NSCP 2015 / ASCE 7 Wind",
        latex: "p = qGC_p - q_h(GC_{pi})",
        desc: "Combines external and internal wind pressures acting on a building surface. G is the gust-effect factor, C_{p} is the external pressure coefficient, and GC_{pi} is the internal pressure coefficient.",
        whenToUse: "Main wind-force-resisting systems (MWFRS) of rigid buildings of all heights."
      },
      {
        title: "Moving Loads — Absolute Maximum Moment",
        type: "Influence Lines",
        latex: "M_{max} = \\frac{(RL-P_sd)^2}{4RL} \\\\[0.5em] V_{max} = \\frac{RL-P_sd}{L}",
        desc: "The absolute maximum moment occurs under one wheel when the resultant and that wheel are equally spaced about midspan. For general truck or crane trains, use influence lines and place the load train accordingly.",
        whenToUse: "Bridge girders, crane rails, and other members subjected to moving wheel loads."
      }
    ]
  },

  momentDiagrams: {
    title: "Moment Diagrams by Parts",
    breadcrumb: "Moment Diagrams",
    blurb: "Draw each load's moment contribution separately, then superimpose simple shapes.",
    theme: {
      id: "MDP.03",
      tabBg: "bg-tertiary-fixed",
      tabText: "text-on-tertiary-fixed",
      iconBg: "bg-tertiary-fixed",
      iconText: "text-on-tertiary-fixed",
      glow: "bg-tertiary-fixed/40",
      accent: "text-tertiary",
      hover: "group-hover:text-tertiary",
      materialIcon: "stacked_line_chart"
    },
    items: [
      {
        title: "Moment Diagram by Parts — Principle",
        type: "Superposition Technique",
        latex: "M(x)=\\sum M(x)",
        desc: "Draw the moment contribution of each load separately from a common baseline, then add the ordinates. Each part becomes a rectangle, triangle, or parabola whose area and centroid are easy to find.",
        whenToUse: "Area-moment calculations and beams with several loads or overhangs."
      },
      {
        title: "Simple Beam — Point Load",
        type: "By Parts — Point Load",
        latex: "M_{\\max}=\\frac{Pab}{L} \\qquad M(x)=\\frac{Pb}{L}x \\quad (0\\le x\\le a)",
        desc: "The moment diagram is two straight lines meeting under the load. The left segment has slope Pb/L; the right segment has slope −Pa/L.",
        whenToUse: "Reaction and moment checks for a simply supported beam with a concentrated load."
      },
      {
        title: "Simple Beam — Uniform Load",
        type: "By Parts — Uniform Load",
        latex: "M(x)=\\frac{wL}{2}x-\\frac{wx^2}{2} \\qquad M_{\\max}=\\frac{wL^2}{8}",
        desc: "Shear varies linearly and moment varies parabolically. For a simply supported beam, the maximum moment occurs at midspan.",
        whenToUse: "Uniformly loaded floor beams and area-moment calculations."
      },
      {
        title: "Cantilever & Overhang",
        type: "By Parts — Cantilever",
        latex: "M=-Pa \\quad \\mathrm{(end\\ load)} \\qquad M_{\\max}=-\\frac{wL^2}{2} \\quad \\mathrm{(uniform\\ load)}",
        desc: "Hogging moments are negative under the adopted sign convention. Draw the cantilever contribution separately and superimpose it with the span moment.",
        whenToUse: "Cantilever beams, overhangs, and approximate analysis of continuous beams."
      }
    ]
  },

  stability: {
    title: "Stability",
    breadcrumb: "Stability",
    blurb: "Beams, frames, and trusses determinacy plus classification techniques.",
    theme: {
      id: "S&D.04",
      tabBg: "bg-surface-container-high",
      tabText: "text-on-surface",
      iconBg: "bg-surface-container-high",
      iconText: "text-on-surface",
      glow: "bg-surface-container-high/50",
      accent: "text-secondary-container",
      hover: "group-hover:text-secondary-container",
      materialIcon: "height"
    },
    items: [
      {
        title: "Determinacy & Stability",
        type: "Static Stability",
        latex: "R-3-s \\quad \\mathrm{(beam,\\ determinate)} \\qquad M+R-2J \\quad \\mathrm{(truss,\\ determinate)} \\qquad 3M+R-(3J+s) \\quad \\mathrm{(frame,\\ determinate)}",
        desc: "r is the number of reactions, m is the number of truss members, and j is the number of joints. Fewer than required means unstable; more means indeterminate. The arrangement must also be geometrically stable.",
        whenToUse: "Before force analysis to identify unstable or indeterminate systems."
      },
      {
        title: "Beams Technique",
        type: "Determinacy Check",
        latex: "SD:\\ r=3n \\qquad SI:\\ r>3n \\qquad US:\\ r<3n",
        desc: "Classify a beam by comparing r, the number of reaction components, with three times n, the number of members. Statically determinate (SD) at r = 3n, statically indeterminate (SI) at r > 3n, unstable at r < 3n.",
        whenToUse: "Quick classification of beam support conditions before force analysis."
      },
      {
        title: "Frames Technique",
        type: "Determinacy Check",
        latex: "3N_{LOOP}-s",
        desc: "Frames use the loop method. N_{LOOP} is the number of independent loops (closed panels), and s accounts for internal releases such as hinges. Compare 3N_{LOOP} − s with the number of reactions to classify the frame.",
        whenToUse: "Frames with one or more closed panels; a loop count is more reliable than counting joints and members."
      },
      {
        title: "Trusses Technique",
        type: "Determinacy Check",
        latex: "SD:\\ m+r=2j \\qquad SI:\\ m+r>2j \\qquad US:\\ m+r<2j",
        desc: "m members, r reactions, j joints. Statically determinate (SD) at m + r = 2j, statically indeterminate (SI) when m + r > 2j, unstable when m + r < 2j. The count is necessary but not sufficient — verify there are no internal mechanisms such as a rectangular panel without a diagonal.",
        whenToUse: "First step in truss analysis."
      }
    ]
  },

  tributaryArea: {
    title: "Tributary Area",
    breadcrumb: "Tributary Area",
    blurb: "Equivalent uniform beam loads from one-way and two-way slab tributary areas.",
    theme: {
      id: "TA.06",
      tabBg: "bg-secondary-fixed",
      tabText: "text-on-secondary-fixed",
      iconBg: "bg-secondary-fixed",
      iconText: "text-on-secondary-fixed",
      glow: "bg-secondary-fixed/40",
      accent: "text-secondary",
      hover: "group-hover:text-secondary",
      materialIcon: "grid_view"
    },
    items: [
      {
        title: "One-Way Slab",
        type: "Slab Load Distribution",
        latex: "w_u = q_u\\left(\\frac{S_1}{2} + \\frac{S_2}{2}\\right)",
        desc: "Transfers slab load in one direction to the supporting beams along the long span. q_{u} is the factored floor pressure, and S_{1}, S_{2} are the adjacent short-span slab widths on each side of the beam (use only S_{1}/2 for an edge beam).",
        whenToUse: "Slabs with long-to-short span ratio L/S ≥ 2, or slabs supported only on two opposite sides."
      },
      {
        title: "Two-Way Slab",
        type: "Equivalent Uniform Load",
        latex: "w_u = \\frac{qS}{3}\\ \\mathrm{(triangular)} \\qquad w_u = \\frac{qS}{3}\\left(\\frac{3 - m^2}{2}\\right)\\ \\mathrm{(trapezoidal)} \\qquad m = \\frac{S}{L}",
        desc: "Converts triangular (short-span beam) and trapezoidal (long-span beam) two-way slab tributary loads into equivalent uniform line loads w_{u}. Here q is the floor pressure, S is the short span, L is the long span, and m = S/L.",
        whenToUse: "Slabs supported on all four sides with L/S < 2; double the formula if identical slabs frame into both sides of an interior beam."
      }
    ]
  },

  trusses: {
    title: "Trusses",
    breadcrumb: "Trusses",
    blurb: "Method of joints, method of sections, zero-force members, and truss determinacy.",
    theme: {
      id: "Truss.05",
      tabBg: "bg-primary-fixed",
      tabText: "text-on-primary-fixed",
      iconBg: "bg-primary-fixed",
      iconText: "text-on-primary-fixed",
      glow: "bg-primary-fixed/40",
      accent: "text-primary",
      hover: "group-hover:text-primary",
      materialIcon: "change_history"
    },
    items: [
      {
        title: "Method of Joints",
        type: "Joint Equilibrium",
        latex: "\\sum F_x=0 \\qquad \\sum F_y=0",
        desc: "Members are two-force members, so forces act along their axes. Start at a support or joint with at most two unknown member forces, then work through the truss.",
        whenToUse: "Finding every member force in a simple truss."
      },
      {
        title: "Method of Sections",
        type: "Section Equilibrium",
        latex: "\\sum F_x=0 \\qquad \\sum F_y=0 \\qquad \\sum M=0",
        desc: "Pass a cutting plane through the truss and analyze either free body. The three equilibrium equations solve up to three unknown member forces directly.",
        whenToUse: "When only a few member forces are needed or the joint method becomes tedious."
      },
      {
        title: "Zero-Force Members",
        type: "Shortcut Rules",
        latex: "\\mathrm{unloaded\\ joint:}\\ F_1=F_2=0 \\qquad \\mathrm{collinear:}\\ F_3=0",
        desc: "At an unloaded two-member joint, both members are zero-force if they are non-collinear. At a three-member joint with two collinear members, the third member is zero-force.",
        whenToUse: "Simplify the truss before joint or section analysis."
      },
    ]
  }
};

// Short labels for the modal thumbnail pills
const shortTitles = {
  "Area-Moment Method": "Area-Moment",
  "Double Integration Method": "Double Integration",
  "Superposition Method": "Superposition",
  "Simply Supported Beam": "Simply Supported",
  "Cantilever Beam": "Cantilever",
  "Point Load": "PL",
  "Point-Load Analogous": "PLA",
  "Live-Load Reduction": "Live Load",
  "Strength (LRFD) Combinations": "LRFD",
  "Service (ASD) Combinations": "ASD",
  "Moving Loads — Absolute Maximum Moment": "Moving Loads",
  "Velocity Pressure": "Wind Velocity",
  "Design Wind Pressure": "Wind Pressure",
  "Moment Diagram by Parts — Principle": "Principle",
  "Simple Beam — Point Load": "Point Load",
  "Simple Beam — Uniform Load": "Uniform Load",
  "Cantilever & Overhang": "Cantilever",
  "Determinacy & Stability": "Determinacy",
  "Beams Technique": "Beams",
  "Frames Technique": "Frames",
  "One-Way Slab": "One-Way",
  "Two-Way Slab": "Two-Way",
  "Trusses Technique": "Trusses",
  "Method of Joints": "Joints",
  "Method of Sections": "Sections",
  "Zero-Force Members": "Zero-Force"
};

/* =========================================================
   Build an SVG image URL from a LaTeX string
   ========================================================= */
const FORMULA_COLOR = "#a43073"; // primary
const MOBILE_FORMULA_QUERY = "(max-width: 767px)";
const FORMULA_MAX_HEIGHT_MOBILE = 460;
const FORMULA_MAX_SCALE_MOBILE = 1.8;
const FORMULA_MAX_SCALE_DESKTOP = 1.4;
const mobileFormulaMedia = window.matchMedia(MOBILE_FORMULA_QUERY);

function shouldStackFormula(latex) {
  return mobileFormulaMedia.matches && latex.includes("\\qquad");
}

function buildFormulaImage(latex, stacked = false) {
  let body = latex;

  // On phones, long formula rows get stacked instead of clipped.
  // `\qquad` is used in the data as the separator between cases.
  if (stacked && latex.includes("\\qquad")) {
    const rows = latex
      .split("\\qquad")
      .map((row) => row.trim())
      .filter(Boolean);
    body = `\\begin{gathered}${rows.join("\\\\")}\\end{gathered}`;
  } else if (body.includes("\\\\") && !body.includes("\\begin{")) {
    // Formulas written with explicit `\\` row breaks need a math environment
    // around them, otherwise the renderer rejects the line break.
    body = `\\begin{gathered}${body}\\end{gathered}`;
  }

  const colored = `\\color{${FORMULA_COLOR}}${body}`;
  return `https://latex.codecogs.com/svg.image?${encodeURIComponent(colored)}`;
}

/* =========================================================
   Render the folder grid from foldersData
   ========================================================= */
function renderFolderGrid() {
  const grid = document.getElementById("folderGrid");
  if (!grid) return;

  grid.innerHTML = Object.entries(foldersData)
    .map(([key, folder], index) => {
      const t = folder.theme;
      const rotation = index % 2 === 0 ? "hover:rotate-1" : "hover:-rotate-1";
      const itemCount = folder.items.length;

      return `
        <div class="folder-card-wrap" style="animation-delay: ${320 + index * 70}ms; --enter-tilt: ${index % 2 === 0 ? "1.5deg" : "-1.5deg"};">
          <div class="folder-card group cursor-pointer flex flex-col h-full rounded-lg transition-all duration-300 transform hover:-translate-y-2 active:scale-[0.98] select-none touch-manipulation ${rotation}" data-folder="${key}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="${folder.title} — inspect formulas" onpointerenter="preloadFolder('${key}')" onfocus="preloadFolder('${key}')" onclick="openFolderModal('${key}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openFolderModal('${key}')}">
            <div class="folder-tab w-32 sm:w-36 h-8 ${t.tabBg} rounded-t-xl px-space-md flex items-center justify-between ${t.tabText} shadow-sm">
              <span class="font-label-sm text-xs uppercase tracking-wider">${t.id}</span>
            </div>
            <div class="folder-card-face bg-surface-container-lowest rounded-b-lg rounded-tr-lg p-4 sm:p-space-lg shadow-md group-hover:shadow-xl flex flex-col justify-between min-h-48 sm:min-h-56 flex-1 relative overflow-hidden transition-all duration-300">
              <div class="absolute -right-6 -bottom-6 w-28 h-28 rounded-full ${t.glow} -z-0"></div>
              <div class="relative z-10 flex items-start justify-between">
                <div class="folder-icon w-12 h-12 rounded-2xl ${t.iconBg} flex items-center justify-center ${t.iconText} shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <span class="material-symbols-outlined text-2xl" style="font-variation-settings: 'FILL' 1;">${t.materialIcon}</span>
                </div>
                <span class="px-space-sm py-space-xs rounded-full bg-surface-container text-on-surface font-label-sm text-xs">${itemCount} Formula${itemCount === 1 ? "" : "s"}</span>
              </div>
              <div class="relative z-10 mt-space-md">
                <h3 class="font-headline-sm text-lg sm:text-headline-sm text-on-surface ${t.hover} transition-colors">${folder.title}</h3>
                <p class="font-body-sm text-body-sm text-on-surface-variant mt-1 line-clamp-2">${folder.blurb}</p>
              </div>
              <div class="relative z-10 pt-space-xs flex items-center justify-between ${t.accent} font-label-md text-label-md">
                <span class="flex items-center gap-1">
                  <span>Inspect formulas</span>
                  <span class="sparkle-pop material-symbols-outlined text-[14px]" aria-hidden="true" style="font-variation-settings: 'FILL' 1;">auto_awesome</span>
                </span>
                <span class="folder-arrow material-symbols-outlined text-[18px] transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
              </div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");
}

/* =========================================================
   Modal state + logic
   ========================================================= */
let currentFolderKey = "deflection";
let currentItemIndex = 0;
let lastFocusedElement = null;
let modalHistoryPushed = false;
let formulaResizeTimer = null;
let currentFormulaLatex = "";
let currentFormulaSrc = "";
let currentFormulaIsStacked = false;
let touchStartX = 0;
let touchStartY = 0;
let touchTracking = false;
let swapToken = 0;        // bumped on every navigation; stale swaps bail out
let heightTween = null;   // the modal height animation currently running
const SWAP_WAIT_MS = 450; // max time to hold the old card while a formula loads
const SWAP_EASE = "cubic-bezier(0.4, 0, 0.2, 1)";
const burstLayer = document.getElementById("cuteBurstLayer");
const BURST_ICONS = ["favorite", "auto_awesome", "star", "flare"];
const BURST_COLORS = ["#f472b6", "#fe7488", "#ffb783", "#a43073", "#ffd8e7"];

const modal = document.getElementById("retroFolderModal");
const modalCloseBtn = modal.querySelector('button[aria-label="Close modal"]');
const modalContainer = document.getElementById("modalContainer");
const modalWindowTitle = document.getElementById("modalWindowTitle");
const modalBreadcrumb = document.getElementById("modalBreadcrumb");
const modalCounter = document.getElementById("modalCounter");
const modalFormulaType = document.getElementById("modalFormulaType");
const modalFormulaImg = document.getElementById("modalFormulaImg");
const modalFormulaFallback = document.getElementById("modalFormulaFallback");
const modalFormulaMnemonic = document.getElementById("modalFormulaMnemonic");
const modalFormulaScroll = document.getElementById("modalFormulaScroll");
const modalItemTitle = document.getElementById("modalItemTitle");
const modalItemDescription = document.getElementById("modalItemDescription");
const modalWhenToUse = document.getElementById("modalWhenToUse");
const modalThumbnailRow = document.getElementById("modalThumbnailRow");
const modalScroll = document.getElementById("modalScroll");
const modalFormulaCard = document.getElementById("modalFormulaCard");
const modalInfoCard = document.getElementById("modalInfoCard");

/* Scale the formula to the available width so it never sits half-clipped.
   Phones may upscale short formulas; wider screens only upscale stacked ones. */
function fitFormulaImage() {
  if (!modalFormulaImg.naturalWidth || !modalFormulaImg.naturalHeight) return;
  const available = modalFormulaScroll.clientWidth;
  if (!available) return;

  const isPhone = mobileFormulaMedia.matches;
  let maxScale = 1;
  if (isPhone) {
    maxScale = FORMULA_MAX_SCALE_MOBILE;
  } else if (currentFormulaIsStacked) {
    maxScale = FORMULA_MAX_SCALE_DESKTOP;
  }

  const scale = Math.min(
    available / modalFormulaImg.naturalWidth,
    FORMULA_MAX_HEIGHT_MOBILE / modalFormulaImg.naturalHeight,
    maxScale
  );

  modalFormulaImg.style.width = `${Math.floor(modalFormulaImg.naturalWidth * scale)}px`;
  modalFormulaImg.style.height = "auto";
  modalFormulaImg.style.maxHeight = "none";
}

/* Freeze the formula image at its current rendered box while a new source
   loads. Otherwise the next image paints at its intrinsic size for a frame,
   which can grow the whole modal before fitFormulaImage gets to scale it. */
function lockFormulaImageSize() {
  const width = modalFormulaImg.offsetWidth;
  const height = modalFormulaImg.offsetHeight;
  modalFormulaImg.style.width = `${width || 1}px`;
  modalFormulaImg.style.height = `${height || 1}px`;
}

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/* Load each formula image once and keep it. Holding the Image object keeps the
   decoded SVG available, so showing it in the modal later is instant. */
const formulaImageCache = new Map();

function loadFormulaImage(src) {
  if (!formulaImageCache.has(src)) {
    const promise = new Promise((resolve, reject) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Formula image failed to load"));
      img.src = src;
    });
    // A failed request should be retried next time, not cached forever.
    promise.catch(() => formulaImageCache.delete(src));
    formulaImageCache.set(src, promise);
  }
  return formulaImageCache.get(src);
}

/* Work out which image (single row or stacked) a formula should use and load it
   off-screen. Resolving this before the modal swaps content means the card has
   its final size before it animates, and wide formulas no longer need two
   visible load cycles (row first, then stacked). */
async function resolveFormula(latex) {
  let stacked = shouldStackFormula(latex);
  let src = buildFormulaImage(latex, stacked);
  let img = await loadFormulaImage(src);

  const available = modalFormulaScroll.clientWidth;
  if (
    !stacked &&
    available &&
    latex.includes("\\qquad") &&
    img.naturalWidth > available + 1
  ) {
    stacked = true;
    src = buildFormulaImage(latex, true);
    img = await loadFormulaImage(src);
  }
  return { src, stacked };
}

function preloadFormula(item) {
  resolveFormula(item.latex).catch(() => {});
}

function preloadFolder(folderKey) {
  const folder = foldersData[folderKey];
  if (folder) folder.items.forEach(preloadFormula);
}

function preloadAdjacentFormulas() {
  const folder = foldersData[currentFolderKey];
  if (!folder || folder.items.length < 2) return;
  const count = folder.items.length;
  preloadFormula(folder.items[(currentItemIndex + 1) % count]);
  preloadFormula(folder.items[(currentItemIndex - 1 + count) % count]);
}

/* A tiny puff of hearts and sparkles. Coordinates are viewport-relative. */
function spawnCuteBurst(x, y, { count = 12, icons = BURST_ICONS } = {}) {
  if (!burstLayer) return;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "cute-burst-piece material-symbols-outlined";
    piece.textContent = icons[i % icons.length];
    piece.setAttribute("aria-hidden", "true");
    piece.style.color = BURST_COLORS[i % BURST_COLORS.length];
    piece.style.fontSize = `${14 + Math.random() * 14}px`;
    piece.style.left = `${x}px`;
    piece.style.top = `${y}px`;
    burstLayer.appendChild(piece);

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
    const distance = 42 + Math.random() * 86;
    const dx = Math.cos(angle) * distance;
    const dy = Math.sin(angle) * distance - 34;
    const rotation = (Math.random() * 2 - 1) * 200;
    const scale = 0.65 + Math.random() * 0.8;

    const animation = piece.animate(
      [
        { transform: "translate(-50%, -50%) scale(0.2) rotate(0deg)", opacity: 0 },
        {
          transform: `translate(calc(-50% + ${dx * 0.4}px), calc(-50% + ${dy * 0.4}px)) scale(${scale}) rotate(${rotation * 0.35}deg)`,
          opacity: 1,
          offset: 0.24
        },
        {
          transform: `translate(calc(-50% + ${dx * 0.8}px), calc(-50% + ${dy * 0.8}px)) scale(${scale * 0.85}) rotate(${rotation * 0.7}deg)`,
          opacity: 1,
          offset: 0.5
        },
        {
          transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(0.15) rotate(${rotation}deg)`,
          opacity: 0
        }
      ],
      {
        duration: 700 + Math.random() * 500,
        easing: "cubic-bezier(0.22, 1, 0.36, 1)"
      }
    );

    animation.onfinish = () => piece.remove();
    animation.oncancel = () => piece.remove();
  }
}

function openFolderModal(folderKey) {
  if (!foldersData[folderKey]) return;
  lastFocusedElement = document.activeElement;
  currentFolderKey = folderKey;
  currentItemIndex = 0;
  swapToken++;
  updateModalContent();
  preloadFolder(folderKey);

  modal.inert = false;
  modal.setAttribute("aria-hidden", "false");
  modal.classList.remove("opacity-0", "pointer-events-none");
  modalContainer.classList.remove("scale-95", "translate-y-6");
  modalContainer.classList.add("scale-100", "translate-y-0");
  document.body.style.overflow = "hidden";
  if (modalCloseBtn) modalCloseBtn.focus({ preventScroll: true });

  // Let Android's back gesture close the modal instead of leaving the page.
  if (!modalHistoryPushed) {
    try {
      history.pushState({ angelineModal: true }, "");
      modalHistoryPushed = true;
    } catch (error) {
      modalHistoryPushed = false;
    }
  }
}

function closeFolderModal() {
  modalHistoryPushed = false;
  swapToken++;
  modal.classList.add("opacity-0", "pointer-events-none");
  modalContainer.classList.remove("scale-100", "translate-y-0");
  modalContainer.classList.add("scale-95", "translate-y-6");
  document.body.style.overflow = "";
  modal.setAttribute("aria-hidden", "true");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.blur();
  }
  modal.inert = true;
}

function requestCloseFolderModal() {
  if (modalHistoryPushed) {
    history.back();
  } else {
    closeFolderModal();
  }
}

function renderRichText(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/_\{([^}]*)\}/g, "<sub>$1</sub>")
    .replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
}

/* Slide + fade the two content cards in the direction of navigation.
   dir = +1 → new content arrives from the right (next)
   dir = -1 → new content arrives from the left  (prev)
   heightBefore is the modal height measured before the content swapped, so the
   window can glide to its new size instead of snapping. On phones the modal is
   full height and never changes size, so this only kicks in on larger screens. */
function cancelHeightTween() {
  if (!heightTween) return;
  const tween = heightTween;
  heightTween = null;
  tween.cancel();
  // The scrollbar belongs to no tween until the next one starts.
  modalScroll.style.overflowY = "";
}

/* Glide the window between two measured heights. Everything that changes the
   modal's natural height (text swap, formula fit, late image load) goes through
   here so the window never jumps to its new size. */
function animateModalHeight(heightBefore, heightAfter) {
  if (!heightBefore || Math.abs(heightAfter - heightBefore) <= 2) return;

  cancelHeightTween();
  // Hide the inner scrollbar while the window is mid-resize.
  modalScroll.style.overflowY = "hidden";
  const tween = modalContainer.animate(
    [{ height: `${heightBefore}px` }, { height: `${heightAfter}px` }],
    { duration: 380, easing: SWAP_EASE }
  );
  heightTween = tween;
  const done = () => {
    if (heightTween !== tween) return; // a newer tween owns the scrollbar now
    heightTween = null;
    modalScroll.style.overflowY = "";
  };
  tween.onfinish = done;
  tween.oncancel = done;
}

/* Fit the formula, then settle the window height around it. Used when the
   formula finishes loading after the content swap has already been measured;
   without this the window would snap to the image's size. */
function fitFormulaImageWithHeight() {
  // A tween already in flight forces the old height, so read it before canceling
  // and let the new tween pick up from exactly where the eye last saw the edge.
  const heightBefore = modalContainer.offsetHeight;
  cancelHeightTween();
  fitFormulaImage();
  animateModalHeight(heightBefore, modalContainer.offsetHeight);
}

function animateFormulaSwap(dir, heightBefore) {
  if (!modalFormulaCard && !modalInfoCard) return;

  const fromX = dir > 0 ? 30 : -30;
  [modalFormulaCard, modalInfoCard].forEach((el, i) => {
    if (!el) return;
    el.getAnimations().forEach((a) => a.cancel());
    el.animate(
      [
        { opacity: 0, transform: `translate3d(${fromX}px, 8px, 0) scale(0.985)` },
        { opacity: 1, transform: "translate3d(0, 0, 0) scale(1)" }
      ],
      {
        duration: 440,
        delay: i * 55,
        easing: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        fill: "backwards"
      }
    );
  });

  animateModalHeight(heightBefore, modalContainer.offsetHeight);
}

/* Show the freshly loaded formula with no fade of its own, so it moves in
   together with its card instead of popping in after the slide has finished.
   When it arrives after the swap (settleHeight), glide the window to the size
   the formula gives it instead of letting the modal snap. */
function showFormulaNow(settleHeight = false) {
  modalFormulaFallback.classList.add("hidden");
  modalFormulaImg.classList.remove("hidden");
  modalFormulaImg.style.transition = "none";
  modalFormulaImg.classList.remove("opacity-0");
  if (settleHeight) fitFormulaImageWithHeight();
  else fitFormulaImage();
  void modalFormulaImg.offsetWidth; // commit the un-faded state first
  modalFormulaImg.style.transition = "";
}

const THUMB_BASE = "px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 active:scale-95";
const THUMB_ACTIVE = "bg-primary text-on-primary shadow-sm scale-105";
const THUMB_IDLE = "bg-surface-container text-on-surface-variant hover:bg-surface-container-high";

/* Build the pills once per folder, then only restyle them. Rebuilding on every
   swap emptied the row, which threw its scroll position back to the start. */
function syncThumbnails(folder) {
  const needsRebuild =
    modalThumbnailRow.dataset.folder !== currentFolderKey ||
    modalThumbnailRow.children.length !== folder.items.length;

  if (needsRebuild) {
    modalThumbnailRow.dataset.folder = currentFolderKey;
    modalThumbnailRow.innerHTML = "";
    folder.items.forEach((it, idx) => {
      const thumbBtn = document.createElement("button");
      thumbBtn.type = "button";
      const shortName = shortTitles[it.title] || it.title.split(" ")[0];
      thumbBtn.textContent = `0${idx + 1}. ${shortName}`;
      thumbBtn.setAttribute("aria-label", `${idx + 1}. ${it.title}`);
      thumbBtn.onclick = () => goToItem(idx, idx > currentItemIndex ? 1 : -1);
      modalThumbnailRow.appendChild(thumbBtn);
    });
  }

  Array.from(modalThumbnailRow.children).forEach((thumbBtn, idx) => {
    const isActive = idx === currentItemIndex;
    const wasActive = thumbBtn.dataset.active === "true";
    thumbBtn.className = `${THUMB_BASE} ${isActive ? THUMB_ACTIVE : THUMB_IDLE}`;
    thumbBtn.setAttribute("aria-current", isActive ? "true" : "false");
    thumbBtn.dataset.active = isActive ? "true" : "false";

    if (isActive && !wasActive) {
      thumbBtn.animate(
        [
          { transform: "scale(0.9)" },
          { transform: "scale(1.12)", offset: 0.55 },
          { transform: "scale(1.05)" }
        ],
        { duration: 420, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" }
      );
    }
  });

  const activeThumb = modalThumbnailRow.children[currentItemIndex];
  if (activeThumb) {
    const rowRect = modalThumbnailRow.getBoundingClientRect();
    const thumbRect = activeThumb.getBoundingClientRect();
    const delta = thumbRect.left + thumbRect.width / 2 - (rowRect.left + rowRect.width / 2);
    if (Math.abs(delta) > 1) {
      modalThumbnailRow.scrollBy({ left: delta, behavior: "smooth" });
    }
  }
}

/* Render the current item. Pass a pre-resolved formula ({src, stacked}) to skip
   the measure-then-restack round trip; omit it for first open / rotation. */
function updateModalContent(resolved = null) {
  const folder = foldersData[currentFolderKey];
  const item = folder.items[currentItemIndex];

  modalWindowTitle.textContent = folder.title;
  modalBreadcrumb.textContent = folder.breadcrumb;
  modalCounter.textContent = `${currentItemIndex + 1} of ${folder.items.length}`;
  modal.toggleAttribute("data-single-item", folder.items.length <= 1);

  modalFormulaType.textContent = item.type;
  modalFormulaImg.alt = `${item.title} formula`;
  modalFormulaMnemonic.innerHTML = item.mnemonic ? renderRichText(item.mnemonic) : "";
  modalFormulaMnemonic.classList.toggle("hidden", !item.mnemonic);
  modalItemTitle.innerHTML = renderRichText(item.title);
  modalItemDescription.innerHTML = renderRichText(item.desc);
  modalWhenToUse.innerHTML = renderRichText(item.whenToUse);

  currentFormulaLatex = item.latex;
  if (resolved) {
    currentFormulaIsStacked = resolved.stacked;
    currentFormulaSrc = resolved.src;
  } else {
    currentFormulaIsStacked = shouldStackFormula(item.latex);
    currentFormulaSrc = buildFormulaImage(item.latex, currentFormulaIsStacked);
  }

  if (modalFormulaImg.getAttribute("src") !== currentFormulaSrc) {
    lockFormulaImageSize();
    modalFormulaImg.classList.add("opacity-0");
    modalFormulaFallback.classList.add("hidden");
    modalFormulaImg.src = currentFormulaSrc;
  } else if (modalFormulaImg.complete && modalFormulaImg.naturalWidth > 1) {
    modalFormulaImg.classList.remove("opacity-0", "hidden");
    fitFormulaImage();
  }

  preloadAdjacentFormulas();
  syncThumbnails(folder);
}

/* Move to another formula. The old card stays on screen until the new formula
   has loaded (up to SWAP_WAIT_MS), then text, formula and window size all change
   together and animate as one. Rapid presses are safe: only the newest wins. */
async function goToItem(index, dir) {
  const folder = foldersData[currentFolderKey];
  if (!folder || index === currentItemIndex) return;
  if (index < 0 || index >= folder.items.length) return;

  currentItemIndex = index;
  const token = ++swapToken;

  // Instant feedback on the counter and pills while the formula loads.
  modalCounter.textContent = `${index + 1} of ${folder.items.length}`;
  syncThumbnails(folder);

  let resolved = null;
  try {
    resolved = await Promise.race([
      resolveFormula(folder.items[index].latex),
      wait(SWAP_WAIT_MS).then(() => null)
    ]);
  } catch (error) {
    resolved = null; // the normal path shows the "preview unavailable" message
  }
  if (token !== swapToken) return;

  const heightBefore = modalContainer.offsetHeight;
  updateModalContent(resolved);
  modalScroll.scrollTop = 0;

  const formulaReady = () =>
    modalFormulaImg.getAttribute("src") === currentFormulaSrc &&
    modalFormulaImg.complete &&
    modalFormulaImg.naturalWidth > 1;

  if (resolved && formulaReady()) showFormulaNow();
  animateFormulaSwap(dir, heightBefore);

  if (resolved && !formulaReady()) {
    // Some browsers finish decoding a beat later; reveal it the moment it does.
    try {
      await Promise.race([modalFormulaImg.decode(), wait(250)]);
    } catch (error) {
      /* the load/error handlers below take over */
    }
    if (token === swapToken && formulaReady()) showFormulaNow(true);
  }
}

function navigateModal(direction) {
  const folder = foldersData[currentFolderKey];
  const count = folder.items.length;
  if (count < 2) return;
  goToItem((currentItemIndex + direction + count) % count, direction);
}

/* Formula image loading + mobile sizing */
modalFormulaImg.addEventListener("load", () => {
  if (modalFormulaImg.getAttribute("src") !== currentFormulaSrc) return;

  // On wider screens the modal is narrower than some long formula rows.
  // Swap those to the stacked layout instead of showing a clipped formula.
  if (
    !currentFormulaIsStacked &&
    currentFormulaLatex.includes("\\qquad") &&
    modalFormulaImg.naturalWidth > modalFormulaScroll.clientWidth + 1
  ) {
    currentFormulaIsStacked = true;
    currentFormulaSrc = buildFormulaImage(currentFormulaLatex, true);
    lockFormulaImageSize();
    modalFormulaImg.classList.add("opacity-0");
    modalFormulaImg.src = currentFormulaSrc;
    return;
  }

  modalFormulaImg.classList.remove("opacity-0", "hidden");
  modalFormulaFallback.classList.add("hidden");
  fitFormulaImageWithHeight();
});

modalFormulaImg.addEventListener("error", () => {
  if (modalFormulaImg.getAttribute("src") !== currentFormulaSrc) return;
  modalFormulaImg.classList.add("hidden");
  modalFormulaFallback.classList.remove("hidden");
});

/* Re-stack / re-fit formulas when the phone orientation changes */
const handleFormulaMediaChange = () => {
  if (!modal.classList.contains("opacity-0")) updateModalContent();
};
if (typeof mobileFormulaMedia.addEventListener === "function") {
  mobileFormulaMedia.addEventListener("change", handleFormulaMediaChange);
} else if (typeof mobileFormulaMedia.addListener === "function") {
  mobileFormulaMedia.addListener(handleFormulaMediaChange);
}

window.addEventListener("resize", () => {
  if (modal.classList.contains("opacity-0")) return;
  clearTimeout(formulaResizeTimer);
  formulaResizeTimer = setTimeout(fitFormulaImage, 150);
});

/* Android back gesture / browser back closes the modal first */
window.addEventListener("popstate", () => {
  if (!modal.classList.contains("opacity-0")) closeFolderModal();
});

/* Swipe left / right through formulas on touch screens */
modalScroll.addEventListener(
  "touchstart",
  (event) => {
    if (event.touches.length !== 1) {
      touchTracking = false;
      return;
    }
    const target = event.target;
    if (target instanceof Element && target.closest("#modalThumbnailRow, #modalFormulaScroll")) {
      touchTracking = false;
      return;
    }
    touchStartX = event.touches[0].clientX;
    touchStartY = event.touches[0].clientY;
    touchTracking = true;
  },
  { passive: true }
);

modalScroll.addEventListener(
  "touchend",
  (event) => {
    if (!touchTracking) return;
    touchTracking = false;
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      navigateModal(dx < 0 ? 1 : -1);
    }
  },
  { passive: true }
);

modalScroll.addEventListener("touchcancel", () => {
  touchTracking = false;
}, { passive: true });

/* Backdrop click dismiss */
modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target === modal.firstElementChild) requestCloseFolderModal();
});

/* Keyboard: Escape to close, arrows to navigate */
window.addEventListener("keydown", (e) => {
  if (modal.classList.contains("opacity-0")) return;
  if (e.key === "Escape") requestCloseFolderModal();
  if (e.key === "ArrowRight") navigateModal(1);
  if (e.key === "ArrowLeft") navigateModal(-1);
});

const avatarWrapper = document.querySelector(".avatar-wrapper");
const avatarPhoto = document.querySelector(".avatar-photo");
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (avatarWrapper && avatarPhoto) {
  const SPIN_DURATION = 1600;
  const UNWIND_DURATION = 1800;
  const TAP_SPIN_DURATION = 2400;
  let spinAnimation = null;
  let tapSpinTimer = null;

  const startSpin = () => {
    if (spinAnimation) {
      spinAnimation.cancel();
      spinAnimation = null;
    }
    // Clear the inline transition/transform set during the last unwind
    avatarPhoto.style.transition = "none";
    avatarPhoto.style.transform = "none";

    spinAnimation = avatarPhoto.animate(
      [
        { transform: "rotate(0deg) scale(1)", offset: 0 },
        { transform: "rotate(180deg) scale(1.025)", offset: 0.5 },
        { transform: "rotate(360deg) scale(1)", offset: 1 }
      ],
      {
        duration: SPIN_DURATION,
        iterations: Infinity,
        easing: "linear"
      }
    );
  };

  const stopSpin = () => {
    if (!spinAnimation) return;

    let elapsed = spinAnimation.currentTime || 0;
    if (typeof elapsed === "object") elapsed = elapsed.value || 0;

    spinAnimation.cancel();
    spinAnimation = null;

    const degrees = ((elapsed % SPIN_DURATION) / SPIN_DURATION) * 360;

    avatarPhoto.style.transition = "none";
    avatarPhoto.style.transform = `rotate(${degrees}deg)`;
    void avatarPhoto.offsetWidth;

    avatarPhoto.style.transition =
      `transform ${UNWIND_DURATION}ms cubic-bezier(0.22, 1, 0.36, 1)`;
    avatarPhoto.style.transform = "rotate(0deg)";
  };

  // Touch screens have no hover, so a tap spins for a moment and then unwinds.
  // Repeated taps keep it going instead of restarting the animation mid-spin.
  const startTapSpin = () => {
    if (!spinAnimation) startSpin();
    if (tapSpinTimer !== null) window.clearTimeout(tapSpinTimer);
    tapSpinTimer = window.setTimeout(() => {
      tapSpinTimer = null;
      stopSpin();
    }, TAP_SPIN_DURATION);
  };

  if (canHover) {
    avatarWrapper.addEventListener("mouseenter", startSpin);
    avatarWrapper.addEventListener("mouseleave", stopSpin);
  }

  avatarWrapper.addEventListener("click", () => {
    if (!canHover) startTapSpin();

    const rect = avatarWrapper.getBoundingClientRect();
    spawnCuteBurst(rect.left + rect.width / 2, rect.top + rect.height / 2, {
      count: 14,
      icons: ["favorite", "auto_awesome", "star"]
    });
  });
}

/* Boot the folder grid */
renderFolderGrid();
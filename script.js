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
        subtitle: "Slope change equals M/EI area; deviation equals its moment about B",
        desc: "Theorem 1: the change in slope between A and B equals the area of the M/EI diagram. Theorem 2: the tangential deviation of B from the tangent at A equals the first moment of that area about B. Keep a consistent sign convention.",
        whenToUse: "Beams with piecewise-constant EI and simple M/EI shapes such as rectangles, triangles, and parabolas."
      },
      {
        title: "Double Integration Method",
        type: "Elastic Curve",
        latex: "EI\\,\\frac{d^2y}{dx^2}=M(x) \\qquad \\theta(x)=\\int\\frac{M}{EI}\\,dx+C_1 \\qquad y(x)=\\int\\!\\!\\int\\frac{M}{EI}\\,dx\\,dx+C_1x+C_2",
        subtitle: "Integrate the moment equation twice",
        desc: "The curvature of the elastic curve is M/EI. Integrate once for slope and twice for deflection, then solve the constants C₁ and C₂ from boundary and continuity conditions.",
        whenToUse: "When M(x) can be written as one continuous function over the whole beam."
      },
      {
        title: "Superposition Method",
        type: "Linear Combination",
        latex: "y=\\sum_i y_i \\qquad \\theta=\\sum_i \\theta_i",
        subtitle: "Add standard-case results algebraically",
        desc: "For linear elastic beams with small deflections, the effects of individual loads add directly. Combine tabulated formulas using the correct signs and matching support conditions.",
        whenToUse: "Several loads act at once, or the beam can be split into standard cases."
      },
      {
        title: "Standard Beam Deflection Cases",
        type: "Superposition Reference",
        latex: "\\delta_{\\max}=\\frac{PL^3}{48EI} \\qquad \\delta_{\\max}=\\frac{5wL^4}{384EI} \\qquad \\delta_{\\max}=\\frac{PL^3}{3EI} \\qquad \\delta_{\\max}=\\frac{wL^4}{8EI}",
        subtitle: "Simple beam: midspan P / uniform w · Cantilever: free-end P / uniform w",
        desc: "Closed-form maximum deflections for a simple beam with a central point load or uniform load, and a cantilever with an end point load or uniform load. All assume constant EI and linear elastic behavior.",
        whenToUse: "Quick deflection checks and superposition; verify the load position and support type before substituting."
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
        subtitle: "Reduced floor live load; same units as L₀",
        desc: "Reduces the design live load for members with large tributary areas. K_LL is the live-load element factor and A_T is the tributary area in m². The result is subject to the code's lower limits.",
        whenToUse: "Floor beams, columns, and foundations supporting large tributary areas; check the code minimum before using the reduced value."
      },
      {
        title: "Strength (LRFD) Combinations",
        type: "LRFD / Strength Design",
        latex: "U=1.2D+1.6L+0.5(L_r\\ \\mathrm{or}\\ R) \\qquad U=1.2D+1.0W+L+0.5(L_r\\ \\mathrm{or}\\ R) \\qquad U=0.9D+1.0W",
        subtitle: "Governing factored combinations — key subset",
        desc: "Factored demand is compared with design strength φR_n. The full NSCP set also includes 1.4D, roof live, rain, and seismic combinations. The largest resulting effect governs.",
        whenToUse: "Ultimate strength design of concrete, steel, and foundations."
      },
      {
        title: "Service (ASD) Combinations",
        type: "ASD / Service Design",
        latex: "D \\qquad D+L \\qquad D+0.75L+0.45W \\qquad 0.6D+0.6W",
        subtitle: "Service-level combinations — key subset",
        desc: "Service loads are compared with allowable stresses. The combined wind term is 0.75(0.6W) = 0.45W, and 0.6D + 0.6W checks uplift and overturning. The full NSCP set also includes roof live, rain, and seismic terms.",
        whenToUse: "Allowable stress design of steel, timber, and foundations."
      },
      {
        title: "Moving Loads — Absolute Maximum Moment",
        type: "Influence Lines",
        latex: "M_{\\max}=\\frac{P(2L-d)^2}{8L}",
        subtitle: "Two equal wheel loads P spaced d on a simple span L",
        desc: "The absolute maximum moment occurs under one wheel when the resultant and that wheel are equally spaced about midspan. For general truck or crane trains, use influence lines and place the load train accordingly.",
        whenToUse: "Bridge girders, crane rails, and other members subjected to moving wheel loads."
      },
      {
        title: "Wind Loads",
        type: "NSCP 2015 Wind Provisions",
        latex: "q_z=0.613K_zK_{zt}K_dV^2 \\qquad p=qGC_p-q_iGC_{pi}",
        subtitle: "Velocity pressure q_z (Pa, V in m/s) and design pressure p",
        desc: "K_z accounts for exposure, K_zt for topography, and K_d for wind directionality. Design pressure combines external and internal pressure coefficients, with G as the gust-effect factor.",
        whenToUse: "Main wind-force-resisting systems and components/cladding design."
      }
    ]
  },

  momentDiagrams: {
    title: "Moment Diagrams by Parts",
    breadcrumb: "Moment Diagrams",
    blurb: "Draw each load's moment contribution separately, then superimpose simple shapes.",
    theme: {
      id: "MD.03",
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
        latex: "M(x)=\\sum_i M_i(x)",
        subtitle: "One simple diagram per load",
        desc: "Draw the moment contribution of each load separately from a common baseline, then add the ordinates. Each part becomes a rectangle, triangle, or parabola whose area and centroid are easy to find.",
        whenToUse: "Area-moment calculations and beams with several loads or overhangs."
      },
      {
        title: "Simple Beam — Point Load",
        type: "By Parts — Point Load",
        latex: "M_{\\max}=\\frac{Pab}{L} \\qquad M(x)=\\frac{Pb}{L}x \\quad (0\\le x\\le a)",
        subtitle: "Maximum under the load; a and b measured from the supports",
        desc: "The moment diagram is two straight lines meeting under the load. The left segment has slope Pb/L; the right segment has slope −Pa/L.",
        whenToUse: "Reaction and moment checks for a simply supported beam with a concentrated load."
      },
      {
        title: "Simple Beam — Uniform Load",
        type: "By Parts — Uniform Load",
        latex: "M(x)=\\frac{wL}{2}x-\\frac{wx^2}{2} \\qquad M_{\\max}=\\frac{wL^2}{8}",
        subtitle: "Parabolic moment diagram, zero at both supports",
        desc: "Shear varies linearly and moment varies parabolically. For a simply supported beam, the maximum moment occurs at midspan.",
        whenToUse: "Uniformly loaded floor beams and area-moment calculations."
      },
      {
        title: "Cantilever & Overhang",
        type: "By Parts — Cantilever",
        latex: "M=-Pa \\quad \\mathrm{(end\\ load)} \\qquad M_{\\max}=-\\frac{wL^2}{2} \\quad \\mathrm{(uniform\\ load)}",
        subtitle: "Negative moment at the fixed support",
        desc: "Hogging moments are negative under the adopted sign convention. Draw the cantilever contribution separately and superimpose it with the span moment.",
        whenToUse: "Cantilever beams, overhangs, and approximate analysis of continuous beams."
      }
    ]
  },

  stability: {
    title: "Stability",
    breadcrumb: "Stability",
    blurb: "Euler buckling, slenderness, determinacy, and stability techniques.",
    theme: {
      id: "Stab.04",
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
        title: "Euler Buckling Load",
        type: "Elastic Stability",
        latex: "P_{cr}=\\frac{\\pi^2EI}{(KL)^2}",
        subtitle: "Original Euler formula for a perfect column",
        desc: "Critical axial load at which a straight, elastic column becomes unstable. E is the modulus, I is the weak-axis moment of inertia, and KL is the effective length.",
        whenToUse: "Long, slender columns; confirm that elastic buckling governs before yielding."
      },
      {
        title: "Critical Stress & Slenderness",
        type: "Buckling Stress",
        latex: "\\sigma_{cr}=\\frac{\\pi^2E}{(KL/r)^2} \\qquad \\lambda=\\frac{KL}{r}",
        subtitle: "r = √(I/A) is the radius of gyration",
        desc: "Critical stress decreases with the square of the slenderness ratio. Compare σ_cr with the yield stress to decide whether Euler or inelastic buckling governs.",
        whenToUse: "Column classification, slenderness limits, and capacity checks."
      },
      {
        title: "Determinacy & Stability",
        type: "Static Stability",
        latex: "r=3 \\quad \\mathrm{(beam,\\ determinate)} \\qquad m+r=2j \\quad \\mathrm{(truss,\\ determinate)}",
        subtitle: "Necessary count conditions for plane structures",
        desc: "r is the number of reactions, m is the number of truss members, and j is the number of joints. Fewer than required means unstable; more means indeterminate. The arrangement must also be geometrically stable.",
        whenToUse: "Before force analysis to identify unstable or indeterminate systems."
      },
      {
        title: "Stability Techniques",
        type: "Design Techniques",
        latex: "P_{cr}\\propto\\frac{EI}{(KL)^2}",
        subtitle: "Raise capacity by increasing EI or reducing KL",
        desc: "Use a larger weak-axis moment of inertia, shorten the unbraced length with bracing, change the end fixity to reduce K, and avoid load eccentricity. Check local buckling as well.",
        whenToUse: "Column design, retrofit, and bracing layout."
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
        subtitle: "Two equations per joint; solve two unknowns at a time",
        desc: "Members are two-force members, so forces act along their axes. Start at a support or joint with at most two unknown member forces, then work through the truss.",
        whenToUse: "Finding every member force in a simple truss."
      },
      {
        title: "Method of Sections",
        type: "Section Equilibrium",
        latex: "\\sum F_x=0 \\qquad \\sum F_y=0 \\qquad \\sum M=0",
        subtitle: "Cut through at most three members",
        desc: "Pass a cutting plane through the truss and analyze either free body. The three equilibrium equations solve up to three unknown member forces directly.",
        whenToUse: "When only a few member forces are needed or the joint method becomes tedious."
      },
      {
        title: "Zero-Force Members",
        type: "Shortcut Rules",
        latex: "\\mathrm{unloaded\\ joint:}\\ F_1=F_2=0 \\qquad \\mathrm{collinear:}\\ F_3=0",
        subtitle: "Two-member and three-member joint rules",
        desc: "At an unloaded two-member joint, both members are zero-force if they are non-collinear. At a three-member joint with two collinear members, the third member is zero-force.",
        whenToUse: "Simplify the truss before joint or section analysis."
      },
      {
        title: "Truss Determinacy",
        type: "Stability & Determinacy",
        latex: "m+r=2j \\quad \\mathrm{determinate} \\qquad m+r>2j \\quad \\mathrm{indeterminate} \\qquad m+r<2j \\quad \\mathrm{unstable}",
        subtitle: "m members, r reactions, j joints",
        desc: "The count is necessary but not sufficient: members must also be arranged without mechanisms. Check for internal instability such as a rectangular panel without a diagonal.",
        whenToUse: "First step in truss analysis."
      }
    ]
  }
};

// Short labels for the modal thumbnail pills
const shortTitles = {
  "Area-Moment Method": "Area-Moment",
  "Double Integration Method": "Double Integration",
  "Superposition Method": "Superposition",
  "Standard Beam Deflection Cases": "Standard Cases",
  "Live-Load Reduction": "Live Load",
  "Strength (LRFD) Combinations": "LRFD",
  "Service (ASD) Combinations": "ASD",
  "Moving Loads — Absolute Maximum Moment": "Moving Loads",
  "Wind Loads": "Wind",
  "Moment Diagram by Parts — Principle": "Principle",
  "Simple Beam — Point Load": "Point Load",
  "Simple Beam — Uniform Load": "Uniform Load",
  "Cantilever & Overhang": "Cantilever",
  "Euler Buckling Load": "Euler",
  "Critical Stress & Slenderness": "Slenderness",
  "Determinacy & Stability": "Determinacy",
  "Stability Techniques": "Techniques",
  "Method of Joints": "Joints",
  "Method of Sections": "Sections",
  "Zero-Force Members": "Zero-Force",
  "Truss Determinacy": "Determinacy"
};

/* =========================================================
   Build an SVG image URL from a LaTeX string
   ========================================================= */
const FORMULA_COLOR = "#a43073"; // primary
const MOBILE_FORMULA_QUERY = "(max-width: 767px)";
const FORMULA_MAX_HEIGHT_MOBILE = 300;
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
        <div class="folder-card-wrap" style="animation-delay: ${index * 60}ms">
          <div class="folder-card group cursor-pointer flex flex-col h-full rounded-lg transition-all duration-300 transform hover:-translate-y-2 active:scale-[0.98] select-none touch-manipulation ${rotation}" role="button" tabindex="0" aria-haspopup="dialog" aria-label="${folder.title} — inspect formulas" onclick="openFolderModal('${key}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openFolderModal('${key}')}">
            <div class="w-32 sm:w-36 h-8 ${t.tabBg} rounded-t-xl px-space-md flex items-center justify-between ${t.tabText} shadow-sm">
              <span class="font-label-sm text-xs uppercase tracking-wider">${t.id}</span>
            </div>
            <div class="bg-surface-container-lowest rounded-b-lg rounded-tr-lg p-4 sm:p-space-lg shadow-md group-hover:shadow-xl flex flex-col justify-between min-h-48 sm:min-h-56 flex-1 relative overflow-hidden transition-all duration-300">
              <div class="absolute -right-6 -bottom-6 w-28 h-28 rounded-full ${t.glow} -z-0"></div>
              <div class="relative z-10 flex items-start justify-between">
                <div class="w-12 h-12 rounded-2xl ${t.iconBg} flex items-center justify-center ${t.iconText} shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <span class="material-symbols-outlined text-2xl" style="font-variation-settings: 'FILL' 1;">${t.materialIcon}</span>
                </div>
                <span class="px-space-sm py-space-xs rounded-full bg-surface-container text-on-surface font-label-sm text-xs">${itemCount} Formula${itemCount === 1 ? "" : "s"}</span>
              </div>
              <div class="relative z-10 mt-space-md">
                <h3 class="font-headline-sm text-lg sm:text-headline-sm text-on-surface ${t.hover} transition-colors">${folder.title}</h3>
                <p class="font-body-sm text-body-sm text-on-surface-variant mt-1 line-clamp-2">${folder.blurb}</p>
              </div>
              <div class="relative z-10 pt-space-xs flex items-center justify-between ${t.accent} font-label-md text-label-md">
                <span>Inspect formulas</span>
                <span class="material-symbols-outlined text-[18px] transition-transform duration-300 group-hover:translate-x-1">arrow_forward</span>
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
const preloadedFormulaUrls = new Set();

const modal = document.getElementById("retroFolderModal");
const modalCloseBtn = modal.querySelector('button[aria-label="Close modal"]');
const modalContainer = document.getElementById("modalContainer");
const modalWindowTitle = document.getElementById("modalWindowTitle");
const modalBreadcrumb = document.getElementById("modalBreadcrumb");
const modalCounter = document.getElementById("modalCounter");
const modalFormulaType = document.getElementById("modalFormulaType");
const modalFormulaImg = document.getElementById("modalFormulaImg");
const modalFormulaFallback = document.getElementById("modalFormulaFallback");
const modalFormulaScroll = document.getElementById("modalFormulaScroll");
const modalFormulaSubtitle = document.getElementById("modalFormulaSubtitle");
const modalItemTitle = document.getElementById("modalItemTitle");
const modalItemDescription = document.getElementById("modalItemDescription");
const modalWhenToUse = document.getElementById("modalWhenToUse");
const modalThumbnailRow = document.getElementById("modalThumbnailRow");
const modalScroll = document.getElementById("modalScroll");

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

function preloadFormula(item) {
  const url = buildFormulaImage(item.latex, shouldStackFormula(item.latex));
  if (preloadedFormulaUrls.has(url)) return;
  preloadedFormulaUrls.add(url);
  const preload = new Image();
  preload.decoding = "async";
  preload.src = url;
}

function preloadAdjacentFormulas() {
  const folder = foldersData[currentFolderKey];
  if (!folder || folder.items.length < 2) return;
  const count = folder.items.length;
  preloadFormula(folder.items[(currentItemIndex + 1) % count]);
  preloadFormula(folder.items[(currentItemIndex - 1 + count) % count]);
}

function openFolderModal(folderKey) {
  if (!foldersData[folderKey]) return;
  lastFocusedElement = document.activeElement;
  currentFolderKey = folderKey;
  currentItemIndex = 0;
  updateModalContent();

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

function updateModalContent() {
  const folder = foldersData[currentFolderKey];
  const item = folder.items[currentItemIndex];

  modalWindowTitle.textContent = folder.title;
  modalBreadcrumb.textContent = folder.breadcrumb;
  modalCounter.textContent = `${currentItemIndex + 1} of ${folder.items.length}`;

  modalFormulaType.textContent = item.type;
  modalFormulaImg.alt = `${item.title} formula`;
  modalFormulaSubtitle.textContent = item.subtitle;
  modalItemTitle.textContent = item.title;
  modalItemDescription.textContent = item.desc;
  modalWhenToUse.textContent = item.whenToUse;

  currentFormulaLatex = item.latex;
  currentFormulaIsStacked = shouldStackFormula(item.latex);
  const nextFormulaSrc = buildFormulaImage(item.latex, currentFormulaIsStacked);
  currentFormulaSrc = nextFormulaSrc;
  if (modalFormulaImg.getAttribute("src") !== nextFormulaSrc) {
    modalFormulaImg.classList.add("opacity-0");
    modalFormulaFallback.classList.add("hidden");
    modalFormulaImg.src = nextFormulaSrc;
  } else if (modalFormulaImg.complete && modalFormulaImg.naturalWidth > 1) {
    modalFormulaImg.classList.remove("opacity-0", "hidden");
    fitFormulaImage();
  }

  preloadAdjacentFormulas();

  // Rebuild the thumbnail pill row
  modalThumbnailRow.innerHTML = "";
  folder.items.forEach((it, idx) => {
    const thumbBtn = document.createElement("button");
    const isActive = idx === currentItemIndex;
    thumbBtn.type = "button";
    thumbBtn.className = `px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
      isActive
        ? "bg-primary text-on-primary shadow-sm scale-105"
        : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high"
    }`;
    const shortName = shortTitles[it.title] || it.title.split(" ")[0];
    thumbBtn.textContent = `0${idx + 1}. ${shortName}`;
    thumbBtn.setAttribute("aria-label", `${idx + 1}. ${it.title}`);
    thumbBtn.setAttribute("aria-current", isActive ? "true" : "false");
    thumbBtn.onclick = () => {
      currentItemIndex = idx;
      updateModalContent();
    };
    modalThumbnailRow.appendChild(thumbBtn);
  });

  const activeThumb = modalThumbnailRow.querySelector('[aria-current="true"]');
  if (activeThumb) {
    const rowRect = modalThumbnailRow.getBoundingClientRect();
    const thumbRect = activeThumb.getBoundingClientRect();
    const delta = thumbRect.left + thumbRect.width / 2 - (rowRect.left + rowRect.width / 2);
    if (Math.abs(delta) > 1) {
      modalThumbnailRow.scrollBy({ left: delta, behavior: "smooth" });
    }
  }
}

function navigateModal(direction) {
  const folder = foldersData[currentFolderKey];
  const count = folder.items.length;
  currentItemIndex = (currentItemIndex + direction + count) % count;
  updateModalContent();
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
    modalFormulaImg.classList.add("opacity-0");
    modalFormulaImg.src = currentFormulaSrc;
    return;
  }

  modalFormulaImg.classList.remove("opacity-0", "hidden");
  modalFormulaFallback.classList.add("hidden");
  fitFormulaImage();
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
  let spinAnimation = null;
  let hovered = false;

  const startSpin = () => {
    if (spinAnimation) {
      spinAnimation.cancel();
      spinAnimation = null;
    }
    // Clear the inline transition/transform set during the last unwind
    avatarPhoto.style.transition = "none";
    avatarPhoto.style.transform = "none";

    spinAnimation = avatarPhoto.animate(
      [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }],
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

  avatarWrapper.addEventListener("mouseenter", () => {
    hovered = true;
    startSpin();
  });

  avatarWrapper.addEventListener("mouseleave", () => {
    hovered = false;
    stopSpin();
  });
}

/* Boot the folder grid */
renderFolderGrid();

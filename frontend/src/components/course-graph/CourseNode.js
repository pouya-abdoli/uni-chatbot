import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import * as THREE from "three";

import { BookOpen } from "lucide-react";
import { courseIcons } from "@/constants/courseIcons";

const iconTextureCache = new Map();
const labelTextureCache = new Map();

export const nodeColors = {
  selected: "#60a5fa",
  hovered: "#7895bd",
  prereq: "#fb7185",
  coreq: "#34d399",
  neutral: "#1E3A5F",
};

/* -------------------------- Responsive labels ------------------------ */

const MOBILE_BREAKPOINT = 767;

function getLabelHeight(selected = false) {
  const isMobile = window.matchMedia(
    `(max-width: ${MOBILE_BREAKPOINT}px)`,
  ).matches;

  if (isMobile) {
    return selected ? 26 : 22;
  }

  return selected ? 36 : 30;
}

/* ------------------------------------------------------------------ */
/* Shared geometries (one copy for every node instead of one per node) */
/* ------------------------------------------------------------------ */

const sharedGeometry = {
  sphere: new THREE.SphereGeometry(5, 32, 32),
};

/* ------------------------------ Textures ----------------------------- */

function createGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;

  const context = canvas.getContext("2d");
  const gradient = context.createRadialGradient(128, 128, 5, 128, 128, 128);

  gradient.addColorStop(0, "rgba(255, 255, 255, 0.6)");
  gradient.addColorStop(0.35, "rgba(255, 255, 255, 0.22)");
  gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  return texture;
}

const glowTexture = createGlowTexture();

function getIconTexture(courseCode) {
  const Icon = courseIcons[String(courseCode)] || BookOpen;

  if (iconTextureCache.has(Icon)) return iconTextureCache.get(Icon);

  const host = document.createElement("div");
  const root = createRoot(host);

  flushSync(() => {
    root.render(
      createElement(Icon, { size: 96, strokeWidth: 1.8, color: "#ffffff" }),
    );
  });

  const rawSvg = host.querySelector("svg")?.outerHTML;

  const svg = rawSvg?.includes("xmlns=")
    ? rawSvg
    : rawSvg?.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');

  root.unmount();
  host.remove();

  const canvas = document.createElement("canvas");
  canvas.width = 192;
  canvas.height = 192;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  iconTextureCache.set(Icon, texture);

  if (!svg) return texture;

  const image = new Image();

  image.onload = () => {
    const context = canvas.getContext("2d");
    context.clearRect(0, 0, 192, 192);
    context.drawImage(image, 24, 24, 144, 144);
    texture.needsUpdate = true;
  };

  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;

  return texture;
}

/* ------------------------------ Labels ------------------------------- */

// Labels are drawn at a fixed on-screen size in CSS pixels.
const LABEL_BASE_HEIGHT = 36;
const LABEL_FONT_SIZE = 17;
const LABEL_FONT = `700 ${LABEL_FONT_SIZE}px Vazirmatn, sans-serif`;

// Updated by the graph so label sizes can be converted from pixels to scene units.
const labelView = {
  k: 600 / (2 * Math.tan((50 * Math.PI) / 360)),
  cameraPosition: new THREE.Vector3(0, 0, 600),
};

export function setLabelViewport(heightPx, fovDegrees = 50) {
  labelView.k = heightPx / (2 * Math.tan((fovDegrees * Math.PI) / 360));
}

// Labels shrink gently when you zoom out (and grow a little when you zoom in),
// then fade away when the camera is very far so they never pile up.
const LABEL_REF_DISTANCE = 450;
const LABEL_MIN_RATIO = 0.62;
const LABEL_MAX_RATIO = 1.15;
const LABEL_FADE_START = 1100;
const LABEL_FADE_END = 1700;

function getLabelEntry(title) {
  const key = String(title || "");

  if (labelTextureCache.has(key)) return labelTextureCache.get(key);

  // Render at least 2x, and at the screen's pixel ratio on dense displays.
  const dpr = Math.min(3, Math.max(2, Math.ceil(window.devicePixelRatio || 1)));

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  context.font = LABEL_FONT;
  const textWidth = context.measureText(key).width;
  const width = Math.min(340, Math.max(90, Math.ceil(textWidth + 48)));
  const height = LABEL_BASE_HEIGHT;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 16;

  const entry = { texture, aspect: width / height };

  const draw = () => {
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, width, height);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";

    const fill = context.createLinearGradient(0, 0, 0, height);
    fill.addColorStop(0, "rgba(18, 36, 72, 0.96)");
    fill.addColorStop(1, "rgba(8, 18, 40, 0.96)");

    context.beginPath();
    context.roundRect(1.5, 1.5, width - 3, height - 3, (height - 3) / 2);
    context.fillStyle = fill;
    context.fill();

    const stroke = context.createLinearGradient(0, 0, 0, height);
    stroke.addColorStop(0, "rgba(147, 197, 253, 0.85)");
    stroke.addColorStop(1, "rgba(96, 165, 250, 0.35)");
    context.strokeStyle = stroke;
    context.lineWidth = 1.5;
    context.stroke();

    context.direction = "rtl";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = "#f1f5ff";
    context.font = LABEL_FONT;
    context.fillText(key, width / 2, height / 2 + 1, width - 28);

    texture.needsUpdate = true;
  };

  draw();

  // Redraw once the Persian font is really available.
  document.fonts
    ?.load(LABEL_FONT, key)
    .then(draw)
    .catch(() => {});

  labelTextureCache.set(key, entry);

  return entry;
}

const tmpPosition = new THREE.Vector3();

// Sizes and fades a label from the node's distance to the camera.
function applyLabelScale(group) {
  const { label, labelEntry, labelHeightPx, labelOpacity, target } =
    group.userData;

  const distance = Math.max(
    1,
    group.getWorldPosition(tmpPosition).distanceTo(labelView.cameraPosition),
  );

  const ratio = Math.min(
    LABEL_MAX_RATIO,
    Math.max(LABEL_MIN_RATIO, LABEL_REF_DISTANCE / distance),
  );

  // Divide by the group scale so the node's own scaling doesn't change the label.
  const unit = (labelHeightPx * ratio) / labelView.k / group.scale.x;
  label.scale.set(unit * labelEntry.aspect, unit, 1);

  const fade = target?.keepLabel
    ? 1
    : Math.min(
        1,
        Math.max(
          0,
          (LABEL_FADE_END - distance) / (LABEL_FADE_END - LABEL_FADE_START),
        ),
      );

  label.material.opacity = labelOpacity * fade;
  label.visible = label.material.opacity > 0.02;
}

// Call every frame (or when the camera moves) to keep labels in sync.
export function updateLabelScales(camera, groups) {
  labelView.cameraPosition.copy(camera.position);

  for (const group of groups) {
    if (group.userData.labelOpacity > 0.01) applyLabelScale(group);
  }
}

/* ------------------------------ Node build --------------------------- */

export function createCourseNode(course) {
  const group = new THREE.Group();

  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture,
      color: nodeColors.neutral,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  glow.scale.set(26, 26, 1);
  glow.renderOrder = 0;
  group.add(glow);

  const sphere = new THREE.Mesh(
    sharedGeometry.sphere,
    new THREE.MeshStandardMaterial({
      color: nodeColors.neutral,
      roughness: 0.3,
      metalness: 0.2,
      emissive: nodeColors.neutral,
      emissiveIntensity: 0.4,
    }),
  );
  sphere.renderOrder = 1;
  group.add(sphere);

  const icon = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: getIconTexture(course.code),
      transparent: true,
      depthTest: false,
      depthWrite: false,
    }),
  );
  icon.scale.set(6.5, 6.5, 1);
  icon.renderOrder = 10;
  group.add(icon);

  const labelEntry = getLabelEntry(course.title);

  const label = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: labelEntry.texture,
      transparent: true,
      opacity: 0,
      depthTest: false,
      depthWrite: false,
      sizeAttenuation: false,
    }),
  );

  label.center.set(0.5, -0.45);
  label.position.set(0, 8, 0);
  label.visible = false;
  label.renderOrder = 11;
  label.raycast = () => {};
  group.add(label);

  group.scale.setScalar(0.92);

  group.userData = {
    courseCode: String(course.code),
    sphere,
    glow,
    icon,
    label,
    labelEntry,
    labelHeightPx: getLabelHeight(),
    labelOpacity: 0,
    target: null,
    targetColor: new THREE.Color(nodeColors.neutral),
  };

  applyLabelScale(group);

  return group;
}

/* ------------------------- Smooth transitions ------------------------ */

const animatingNodes = new Set();
const registeredNodes = new Set();

let animationFrame = null;

function stepAnimations() {
  const k = 0.2;

  for (const group of animatingNodes) {
    const { sphere, glow, icon, target, targetColor } = group.userData;

    if (!target) {
      animatingNodes.delete(group);
      continue;
    }

    const lerp = (from, to) => from + (to - from) * k;

    sphere.material.color.lerp(targetColor, k);
    sphere.material.emissive.lerp(targetColor, k);
    glow.material.color.lerp(targetColor, k);

    sphere.material.emissiveIntensity = lerp(
      sphere.material.emissiveIntensity,
      target.emissive,
    );

    glow.material.opacity = lerp(glow.material.opacity, target.glow);
    icon.material.opacity = lerp(icon.material.opacity, target.icon);

    group.scale.setScalar(lerp(group.scale.x, target.scale));

    group.userData.labelHeightPx = lerp(
      group.userData.labelHeightPx,
      target.labelHeightPx,
    );

    group.userData.labelOpacity = lerp(
      group.userData.labelOpacity,
      target.label,
    );

    applyLabelScale(group);

    const settled =
      Math.abs(group.scale.x - target.scale) < 0.002 &&
      Math.abs(group.userData.labelHeightPx - target.labelHeightPx) < 0.1 &&
      Math.abs(group.userData.labelOpacity - target.label) < 0.01 &&
      Math.abs(glow.material.opacity - target.glow) < 0.01;

    if (settled) {
      group.scale.setScalar(target.scale);
      glow.material.opacity = target.glow;
      icon.material.opacity = target.icon;
      group.userData.labelHeightPx = target.labelHeightPx;
      group.userData.labelOpacity = target.label;

      sphere.material.color.copy(targetColor);
      sphere.material.emissive.copy(targetColor);
      glow.material.color.copy(targetColor);

      applyLabelScale(group);
      animatingNodes.delete(group);
    }
  }

  animationFrame = animatingNodes.size
    ? requestAnimationFrame(stepAnimations)
    : null;
}

function startAnimations() {
  if (animationFrame == null) {
    animationFrame = requestAnimationFrame(stepAnimations);
  }
}

/* -------------------------- Responsive resize ------------------------ */

// Update existing nodes when switching between mobile and desktop.
const mobileMediaQuery = window.matchMedia(
  `(max-width: ${MOBILE_BREAKPOINT}px)`,
);

mobileMediaQuery.addEventListener("change", () => {
  for (const group of registeredNodes) {
    const target = group.userData.target;

    if (!target) continue;

    target.labelHeightPx = getLabelHeight(target.keepLabel);

    animatingNodes.add(group);
  }

  startAnimations();
});

/**
 * Updates how a node looks.
 *  - selected:     the course the user picked
 *  - relationType: "prereq" | "coreq" | undefined (relation to the selection)
 *  - hovered:      the pointer is over this node
 *  - dimmed:       another node is being inspected, fade this one back
 */
export function updateCourseNodeAppearance(
  group,
  { selected = false, relationType, hovered = false, dimmed = false } = {},
) {
  if (!group?.userData?.sphere) return;

  registeredNodes.add(group);

  const related = Boolean(relationType);

  const color = selected
    ? nodeColors.selected
    : relationType === "prereq"
      ? nodeColors.prereq
      : relationType === "coreq"
        ? nodeColors.coreq
        : hovered
          ? nodeColors.hovered
          : nodeColors.neutral;

  const fade = dimmed ? 0.4 : 1;

  group.userData.targetColor.set(color);

  group.userData.target = {
    emissive: selected ? 0.8 : hovered ? 0.4 : 0.35,
    glow: (selected ? 1 : related ? 0.75 : hovered ? 0.65 : 0.55) * fade,
    icon: dimmed ? 0.35 : 1,

    // Hovered nodes use the tooltip instead of the 3D label.
    label: (selected || related) && !hovered ? 1 : 0,

    scale: selected ? 1.25 : hovered ? 1.18 : related ? 1.08 : 0.92,

    // Responsive label sizes.
    labelHeightPx: getLabelHeight(selected),

    keepLabel: selected,
  };

  animatingNodes.add(group);
  startAnimations();
}
import { createElement } from "react";
import { createRoot } from "react-dom/client";
import { flushSync } from "react-dom";
import * as THREE from "three";
import { BookOpen } from "lucide-react";
import { courseIcons } from "@/constants/courseIcons";

const iconTextureCache = new Map();
const labelTextureCache = new Map();

function getIconTexture(courseCode) {
  const Icon = courseIcons[String(courseCode)] || BookOpen;
  if (iconTextureCache.has(Icon)) return iconTextureCache.get(Icon);

  const host = document.createElement("div");
  const root = createRoot(host);
  flushSync(() => {
    root.render(createElement(Icon, { size: 96, strokeWidth: 1.8, color: "#ffffff" }));
  });

  const rawSvg = host.querySelector("svg")?.outerHTML;
  const svg = rawSvg?.includes("xmlns=")
    ? rawSvg
    : rawSvg?.replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg"');
  root.unmount();
  host.remove();

  if (!svg) {
    const fallbackCanvas = document.createElement("canvas");
    const fallback = new THREE.CanvasTexture(fallbackCanvas);
    iconTextureCache.set(Icon, fallback);
    return fallback;
  }

  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  iconTextureCache.set(Icon, texture);

  const image = new Image();
  image.onload = () => {
    const context = canvas.getContext("2d");
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 12, 12, 104, 104);
    texture.needsUpdate = true;
  };
  image.onerror = () => {
    const context = canvas.getContext("2d");
    context.fillStyle = "#ffffff";
    context.font = "bold 76px sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillText("•", 64, 64);
    texture.needsUpdate = true;
  };
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  return texture;
}

function getLabelTexture(title) {
  const key = String(title || "");
  if (labelTextureCache.has(key)) return labelTextureCache.get(key);

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 112;
  const context = canvas.getContext("2d");

  context.fillStyle = "rgba(255, 255, 255, 0.97)";
  context.beginPath();
  context.roundRect(8, 8, 496, 96, 28);
  context.fill();

  context.strokeStyle = "rgba(37, 99, 235, 0.24)";
  context.lineWidth = 3;
  context.stroke();

  context.direction = "rtl";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillStyle = "#17336b";
  context.font = "700 36px Vazirmatn, sans-serif";

  const text = key.length > 23 ? `${key.slice(0, 22)}…` : key;
  context.fillText(text, 256, 57, 455);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  labelTextureCache.set(key, texture);
  return texture;
}

const nodeColors = {
  selected: "#155ac2",
  prereq: "#ef4444",
  coreq: "#10b981",
  neutral: "#8da5cd",
};

export function createCourseNode(course) {
  const group = new THREE.Group();
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(5.2, 24, 24),
    new THREE.MeshStandardMaterial({
      color: nodeColors.neutral,
      roughness: 0.38,
      metalness: 0.08,
      emissive: nodeColors.neutral,
      emissiveIntensity: 0.16,
    }),
  );
  sphere.renderOrder = 1;
  group.add(sphere);

  const halo = new THREE.Mesh(
    new THREE.TorusGeometry(6.7, 0.45, 8, 40),
    new THREE.MeshBasicMaterial({
      color: nodeColors.neutral,
      transparent: true,
      opacity: 0.35,
    }),
  );
  halo.renderOrder = 2;
  group.add(halo);

  const icon = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: getIconTexture(course.code),
      transparent: true,
      depthTest: false,
      depthWrite: false,
    }),
  );
  icon.scale.set(6.8, 6.8, 1);
  icon.renderOrder = 10;
  group.add(icon);

  const label = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: getLabelTexture(course.title),
      transparent: true,
      depthTest: false,
      depthWrite: false,
    }),
  );
  label.position.set(0, 10.5, 0);
  label.scale.set(28, 6.1, 1);
  label.renderOrder = 11;
  group.add(label);

  group.userData = { courseCode: String(course.code), sphere, halo, icon, label };
  return group;
}

export function updateCourseNodeAppearance(group, { selected, relationType }) {
  if (!group?.userData?.sphere) return;

  const color = selected
    ? nodeColors.selected
    : relationType === "prereq"
      ? nodeColors.prereq
      : relationType === "coreq"
        ? nodeColors.coreq
        : nodeColors.neutral;

  group.userData.sphere.material.color.set(color);
  group.userData.sphere.material.emissive.set(color);
  group.userData.halo.material.color.set(color);
  group.userData.halo.material.opacity = selected ? 0.9 : relationType ? 0.65 : 0.12;
  group.userData.label.material.opacity = selected || relationType ? 1 : 0.28;
  group.scale.setScalar(selected ? 1.22 : relationType ? 1.08 : 0.92);
}

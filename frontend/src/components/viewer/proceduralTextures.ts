import { useMemo } from "react";
import * as THREE from "three";

export function useProceduralTextures() {
  return useMemo(() => {
    if (typeof document === "undefined") {
      return {
        sandstoneTex: null,
        marbleTex: null,
        brickTex: null,
        graniteTex: null,
      };
    }

    try {
      // 1. Weathered Kalinga Sandstone (1024 x 1024)
      const sc = document.createElement("canvas");
      sc.width = 1024;
      sc.height = 1024;
      const sx = sc.getContext("2d");
      if (sx) {
        sx.fillStyle = "#8c7d6e";
        sx.fillRect(0, 0, 1024, 1024);
        for (let i = 0; i < 80000; i++) {
          const v = 60 + Math.random() * 110;
          sx.fillStyle = `rgb(${v * 1.05},${v * 0.95},${v * 0.85})`;
          sx.fillRect(Math.random() * 1024, Math.random() * 1024, 1 + Math.random() * 2, 1 + Math.random() * 2);
        }
        sx.strokeStyle = "rgba(60,50,42,0.4)";
        sx.lineWidth = 2;
        for (let y = 0; y < 1024; y += 32) {
          sx.beginPath();
          sx.moveTo(0, y);
          sx.lineTo(1024, y);
          sx.stroke();
        }
        for (let x = 0; x < 1024; x += 64) {
          const off = (Math.floor(x / 64) % 2) * 32;
          for (let y = off; y < 1024; y += 64) {
            sx.beginPath();
            sx.moveTo(x, y);
            sx.lineTo(x, y + 32);
            sx.stroke();
          }
        }
      }
      const sandstoneTex = new THREE.CanvasTexture(sc);
      sandstoneTex.wrapS = sandstoneTex.wrapT = THREE.RepeatWrapping;
      sandstoneTex.repeat.set(4, 4);

      // 2. Makrana White Marble with Veining (1024 x 1024)
      const mc = document.createElement("canvas");
      mc.width = 1024;
      mc.height = 1024;
      const mx = mc.getContext("2d");
      if (mx) {
        const grad = mx.createRadialGradient(512, 512, 0, 512, 512, 724);
        grad.addColorStop(0, "#fbf9f4");
        grad.addColorStop(1, "#f2eee6");
        mx.fillStyle = grad;
        mx.fillRect(0, 0, 1024, 1024);
        for (let i = 0; i < 28; i++) {
          mx.beginPath();
          mx.strokeStyle = `rgba(${130 + Math.random() * 40},${120 + Math.random() * 30},${110 + Math.random() * 30},${0.1 + Math.random() * 0.15})`;
          mx.lineWidth = 0.8 + Math.random() * 2.8;
          const startX = Math.random() * 1024;
          mx.moveTo(startX, 0);
          mx.bezierCurveTo(Math.random() * 1024, 340, Math.random() * 1024, 680, Math.random() * 1024, 1024);
          mx.stroke();
        }
      }
      const marbleTex = new THREE.CanvasTexture(mc);
      marbleTex.wrapS = marbleTex.wrapT = THREE.RepeatWrapping;
      marbleTex.repeat.set(3, 3);

      // 3. Ancient Burnt Terracotta Brick (1024 x 1024)
      const bc = document.createElement("canvas");
      bc.width = 1024;
      bc.height = 1024;
      const bx = bc.getContext("2d");
      if (bx) {
        bx.fillStyle = "#9a442e";
        bx.fillRect(0, 0, 1024, 1024);
        for (let i = 0; i < 60000; i++) {
          const v = 80 + Math.random() * 100;
          bx.fillStyle = `rgb(${v * 1.2},${v * 0.5},${v * 0.35})`;
          bx.fillRect(Math.random() * 1024, Math.random() * 1024, 2, 2);
        }
      }
      const brickTex = new THREE.CanvasTexture(bc);
      brickTex.wrapS = brickTex.wrapT = THREE.RepeatWrapping;
      brickTex.repeat.set(4, 4);

      // 4. Vijayanagara Coarse Granite (1024 x 1024)
      const gc = document.createElement("canvas");
      gc.width = 1024;
      gc.height = 1024;
      const gx = gc.getContext("2d");
      if (gx) {
        gx.fillStyle = "#b89e82";
        gx.fillRect(0, 0, 1024, 1024);
        for (let i = 0; i < 90000; i++) {
          const v = 50 + Math.random() * 140;
          gx.fillStyle = `rgb(${v * 1.05},${v * 0.92},${v * 0.82})`;
          gx.fillRect(Math.random() * 1024, Math.random() * 1024, 1 + Math.random() * 3, 1 + Math.random() * 3);
        }
      }
      const graniteTex = new THREE.CanvasTexture(gc);
      graniteTex.wrapS = graniteTex.wrapT = THREE.RepeatWrapping;
      graniteTex.repeat.set(4, 4);

      return { sandstoneTex, marbleTex, brickTex, graniteTex };
    } catch {
      return {
        sandstoneTex: null,
        marbleTex: null,
        brickTex: null,
        graniteTex: null,
      };
    }
  }, []);
}

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { CountryData, WORLD_COUNTRIES } from '../data/countries';
import { COUNTRY_POLYGONS, EARTH_LANDMASSES } from '../data/countryPolygons';
import { RotateCw, ZoomIn, ZoomOut, Play, Pause, Compass } from 'lucide-react';

export interface GuessedCountryMarker {
  country: CountryData;
  distanceKm: number;
  bearingDegree: number;
  directionArrow: string;
  isCorrect: boolean;
  order: number;
}

interface Globe3DCanvasProps {
  guesses: GuessedCountryMarker[];
  targetCountry?: CountryData | null;
  selectedGuess?: GuessedCountryMarker | null;
  onSelectMarker?: (marker: GuessedCountryMarker) => void;
  className?: string;
  autoSpinDefault?: boolean;
}

export const Globe3DCanvas: React.FC<Globe3DCanvasProps> = ({
  guesses,
  targetCountry,
  selectedGuess,
  onSelectMarker,
  className = '',
  autoSpinDefault = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Globe camera rotation state (in degrees)
  const [rotX, setRotX] = useState<number>(18); // Latitude tilt
  const [rotY, setRotY] = useState<number>(-100); // Longitude pan
  const [zoom, setZoom] = useState<number>(1);
  const [isAutoSpinning, setIsAutoSpinning] = useState<boolean>(autoSpinDefault);

  // Mouse / Touch Drag state
  const isDraggingRef = useRef<boolean>(false);
  const lastMousePosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const animFrameRef = useRef<number | null>(null);

  // Smooth target rotation animation state
  const targetRotRef = useRef<{ rotX: number; rotY: number } | null>(null);

  // Rotate camera smoothly to center a specific Lat/Lng
  const flyToLatLng = useCallback((lat: number, lng: number) => {
    const targetY = -lng;
    const targetX = Math.max(-60, Math.min(60, lat));

    targetRotRef.current = { rotX: targetX, rotY: targetY };
    setIsAutoSpinning(false);
  }, []);

  // Whenever a new guess is added or selected, fly to that country!
  useEffect(() => {
    if (selectedGuess) {
      flyToLatLng(selectedGuess.country.lat, selectedGuess.country.lng);
    } else if (guesses.length > 0) {
      const latest = guesses[guesses.length - 1];
      flyToLatLng(latest.country.lat, latest.country.lng);
    }
  }, [guesses, selectedGuess, flyToLatLng]);

  // Color helper based on distance (Globle Heat Scale)
  const getProximityColor = (distKm: number, isCorrect: boolean) => {
    if (isCorrect || distKm === 0) return { hex: '#10b981', stroke: '#059669', label: 'ถูกต้อง!', bg: 'bg-emerald-500' };
    if (distKm < 1500) return { hex: '#f43f5e', stroke: '#be123c', label: 'ร้อนมาก (<1,500 กม.)', bg: 'bg-rose-500' };
    if (distKm < 3500) return { hex: '#fb923c', stroke: '#c2410c', label: 'อุ่น (<3,500 กม.)', bg: 'bg-orange-500' };
    if (distKm < 7000) return { hex: '#facc15', stroke: '#a16207', label: 'ปานกลาง (<7,000 กม.)', bg: 'bg-amber-400' };
    return { hex: '#3b82f6', stroke: '#1d4ed8', label: 'ไกล (>7,000 กม.)', bg: 'bg-blue-500' };
  };

  // Convert (lat, lng) -> 3D sphere (x, y, z) on canvas
  const project3D = useCallback((
    lat: number,
    lng: number,
    radius: number,
    currentRotX: number,
    currentRotY: number,
    centerX: number,
    centerY: number
  ) => {
    const radLat = (lat * Math.PI) / 180;
    const radLng = ((lng + currentRotY) * Math.PI) / 180;
    const radTilt = (currentRotX * Math.PI) / 180;

    // Standard 3D sphere coordinate rotation
    const x0 = radius * Math.cos(radLat) * Math.sin(radLng);
    const y0 = radius * Math.sin(radLat);
    const z0 = radius * Math.cos(radLat) * Math.cos(radLng);

    // Rotate around X axis (tilt)
    const y1 = y0 * Math.cos(radTilt) - z0 * Math.sin(radTilt);
    const z1 = y0 * Math.sin(radTilt) + z0 * Math.cos(radTilt);

    return {
      x: centerX + x0,
      y: centerY - y1,
      z: z1, // z > 0 means front hemisphere
      visible: z1 > 0
    };
  }, []);

  // Main canvas render loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let time = 0;

    const render = () => {
      time += 0.02;

      // Handle Smooth Flight & Auto-Spin Animation
      if (targetRotRef.current) {
        setRotX((prevX) => {
          if (!targetRotRef.current) return prevX;
          const diffX = targetRotRef.current.rotX - prevX;
          if (Math.abs(diffX) < 0.5) return targetRotRef.current.rotX;
          return prevX + diffX * 0.12;
        });

        setRotY((prevY) => {
          if (!targetRotRef.current) return prevY;
          let diffY = (targetRotRef.current.rotY - prevY) % 360;
          if (diffY > 180) diffY -= 360;
          if (diffY < -180) diffY += 360;

          if (Math.abs(diffY) < 0.5) {
            const finalY = targetRotRef.current.rotY;
            targetRotRef.current = null; // animation finished
            return finalY;
          }
          return prevY + diffY * 0.12;
        });
      } else if (isAutoSpinning && !isDraggingRef.current) {
        setRotY((prevY) => prevY + 0.25);
      }

      // Clear Canvas
      const width = canvas.width;
      const height = canvas.height;
      const centerX = width / 2;
      const centerY = height / 2;
      const radius = Math.min(centerX, centerY) * 0.72 * zoom;

      ctx.clearRect(0, 0, width, height);

      // 1. Atmosphere Outer Glow Halo (Sky Blue & Azure)
      const glowGrad = ctx.createRadialGradient(
        centerX,
        centerY,
        radius * 0.92,
        centerX,
        centerY,
        radius * 1.25
      );
      glowGrad.addColorStop(0, 'rgba(56, 189, 248, 0.4)');
      glowGrad.addColorStop(0.5, 'rgba(14, 165, 233, 0.2)');
      glowGrad.addColorStop(1, 'rgba(15, 23, 42, 0)');

      ctx.fillStyle = glowGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.25, 0, Math.PI * 2);
      ctx.fill();

      // 2. Base Ocean Sphere (Vibrant Earth Blue Ocean)
      const oceanGrad = ctx.createRadialGradient(
        centerX - radius * 0.3,
        centerY - radius * 0.3,
        radius * 0.1,
        centerX,
        centerY,
        radius
      );
      oceanGrad.addColorStop(0, '#1d4ed8');
      oceanGrad.addColorStop(0.4, '#1e40af');
      oceanGrad.addColorStop(0.8, '#0f172a');
      oceanGrad.addColorStop(1, '#020617');

      ctx.fillStyle = oceanGrad;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fill();

      // Sphere Outer Rim Border
      ctx.strokeStyle = 'rgba(186, 230, 253, 0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Helper function to render a 3D projected polygon
      const renderPolygonRing = (
        ring: [number, number][],
        fillColor: string,
        strokeColor: string,
        lineWidth: number = 1.5,
        glowBlur: number = 0
      ) => {
        let visibleCount = 0;
        const projectedPoints = ring.map(([lat, lng]) => {
          const pt = project3D(lat, lng, radius, rotX, rotY, centerX, centerY);
          if (pt.visible) visibleCount++;
          return pt;
        });

        // Only draw if a reasonable portion is on the front hemisphere
        if (visibleCount > ring.length * 0.2) {
          ctx.beginPath();
          let first = true;
          projectedPoints.forEach((pt) => {
            if (first) {
              ctx.moveTo(pt.x, pt.y);
              first = false;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          });
          ctx.closePath();

          ctx.fillStyle = fillColor;
          if (glowBlur > 0) {
            ctx.shadowColor = strokeColor;
            ctx.shadowBlur = glowBlur;
          }
          ctx.fill();

          ctx.shadowBlur = 0;
          ctx.strokeStyle = strokeColor;
          ctx.lineWidth = lineWidth;
          ctx.stroke();
        }
      };

      // 3. Render Base Earth Continents Landmasses
      EARTH_LANDMASSES.forEach((landmass) => {
        renderPolygonRing(
          landmass.points,
          'rgba(30, 41, 59, 0.85)', // Deep land slate
          'rgba(71, 85, 105, 0.5)',
          1.2,
          0
        );
      });

      // 4. Render Latitude & Longitude Graticule Grid
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 1;

      // Longitude Lines
      for (let lng = -180; lng < 180; lng += 30) {
        ctx.beginPath();
        let first = true;
        for (let lat = -90; lat <= 90; lat += 5) {
          const pt = project3D(lat, lng, radius, rotX, rotY, centerX, centerY);
          if (pt.visible) {
            if (first) {
              ctx.moveTo(pt.x, pt.y);
              first = false;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            first = true;
          }
        }
        ctx.stroke();
      }

      // 5. Render All World Country Centers
      WORLD_COUNTRIES.forEach((c) => {
        const pt = project3D(c.lat, c.lng, radius, rotX, rotY, centerX, centerY);
        if (pt.visible) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 1.8 * Math.sqrt(zoom), 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // 6. RENDER GUESSED COUNTRIES AS FILLED 3D COUNTRY POLYGON SHAPES
      guesses.forEach((guess) => {
        const color = getProximityColor(guess.distanceKm, guess.isCorrect);
        const polygonRings = COUNTRY_POLYGONS[guess.country.code];

        if (polygonRings && polygonRings.length > 0) {
          // Render each polygon ring of the country shape!
          polygonRings.forEach((ring) => {
            renderPolygonRing(
              ring.points,
              color.hex,
              color.stroke,
              2,
              guess.isCorrect ? 16 : 8
            );
          });
        }

        // Always render center marker and flag label overlay
        const pt = project3D(guess.country.lat, guess.country.lng, radius, rotX, rotY, centerX, centerY);
        if (pt.visible) {
          // Center Marker Dot
          ctx.fillStyle = color.hex;
          ctx.shadowColor = color.hex;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          // Country Flag & Name Badge
          ctx.font = 'bold 11px sans-serif';
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = '#000000';
          ctx.shadowBlur = 4;
          ctx.textAlign = 'center';
          ctx.fillText(`${guess.country.flag} ${guess.country.nameTh}`, pt.x, pt.y - 12);
          ctx.shadowBlur = 0;
        }
      });

      // Render Target Country shape if Revealed / Solved
      if (targetCountry) {
        const isFound = guesses.some((g) => g.isCorrect);
        if (isFound) {
          const polygonRings = COUNTRY_POLYGONS[targetCountry.code];
          if (polygonRings) {
            polygonRings.forEach((ring) => {
              renderPolygonRing(
                ring.points,
                '#10b981',
                '#047857',
                3,
                20
              );
            });
          }
        }
      }

      animFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [rotX, rotY, zoom, guesses, targetCountry, isAutoSpinning, project3D]);

  // Mouse & Touch Drag Controls
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
    setIsAutoSpinning(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - lastMousePosRef.current.x;
    const deltaY = e.clientY - lastMousePosRef.current.y;

    setRotY((prev) => prev + deltaX * 0.4);
    setRotX((prev) => Math.max(-75, Math.min(75, prev - deltaY * 0.4)));

    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 1) {
      isDraggingRef.current = true;
      lastMousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      setIsAutoSpinning(false);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDraggingRef.current || e.touches.length !== 1) return;
    const deltaX = e.touches[0].clientX - lastMousePosRef.current.x;
    const deltaY = e.touches[0].clientY - lastMousePosRef.current.y;

    setRotY((prev) => prev + deltaX * 0.4);
    setRotX((prev) => Math.max(-75, Math.min(75, prev - deltaY * 0.4)));

    lastMousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  return (
    <div className={`relative bg-slate-900/90 border border-sky-800/60 rounded-3xl p-4 overflow-hidden shadow-2xl flex flex-col items-center ${className}`}>
      {/* Globe Top HUD Status & Controls Bar */}
      <div className="w-full flex items-center justify-between gap-2 mb-2 z-10 text-xs">
        <div className="flex items-center gap-1.5 bg-slate-800/90 px-3.5 py-1.5 rounded-full border border-sky-700/80 text-sky-200 font-bold tracking-wide">
          <Compass className="w-4 h-4 text-sky-400" />
          <span>GLOBLE 3D GLOBE</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setZoom((z) => Math.min(2.2, z + 0.2))}
            title="ขยายโลก"
            className="p-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(0.7, z - 0.2))}
            title="ย่อโลก"
            className="p-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsAutoSpinning(!isAutoSpinning)}
            title={isAutoSpinning ? 'หยุดหมุนอัตโนมัติ' : 'หมุนโลกอัตโนมัติ'}
            className={`p-2 rounded-xl border transition-colors cursor-pointer ${
              isAutoSpinning
                ? 'bg-sky-600/30 border-sky-500 text-sky-300'
                : 'bg-slate-800/90 border-slate-700 text-slate-400'
            }`}
          >
            {isAutoSpinning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={() => {
              setRotX(18);
              setRotY(-100);
              setZoom(1);
            }}
            title="รีเซ็ตมุมมองโลก"
            className="p-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700 cursor-pointer"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Interactive Canvas */}
      <div className="relative w-full aspect-square max-w-[420px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none">
        <canvas
          ref={canvasRef}
          width={450}
          height={450}
          className="w-full h-full object-contain touch-none"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUp}
        />

        {/* Drag Instruction Badge */}
        <div className="absolute bottom-2 px-3 py-1 rounded-full bg-slate-950/80 border border-sky-800/80 text-[11px] font-medium text-sky-200 pointer-events-none backdrop-blur-sm shadow-lg">
          🌍 หมุน ลาก และซูม เพื่อดูรูปทรงประเทศบนลูกโลก 3D
        </div>
      </div>

      {/* Proximity Color Legend Bar */}
      <div className="w-full mt-3 pt-3 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-5 gap-2 text-[10px] text-center font-bold">
        <div className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-xl bg-emerald-950/70 border border-emerald-700/80 text-emerald-300">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>เป้าหมาย (0 กม.)</span>
        </div>
        <div className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-xl bg-rose-950/70 border border-rose-700/80 text-rose-300">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
          <span>ร้อนมาก (&lt;1.5k)</span>
        </div>
        <div className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-xl bg-orange-950/70 border border-orange-700/80 text-orange-300">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500" />
          <span>อุ่น (&lt;3.5k)</span>
        </div>
        <div className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-xl bg-amber-950/70 border border-amber-700/80 text-amber-300">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span>ปานกลาง (&lt;7k)</span>
        </div>
        <div className="flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-xl bg-blue-950/70 border border-blue-700/80 text-blue-300 col-span-2 sm:col-span-1">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
          <span>ไกล (&gt;7k)</span>
        </div>
      </div>
    </div>
  );
};

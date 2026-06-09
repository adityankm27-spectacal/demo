"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, Link, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TimelineItem {
  id: number;
  title: string;
  date: string;
  content: string;
  category: string;
  icon: React.ElementType;
  relatedIds: number[];
  status: "completed" | "in-progress" | "pending";
  energy: number;
}

interface RadialOrbitalTimelineProps {
  timelineData: TimelineItem[];
}

export default function RadialOrbitalTimeline({
  timelineData,
}: RadialOrbitalTimelineProps) {
  const [mounted, setMounted] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Record<number, boolean>>({});
  const [rotationAngle, setRotationAngle] = useState<number>(0);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [pulseEffect, setPulseEffect] = useState<Record<number, boolean>>({});
  const [centerOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const orbitRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Record<number, HTMLDivElement | null>>({});

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!autoRotate) return;
    const timer = setInterval(() => {
      setRotationAngle((prev) => Number(((prev + 0.25) % 360).toFixed(3)));
    }, 50);
    return () => clearInterval(timer);
  }, [autoRotate]);

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === containerRef.current || e.target === orbitRef.current) {
      setExpandedItems({});
      setActiveNodeId(null);
      setPulseEffect({});
      setAutoRotate(true);
    }
  };

  const toggleItem = (id: number) => {
    setExpandedItems((prev) => {
      const newState = { ...prev };
      Object.keys(newState).forEach((k) => {
        if (parseInt(k) !== id) newState[parseInt(k)] = false;
      });
      newState[id] = !prev[id];

      if (!prev[id]) {
        setActiveNodeId(id);
        setAutoRotate(false);
        const relIds = getRelatedItems(id);
        const pulse: Record<number, boolean> = {};
        relIds.forEach((r) => { pulse[r] = true; });
        setPulseEffect(pulse);
        centerViewOnNode(id);
      } else {
        setActiveNodeId(null);
        setAutoRotate(true);
        setPulseEffect({});
      }
      return newState;
    });
  };

  const centerViewOnNode = (nodeId: number) => {
    if (!nodeRefs.current[nodeId]) return;
    const idx = timelineData.findIndex((i) => i.id === nodeId);
    setRotationAngle(270 - (idx / timelineData.length) * 360);
  };

  const calculateNodePosition = (index: number, total: number) => {
    const angle = ((index / total) * 360 + rotationAngle) % 360;
    const radius = 195;
    const radian = (angle * Math.PI) / 180;
    const x = radius * Math.cos(radian) + centerOffset.x;
    const y = radius * Math.sin(radian) + centerOffset.y;
    const zIndex = Math.round(100 + 50 * Math.cos(radian));
    // Nodes closer to the "front" (bottom of orbit) appear fully opaque
    const opacity = Math.max(0.45, Math.min(1, 0.45 + 0.55 * ((1 + Math.sin(radian)) / 2)));
    return { x, y, angle, zIndex, opacity };
  };

  const getRelatedItems = (id: number) =>
    timelineData.find((i) => i.id === id)?.relatedIds ?? [];

  const isRelatedToActive = (id: number) =>
    activeNodeId !== null && getRelatedItems(activeNodeId).includes(id);

  return (
    <div
      /* ─── Outer wrapper: blends with surrounding page ─── */
      className="relative w-full overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(207,250,254,0.55) 0%, rgba(255,255,255,0) 70%), " +
          "radial-gradient(ellipse 60% 50% at 20% 80%, rgba(52,211,153,0.12) 0%, transparent 60%), " +
          "radial-gradient(ellipse 55% 45% at 80% 15%, rgba(6,182,212,0.10) 0%, transparent 55%)",
      }}
    >
      {/* Decorative arc lines — very subtle, reinforce the orbital concept */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full"
        aria-hidden
        style={{ opacity: 0.07 }}
      >
        <ellipse
          cx="50%" cy="50%"
          rx="38%" ry="22%"
          fill="none" stroke="#0891b2" strokeWidth="1"
        />
        <ellipse
          cx="50%" cy="50%"
          rx="28%" ry="14%"
          fill="none" stroke="#059669" strokeWidth="0.8"
        />
      </svg>

      {/* ─── Canvas ─── */}
      <div
        className="w-full h-[620px] flex items-center justify-center"
        ref={containerRef}
        onClick={handleContainerClick}
      >
        <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
          <div
            className="absolute w-full h-full flex items-center justify-center"
            ref={orbitRef}
            style={{ perspective: "1000px" }}
          >

            {/* ─── Orbit ring ─── */}
            <div
              className="absolute rounded-full"
              style={{
                width: "390px",
                height: "390px",
                border: "1.5px solid rgba(8,145,178,0.18)",
                boxShadow: "0 0 40px 0 rgba(8,145,178,0.06) inset",
              }}
            />
            {/* Inner decorative ring */}
            <div
              className="absolute rounded-full"
              style={{
                width: "260px",
                height: "260px",
                border: "1px dashed rgba(5,150,105,0.12)",
              }}
            />

            {/* ─── Centre orb ─── */}
            <div className="absolute z-10 flex items-center justify-center" style={{ width: 72, height: 72 }}>
              {/* Outer glow ring */}
              <div
                className="absolute rounded-full animate-ping"
                style={{
                  width: 88, height: 88,
                  background: "radial-gradient(circle, rgba(8,145,178,0.18) 0%, transparent 70%)",
                }}
              />
              <div
                className="absolute rounded-full animate-ping"
                style={{
                  width: 108, height: 108,
                  background: "radial-gradient(circle, rgba(5,150,105,0.10) 0%, transparent 70%)",
                  animationDelay: "0.7s",
                }}
              />
              {/* Glass disc */}
              <div
                className="relative flex items-center justify-center rounded-full"
                style={{
                  width: 64, height: 64,
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(207,250,254,0.85) 100%)",
                  border: "1.5px solid rgba(8,145,178,0.25)",
                  boxShadow:
                    "0 4px 24px rgba(8,145,178,0.18), 0 1px 4px rgba(8,145,178,0.10), inset 0 1px 0 rgba(255,255,255,0.9)",
                }}
              >
                <Smile
                  size={26}
                  strokeWidth={1.6}
                  className="text-brand-600"
                />
              </div>
            </div>

            {/* ─── Patient nodes ─── */}
            {mounted && timelineData.map((item, index) => {
              const pos = calculateNodePosition(index, timelineData.length);
              const isExpanded = expandedItems[item.id];
              const isRelated = isRelatedToActive(item.id);
              const isPulsing = pulseEffect[item.id];
              const isHovered = hoveredId === item.id;
              const Icon = item.icon;

              return (
                <div
                  key={item.id}
                  ref={(el) => { nodeRefs.current[item.id] = el; }}
                  className="absolute transition-all duration-700 cursor-pointer select-none"
                  style={{
                    transform: `translate(${pos.x}px, ${pos.y}px)`,
                    zIndex: isExpanded ? 300 : pos.zIndex,
                    opacity: isExpanded ? 1 : pos.opacity,
                  }}
                  onClick={(e) => { e.stopPropagation(); toggleItem(item.id); }}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId(null)}
                >
                  {/* Satisfaction aura — grows with energy, pulses when related */}
                  <div
                    className={`absolute rounded-full transition-all duration-500 ${isPulsing ? "animate-pulse" : ""}`}
                    style={{
                      width:  `${item.energy * 0.4 + 44}px`,
                      height: `${item.energy * 0.4 + 44}px`,
                      left: `-${(item.energy * 0.4 + 44 - 40) / 2}px`,
                      top:  `-${(item.energy * 0.4 + 44 - 40) / 2}px`,
                      background: isExpanded || isRelated
                        ? "radial-gradient(circle, rgba(8,145,178,0.18) 0%, transparent 70%)"
                        : isHovered
                        ? "radial-gradient(circle, rgba(5,150,105,0.14) 0%, transparent 70%)"
                        : "radial-gradient(circle, rgba(8,145,178,0.08) 0%, transparent 70%)",
                    }}
                  />

                  {/* Node pill */}
                  <div
                    className="relative transition-all duration-300"
                    style={{
                      transform: isExpanded ? "scale(1.3)" : isHovered ? "scale(1.1)" : "scale(1)",
                    }}
                  >
                    <div
                      style={{
                        width: 44, height: 44,
                        borderRadius: "50%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        transition: "all 0.3s",
                        background: isExpanded
                          ? "linear-gradient(135deg, #0891b2 0%, #059669 100%)"
                          : isRelated
                          ? "linear-gradient(135deg, rgba(8,145,178,0.15) 0%, rgba(5,150,105,0.15) 100%)"
                          : isHovered
                          ? "linear-gradient(135deg, rgba(8,145,178,0.12) 0%, rgba(5,150,105,0.10) 100%)"
                          : "rgba(255,255,255,0.92)",
                        border: isExpanded
                          ? "2px solid rgba(8,145,178,0.4)"
                          : isRelated
                          ? "2px solid rgba(8,145,178,0.5)"
                          : "1.5px solid rgba(8,145,178,0.22)",
                        boxShadow: isExpanded
                          ? "0 0 0 4px rgba(8,145,178,0.12), 0 8px 20px rgba(8,145,178,0.20)"
                          : isRelated
                          ? "0 0 0 3px rgba(8,145,178,0.10), 0 4px 12px rgba(8,145,178,0.12)"
                          : isHovered
                          ? "0 4px 16px rgba(8,145,178,0.16)"
                          : "0 2px 8px rgba(8,145,178,0.10)",
                      }}
                    >
                      <Icon
                        size={16}
                        style={{
                          color: isExpanded
                            ? "#ffffff"
                            : isRelated
                            ? "#0891b2"
                            : "#0e7490",
                          transition: "color 0.2s",
                        }}
                      />
                    </div>
                  </div>

                  {/* Name label */}
                  <div
                    className="absolute whitespace-nowrap text-center transition-all duration-300"
                    style={{
                      top: 50,
                      left: "50%",
                      transform: `translateX(-50%) ${isExpanded ? "scale(1.1)" : "scale(1)"}`,
                      fontSize: "11px",
                      fontWeight: 600,
                      letterSpacing: "0.03em",
                      color: isExpanded ? "#0e7490" : isHovered ? "#0891b2" : "#3f6b78",
                    }}
                  >
                    {item.title}
                    {/* Treatment category pill */}
                    <div
                      style={{
                        marginTop: 3,
                        fontSize: "9px",
                        fontWeight: 500,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: isExpanded ? "#059669" : "rgba(63,107,120,0.65)",
                      }}
                    >
                      {item.date}
                    </div>
                  </div>

                  {/* ─── Expanded story card ─── */}
                  {isExpanded && (
                    <div
                      className="absolute left-1/2 -translate-x-1/2"
                      style={{ top: 78, zIndex: 400, width: 280 }}
                      onClick={(e) => e.stopPropagation()}
                    >
                      {/* Connector stem */}
                      <div
                        className="mx-auto"
                        style={{
                          width: 1,
                          height: 12,
                          background: "linear-gradient(to bottom, rgba(8,145,178,0.4), rgba(8,145,178,0.1))",
                        }}
                      />
                      <div
                        style={{
                          background: "rgba(255,255,255,0.96)",
                          backdropFilter: "blur(20px)",
                          WebkitBackdropFilter: "blur(20px)",
                          border: "1px solid rgba(8,145,178,0.18)",
                          borderRadius: 16,
                          boxShadow:
                            "0 4px 6px rgba(8,145,178,0.04), 0 20px 48px rgba(8,145,178,0.12), 0 1px 0 rgba(255,255,255,1) inset",
                          overflow: "hidden",
                        }}
                      >
                        {/* Card top accent bar */}
                        <div
                          style={{
                            height: 3,
                            background: "linear-gradient(90deg, #0891b2 0%, #059669 100%)",
                          }}
                        />

                        <div style={{ padding: "14px 16px 16px" }}>
                          {/* Header row */}
                          <div className="flex items-center justify-between mb-2">
                            <span
                              style={{
                                fontSize: "9px",
                                fontWeight: 700,
                                letterSpacing: "0.1em",
                                textTransform: "uppercase",
                                color: "#059669",
                                background: "rgba(5,150,105,0.08)",
                                border: "1px solid rgba(5,150,105,0.2)",
                                borderRadius: 20,
                                padding: "2px 8px",
                              }}
                            >
                              ✓ Verified Patient
                            </span>
                            <span
                              style={{
                                fontSize: "10px",
                                color: "#6b9aa6",
                                fontWeight: 500,
                              }}
                            >
                              {item.category}
                            </span>
                          </div>

                          {/* Name */}
                          <h3
                            style={{
                              fontSize: "14px",
                              fontWeight: 700,
                              color: "#0c3a47",
                              marginBottom: 8,
                              letterSpacing: "-0.01em",
                            }}
                          >
                            {item.title}
                          </h3>

                          {/* Quote */}
                          <p
                            style={{
                              fontSize: "12px",
                              lineHeight: 1.65,
                              color: "#3f6b78",
                            }}
                          >
                            &ldquo;{item.content}&rdquo;
                          </p>

                          {/* Related stories */}
                          {item.relatedIds.length > 0 && (
                            <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid rgba(8,145,178,0.08)" }}>
                              <div className="flex items-center gap-1 mb-2">
                                <Link size={9} style={{ color: "#6b9aa6" }} />
                                <span
                                  style={{ fontSize: "9px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b9aa6" }}
                                >
                                  Similar journeys
                                </span>
                              </div>
                              <div className="flex flex-wrap gap-1.5">
                                {item.relatedIds.map((relId) => {
                                  const rel = timelineData.find((i) => i.id === relId);
                                  return (
                                    <button
                                      key={relId}
                                      onClick={(e) => { e.stopPropagation(); toggleItem(relId); }}
                                      style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 4,
                                        fontSize: "10px",
                                        fontWeight: 600,
                                        color: "#0891b2",
                                        background: "rgba(8,145,178,0.06)",
                                        border: "1px solid rgba(8,145,178,0.18)",
                                        borderRadius: 99,
                                        padding: "3px 10px",
                                        cursor: "pointer",
                                        transition: "all 0.15s",
                                      }}
                                    >
                                      {rel?.title}
                                      <ArrowRight size={8} />
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

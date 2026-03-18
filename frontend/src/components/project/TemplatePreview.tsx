'use client';

import { Template } from '@erp/shared';

interface Props {
  template: Template;
  width?: number;
  height?: number;
  className?: string;
}

const COLORS = {
  frame: '#374151',
  frameLight: '#6B7280',
  glass: '#BFDBFE',
  glassStroke: '#93C5FD',
  louver: '#D1FAE5',
  louverStroke: '#6EE7B7',
  rail: '#F3F4F6',
  arrowFill: '#E0E7FF',
  arrowStroke: '#6366F1',
};

function GlassPanel({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  return (
    <>
      <rect x={x} y={y} width={w} height={h} fill={COLORS.glass} stroke={COLORS.glassStroke} strokeWidth={1.5} rx={2} />
      <line x1={x + 6} y1={y + 6} x2={x + w * 0.45} y2={y + h * 0.45} stroke={COLORS.glassStroke} strokeWidth={1} opacity={0.6} />
    </>
  );
}

function LouverPanel({ x, y, w, h }: { x: number; y: number; w: number; h: number }) {
  const slats = Math.max(3, Math.floor(h / 12));
  const gap = h / (slats + 1);
  return (
    <>
      <rect x={x} y={y} width={w} height={h} fill={COLORS.louver} stroke={COLORS.louverStroke} strokeWidth={1.5} rx={2} />
      {Array.from({ length: slats }, (_, i) => {
        const sy = y + gap * (i + 1);
        return <line key={i} x1={x + 4} y1={sy} x2={x + w - 4} y2={sy} stroke={COLORS.louverStroke} strokeWidth={2} />;
      })}
    </>
  );
}

function SlidingArrow({ cx, cy, pointing }: { cx: number; cy: number; pointing: 'left' | 'right' }) {
  const d = pointing === 'right'
    ? `M${cx - 5},${cy} L${cx + 5},${cy} M${cx + 2},${cy - 3} L${cx + 5},${cy} L${cx + 2},${cy + 3}`
    : `M${cx + 5},${cy} L${cx - 5},${cy} M${cx - 2},${cy - 3} L${cx - 5},${cy} L${cx - 2},${cy + 3}`;
  return <path d={d} stroke={COLORS.arrowStroke} strokeWidth={1.5} fill="none" strokeLinecap="round" />;
}

export function TemplatePreview({ template, width = 120, height = 80, className = '' }: Props) {
  const { design_type, panel_count, default_width_mm, default_height_mm } = template;

  // Aspect ratio from real dimensions
  const aspectH = (default_height_mm / default_width_mm) * width;
  const svgH = Math.min(Math.max(aspectH, 50), height * 1.6);
  const svgW = width;

  const frameT = 6; // frame thickness
  const innerX = frameT;
  const innerY = frameT;
  const innerW = svgW - frameT * 2;
  const innerH = svgH - frameT * 2;

  function renderPanels() {
    const panelW = innerW / panel_count;

    return Array.from({ length: panel_count }, (_, i) => {
      const px = innerX + panelW * i + 2;
      const py = innerY + 2;
      const pw = panelW - 4;
      const ph = innerH - 4;
      const cx = px + pw / 2;
      const cy = py + ph / 2;

      if (design_type === 'louver') {
        return <LouverPanel key={i} x={px} y={py} w={pw} h={ph} />;
      }
      if (design_type === 'sliding' && panel_count === 2) {
        return (
          <g key={i}>
            <GlassPanel x={px} y={py} w={pw} h={ph} />
            <SlidingArrow cx={cx} cy={cy} pointing={i === 0 ? 'right' : 'left'} />
          </g>
        );
      }
      // fixed / door
      return (
        <g key={i}>
          <GlassPanel x={px} y={py} w={pw} h={ph} />
          {design_type === 'door' && (
            <circle cx={px + pw - 8} cy={cy} r={3} fill={COLORS.frameLight} />
          )}
        </g>
      );
    });
  }

  const typeLabel: Record<string, string> = {
    fixed: 'Fixed',
    sliding: 'Sliding',
    louver: 'Louver',
    door: 'Door',
  };

  return (
    <div className={`flex flex-col items-center gap-1 ${className}`}>
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        width={svgW}
        height={svgH}
        style={{ display: 'block' }}
        role="img"
        aria-label={template.name}
      >
        {/* Outer frame */}
        <rect
          x={1} y={1}
          width={svgW - 2} height={svgH - 2}
          fill="none"
          stroke={COLORS.frame}
          strokeWidth={frameT - 2}
          rx={3}
        />
        {renderPanels()}
      </svg>
      <span className="text-[10px] font-medium text-gray-400 uppercase tracking-wide">
        {typeLabel[design_type]}
      </span>
    </div>
  );
}

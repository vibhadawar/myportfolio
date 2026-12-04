import type { ProjectItem } from '../../types/portfolio'

interface ProjectPreviewGraphicProps {
  visualType: ProjectItem['visualType']
  title: string
}

/**
 * Custom architectural schematic preview rendered as crisp inline SVG
 * for each of Vibha Dawar's flagship projects.
 */
export function ProjectPreviewGraphic({
  visualType,
  title,
}: ProjectPreviewGraphicProps) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-800/80 bg-[#070912]">
      <div className="bg-grid-subtle absolute inset-0 opacity-60" aria-hidden="true" />
      <div className="relative flex h-44 items-center justify-center p-4">
        {visualType === 'geonova' && (
          <svg
            viewBox="0 0 380 140"
            className="h-full w-full max-w-[380px]"
            role="img"
            aria-label={`${title} Earth observation segmentation pipeline schematic`}
          >
            <rect x="10" y="42" width="84" height="56" rx="8" fill="#10172b" stroke="#38bdf8" strokeOpacity="0.6" />
            <text x="52" y="66" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="JetBrains Mono, monospace">Satellite</text>
            <text x="52" y="81" textAnchor="middle" fill="#38bdf8" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Land Cover</text>

            <path d="M94 70 H130" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="4 3" />

            <rect x="130" y="38" width="106" height="64" rx="10" fill="#131932" stroke="#8b5cf6" strokeOpacity="0.7" />
            <text x="183" y="64" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontFamily="JetBrains Mono, monospace">OpenCV + NumPy</text>
            <text x="183" y="81" textAnchor="middle" fill="#34d399" fontSize="8.5" fontFamily="JetBrains Mono, monospace">~90% Consistency</text>

            <path d="M236 55 L276 34 M236 85 L276 106" stroke="#8b5cf6" strokeOpacity="0.65" strokeWidth="1.5" />

            <rect x="276" y="18" width="92" height="36" rx="7" fill="#0f1526" stroke="#60a5fa" strokeOpacity="0.55" />
            <text x="322" y="39" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">FastAPI + Leaflet</text>

            <rect x="276" y="86" width="92" height="36" rx="7" fill="#0f1526" stroke="#34d399" strokeOpacity="0.55" />
            <text x="322" y="107" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Recharts Delta</text>
          </svg>
        )}

        {visualType === 'intellisolve' && (
          <svg
            viewBox="0 0 360 140"
            className="h-full w-full max-w-[340px]"
            role="img"
            aria-label={`${title} EasyOCR and SymPy mathematical solver pipeline`}
          >
            <rect x="14" y="34" width="96" height="72" rx="8" fill="#0f1629" stroke="#60a5fa" strokeOpacity="0.6" />
            <text x="62" y="59" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="JetBrains Mono, monospace">Handwritten</text>
            <text x="62" y="77" textAnchor="middle" fill="#f8fafc" fontSize="12" fontFamily="JetBrains Mono, monospace">∫ x² dx</text>
            <text x="62" y="94" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="JetBrains Mono, monospace">~90% EasyOCR</text>

            <path d="M110 70 H138" stroke="#8b5cf6" strokeWidth="1.5" />

            <rect x="138" y="40" width="96" height="60" rx="9" fill="#131932" stroke="#8b5cf6" strokeOpacity="0.7" />
            <text x="186" y="65" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily="JetBrains Mono, monospace">SymPy + Gemini</text>
            <text x="186" y="81" textAnchor="middle" fill="#c4b5fd" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Step-by-Step</text>

            <path d="M234 70 H262" stroke="#60a5fa" strokeWidth="1.5" />

            <rect x="262" y="36" width="84" height="68" rx="8" fill="#0f1526" stroke="#3b82f6" strokeOpacity="0.55" />
            <path d="M276 86 Q 294 84, 306 64 T 334 48" fill="none" stroke="#60a5fa" strokeWidth="2" />
            <text x="304" y="96" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="JetBrains Mono, monospace">Recharts Plot</text>
          </svg>
        )}

        {visualType === 'collabverse' && (
          <svg
            viewBox="0 0 360 140"
            className="h-full w-full max-w-[340px]"
            role="img"
            aria-label={`${title} Web3 Solidity and IPFS sponsorship architecture`}
          >
            <rect x="16" y="20" width="94" height="38" rx="8" fill="#11172b" stroke="#60a5fa" strokeOpacity="0.65" />
            <text x="63" y="43" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Creator UI</text>

            <rect x="16" y="82" width="94" height="38" rx="8" fill="#11172b" stroke="#a78bfa" strokeOpacity="0.65" />
            <text x="63" y="105" textAnchor="middle" fill="#e2e8f0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">Sponsor UI</text>

            <path d="M110 39 L148 64 M110 101 L148 76" stroke="#60a5fa" strokeWidth="1.5" />

            <rect x="148" y="42" width="96" height="56" rx="9" fill="#131932" stroke="#8b5cf6" strokeOpacity="0.7" />
            <text x="196" y="65" textAnchor="middle" fill="#f8fafc" fontSize="10" fontFamily="JetBrains Mono, monospace">Solidity</text>
            <text x="196" y="81" textAnchor="middle" fill="#c4b5fd" fontSize="8.5" fontFamily="JetBrains Mono, monospace">Ethers.js + Auth</text>

            <path d="M244 70 H272" stroke="#34d399" strokeWidth="1.5" strokeDasharray="4 3" />

            <rect x="272" y="44" width="74" height="52" rx="8" fill="#0f1526" stroke="#34d399" strokeOpacity="0.6" />
            <text x="309" y="67" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="JetBrains Mono, monospace">IPFS</text>
            <text x="309" y="81" textAnchor="middle" fill="#34d399" fontSize="8" fontFamily="JetBrains Mono, monospace">Agreements</text>
          </svg>
        )}
      </div>
    </div>
  )
}

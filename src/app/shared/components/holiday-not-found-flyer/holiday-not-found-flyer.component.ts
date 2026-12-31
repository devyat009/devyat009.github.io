import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HolidayThemeService } from '../../services/holiday-theme.service';

@Component({
  selector: 'app-holiday-not-found-flyer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @switch (activeHoliday()) {
      @case ('christmas') {
        <!-- Santa Sleigh & Reindeer -->
        <svg viewBox="0 0 180 120" width="170" height="114" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Magic snow trail -->
          <path d="M5 72 Q40 66 75 74" stroke="rgba(186, 230, 253, 0.55)" stroke-width="2" stroke-dasharray="4 4" fill="none" />
          <!-- Sleigh runners -->
          <path d="M22 74 Q42 78 66 72 Q72 70 74 64" stroke="#fbbf24" stroke-width="3" fill="none" stroke-linecap="round" />
          <line x1="34" y1="66" x2="34" y2="74" stroke="#fbbf24" stroke-width="2.5" />
          <line x1="56" y1="66" x2="56" y2="73" stroke="#fbbf24" stroke-width="2.5" />
          <!-- Sleigh body -->
          <path d="M24 52 L64 52 Q68 68 52 68 L28 68 Q20 68 24 52 Z" fill="#dc2626" stroke="#fbbf24" stroke-width="1.5" />
          <!-- Gifts & Santa -->
          <rect x="28" y="42" width="12" height="10" rx="1.5" fill="#10b981" />
          <line x1="34" y1="42" x2="34" y2="52" stroke="#fbbf24" stroke-width="2" />
          <circle cx="50" cy="43" r="6.5" fill="#fde68a" />
          <path d="M44 40 C46 31, 56 31, 59 37 Z" fill="#dc2626" />
          <rect x="43" y="38" width="14" height="3" rx="1.5" fill="#f8fafc" />
          <circle cx="60" cy="37" r="2.2" fill="#f8fafc" />
          <!-- Reins -->
          <path d="M64 54 Q90 60 116 54" stroke="#fbbf24" stroke-width="1.2" fill="none" />
          <!-- Reindeer -->
          <ellipse cx="130" cy="60" rx="13" ry="7.5" fill="#92400e" />
          <path d="M122 66 L118 76 M128 66 L126 76 M136 66 L140 76 M140 64 L147 73" stroke="#78350f" stroke-width="2.5" stroke-linecap="round" />
          <circle cx="144" cy="49" r="5.5" fill="#92400e" />
          <!-- Antlers -->
          <path d="M142 44 L138 35 M140 39 L135 38 M145 44 L149 35 M147 39 L152 38" stroke="#d97706" stroke-width="1.8" stroke-linecap="round" />
          <!-- Rudolph glowing red nose -->
          <circle class="ufo-light l3" cx="150" cy="50" r="2.6" fill="#ef4444" />
        </svg>
      }
      @case ('halloween') {
        <!-- Witch flying on a Broomstick -->
        <svg viewBox="0 0 180 120" width="170" height="114" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Spooky purple moon glow behind witch -->
          <circle cx="92" cy="52" r="32" fill="rgba(168, 85, 247, 0.22)" />
          <!-- Broomstick -->
          <path d="M20 76 L142 58" stroke="#b45309" stroke-width="4" stroke-linecap="round" />
          <path d="M18 76 L4 66 L10 77 L5 86 L22 79 Z" fill="#eab308" stroke="#ca8a04" stroke-width="1" />
          <!-- Witch cloak & body -->
          <path d="M68 68 L84 44 L104 48 L96 68 Z" fill="#1e1b2e" stroke="rgba(196, 181, 253, 0.55)" stroke-width="1.2" />
          <!-- Witch head -->
          <circle cx="95" cy="40" r="7" fill="#86efac" />
          <!-- Witch hat -->
          <ellipse cx="95" cy="34" rx="14" ry="3.2" fill="#1e1b2e" stroke="#a855f7" stroke-width="1" />
          <path d="M87 34 L94 14 L102 34 Z" fill="#1e1b2e" stroke="rgba(196, 181, 253, 0.45)" stroke-width="1" />
          <path d="M88 31 Q95 32.5 102 31" stroke="#f97316" stroke-width="2.2" fill="none" />
          <!-- Mini black cat on broom front -->
          <circle cx="118" cy="55" r="4.5" fill="#1e1b2e" stroke="rgba(196, 181, 253, 0.45)" stroke-width="1" />
          <polygon points="115,52 114,46 118,50" fill="#1e1b2e" />
          <polygon points="121,52 122,46 118,50" fill="#1e1b2e" />
          <circle cx="119.5" cy="54.5" r="0.9" fill="#fbbf24" />
        </svg>
      }
      @case ('new-year') {
        <!-- Golden New Year Rocket -->
        <svg viewBox="0 0 180 120" width="170" height="114" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Sparkle exhaust -->
          <polygon class="tractor-beam" points="48,62 15,50 22,64 12,76 48,70" fill="#fbbf24" opacity="0.85" />
          <!-- Rocket body tilted slightly -->
          <g transform="rotate(-10 95 60)">
            <rect x="52" y="48" width="68" height="24" rx="8" fill="#1e293b" stroke="#fbbf24" stroke-width="2" />
            <polygon points="120,46 148,60 120,74" fill="#fbbf24" />
            <path d="M68 48 L80 72 M92 48 L104 72" stroke="#f59e0b" stroke-width="4" />
            <circle class="ufo-light l3" cx="154" cy="54" r="3" fill="#fef08a" />
            <circle class="ufo-light l1" cx="158" cy="64" r="2.2" fill="#e2e8f0" />
          </g>
        </svg>
      }
      @case ('carnival') {
        <!-- Flying Carnival Mask -->
        <svg viewBox="0 0 180 120" width="170" height="114" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Colorful feathers -->
          <path d="M88 46 Q68 16 52 24 Q68 40 84 48" fill="#ff006e" />
          <path d="M90 44 Q88 10 94 12 Q98 28 94 44" fill="#ffbe0b" />
          <path d="M94 46 Q114 16 128 24 Q112 40 96 48" fill="#06d6a0" />
          <!-- Mask -->
          <path d="M46 56 Q68 40 90 52 Q112 40 134 56 Q128 76 106 72 Q96 68 90 62 Q84 68 74 72 Q52 76 46 56 Z" fill="#8338ec" stroke="#ffbe0b" stroke-width="2.2" />
          <!-- Eye cutouts -->
          <ellipse cx="70" cy="57" rx="10" ry="5.5" fill="#0f172a" />
          <ellipse cx="110" cy="57" rx="10" ry="5.5" fill="#0f172a" />
          <circle class="ufo-light l2" cx="90" cy="54" r="3.5" fill="#ffbe0b" />
        </svg>
      }
      @case ('easter') {
        <!-- Easter Bunny in Hot-Air Egg Balloon -->
        <svg viewBox="0 0 180 120" width="170" height="114" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Egg Balloon -->
          <ellipse cx="90" cy="40" rx="26" ry="32" fill="#f9bec7" stroke="#f472b6" stroke-width="1.5" />
          <path d="M66 34 Q78 28 90 34 Q102 40 114 34" stroke="#bde0fe" stroke-width="5" fill="none" />
          <path d="M67 48 Q78 54 90 48 Q102 42 113 48" stroke="#fcf6bd" stroke-width="4.5" fill="none" />
          <!-- Ropes -->
          <line x1="76" y1="68" x2="80" y2="86" stroke="#cbd5e1" stroke-width="1.3" />
          <line x1="104" y1="68" x2="100" y2="86" stroke="#cbd5e1" stroke-width="1.3" />
          <!-- Bunny ears & head peeking out of basket -->
          <ellipse cx="85" cy="77" rx="2.5" ry="6" transform="rotate(-8 85 77)" fill="#f8fafc" />
          <ellipse cx="95" cy="77" rx="2.5" ry="6" transform="rotate(8 95 77)" fill="#f8fafc" />
          <circle cx="90" cy="84" r="6" fill="#f8fafc" />
          <circle cx="88" cy="83" r="1" fill="#1e293b" />
          <circle cx="92" cy="83" r="1" fill="#1e293b" />
          <!-- Basket -->
          <rect x="78" y="86" width="24" height="14" rx="3" fill="#d97706" stroke="#92400e" stroke-width="1.5" />
        </svg>
      }
      @case ('birthday') {
        <!-- Floating Birthday Balloons Bunch -->
        <svg viewBox="0 0 180 120" width="170" height="114" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Strings -->
          <path d="M68 62 Q78 86 90 108 M90 56 Q90 82 90 108 M112 64 Q102 86 90 108" stroke="#cbd5e1" stroke-width="1.4" fill="none" />
          <!-- Balloons -->
          <ellipse cx="66" cy="42" rx="16" ry="20" fill="#ec4899" />
          <ellipse cx="114" cy="44" rx="16" ry="20" fill="#38bdf8" />
          <ellipse cx="90" cy="34" rx="18" ry="23" fill="#fbbf24" />
          <!-- Highlights -->
          <ellipse cx="60" cy="34" rx="3" ry="6" transform="rotate(-15 60 34)" fill="rgba(255,255,255,0.45)" />
          <ellipse cx="83" cy="25" rx="3.5" ry="7" transform="rotate(-15 83 25)" fill="rgba(255,255,255,0.45)" />
          <ellipse cx="108" cy="36" rx="3" ry="6" transform="rotate(-15 108 36)" fill="rgba(255,255,255,0.45)" />
        </svg>
      }
      @case ('programmers-day') {
        <!-- Flying Retro Terminal 404 -->
        <svg viewBox="0 0 180 120" width="170" height="114" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <rect x="34" y="28" width="112" height="66" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2.5" />
          <rect x="42" y="36" width="96" height="50" rx="5" fill="#022c22" />
          <text x="90" y="60" text-anchor="middle" font-family="monospace" font-size="16" font-weight="bold" fill="#34d399">&lt;404/&gt;</text>
          <text x="90" y="76" text-anchor="middle" font-family="monospace" font-size="9" fill="#6ee7b7">0x100 = 256</text>
          <circle class="ufo-light l2" cx="44" cy="32" r="2" fill="#ef4444" />
          <circle class="ufo-light l3" cx="51" cy="32" r="2" fill="#fbbf24" />
          <circle class="ufo-light l4" cx="58" cy="32" r="2" fill="#10b981" />
        </svg>
      }
      @case ('festa-junina') {
        <!-- Balão Junino (São João Hot Air Balloon) -->
        <svg viewBox="0 0 180 120" width="170" height="114" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <!-- Lantern glow -->
          <circle class="thruster-core" cx="90" cy="84" r="12" fill="rgba(255, 190, 11, 0.35)" />
          <!-- Balloon diamond body -->
          <polygon points="90,12 122,48 104,80 76,80 58,48" fill="#ef476f" stroke="#ffd166" stroke-width="1.5" />
          <polygon points="90,12 104,48 96,80 84,80 76,48" fill="#ffd166" />
          <polygon points="90,12 95,48 90,80 85,48" fill="#06d6a0" />
          <!-- Hanging streamers -->
          <line x1="78" y1="80" x2="74" y2="104" stroke="#ffd166" stroke-width="2" stroke-dasharray="3 2" />
          <line x1="90" y1="80" x2="90" y2="108" stroke="#ef476f" stroke-width="2" stroke-dasharray="3 2" />
          <line x1="102" y1="80" x2="106" y2="104" stroke="#118ab2" stroke-width="2" stroke-dasharray="3 2" />
          <!-- Warm flame -->
          <ellipse cx="90" cy="83" rx="5" ry="3.5" fill="#ffbe0b" />
        </svg>
      }
      @default {
        <!-- Default Alien UFO Ship -->
        <svg viewBox="0 0 180 120" width="170" height="114" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="tractorBeam" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#596dc7" stop-opacity="0.55" />
              <stop offset="50%" stop-color="#4fd1c5" stop-opacity="0.25" />
              <stop offset="100%" stop-color="#4fd1c5" stop-opacity="0" />
            </linearGradient>
            <radialGradient id="domeGlass" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#e6fffa" stop-opacity="0.85" />
              <stop offset="55%" stop-color="#81e6d9" stop-opacity="0.45" />
              <stop offset="100%" stop-color="#596dc7" stop-opacity="0.65" />
            </radialGradient>
            <linearGradient id="hullTop" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#a3bffa" />
              <stop offset="45%" stop-color="#596dc7" />
              <stop offset="100%" stop-color="#1e2246" />
            </linearGradient>
            <linearGradient id="hullBottom" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#2d3748" />
              <stop offset="100%" stop-color="#161735" />
            </linearGradient>
            <linearGradient id="HullRim" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stop-color="#4fd1c5" stop-opacity="0.6" />
              <stop offset="50%" stop-color="#90cdf4" stop-opacity="0.95" />
              <stop offset="100%" stop-color="#4fd1c5" stop-opacity="0.6" />
            </linearGradient>
            <radialGradient id="alienSkin" cx="45%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#9ae6b4" />
              <stop offset="70%" stop-color="#48bb78" />
              <stop offset="100%" stop-color="#276749" />
            </radialGradient>
          </defs>

          <polygon class="tractor-beam" points="65,58 115,58 145,118 35,118" fill="url(#tractorBeam)" />
          <ellipse class="thruster-core" cx="90" cy="59" rx="22" ry="5" fill="#4fd1c5" opacity="0.85" />
          <ellipse cx="90" cy="57" rx="34" ry="8" fill="url(#hullBottom)" />

          <g class="alien-pilot">
            <line x1="90" y1="22" x2="90" y2="14" stroke="#48bb78" stroke-width="2" stroke-linecap="round" />
            <circle class="antenna-tip" cx="90" cy="13" r="2.8" fill="#68d391" />
            <path d="M 80 30 C 80 20, 100 20, 100 30 C 100 36, 94 42, 90 42 C 86 42, 80 36, 80 30 Z" fill="url(#alienSkin)" />
            <ellipse cx="85.5" cy="31" rx="3.2" ry="4.5" transform="rotate(-14 85.5 31)" fill="#101010" />
            <ellipse cx="94.5" cy="31" rx="3.2" ry="4.5" transform="rotate(14 94.5 31)" fill="#101010" />
            <circle cx="84.5" cy="29.5" r="1.1" fill="#ffffff" />
            <circle cx="93.5" cy="29.5" r="1.1" fill="#ffffff" />
            <circle cx="86.5" cy="32.5" r="0.5" fill="#ffffff" opacity="0.8" />
            <circle cx="95.5" cy="32.5" r="0.5" fill="#ffffff" opacity="0.8" />
            <path d="M 88 37 Q 90 38.5 92 37" stroke="#1a202c" stroke-width="1" fill="none" stroke-linecap="round" />
            <path d="M 79 44 Q 90 39 101 44" fill="#596dc7" />
          </g>

          <path d="M 58 43 C 58 12, 122 12, 122 43 Z" fill="url(#domeGlass)" stroke="rgba(255,255,255,0.45)" stroke-width="1" />
          <path d="M 66 37 C 68 21, 86 18, 95 19" stroke="#ffffff" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.65" />
          <ellipse cx="90" cy="48" rx="68" ry="13" fill="url(#hullTop)" />
          <ellipse cx="90" cy="49" rx="72" ry="5" fill="url(#HullRim)" />
          <ellipse cx="90" cy="43" rx="36" ry="5.5" fill="#161735" opacity="0.55" />
          <circle class="ufo-light l1" cx="34" cy="49" r="3" fill="#ffe066" />
          <circle class="ufo-light l2" cx="58" cy="53" r="3.4" fill="#4fd1c5" />
          <circle class="ufo-light l3" cx="90" cy="54.5" r="3.8" fill="#ffe066" />
          <circle class="ufo-light l4" cx="122" cy="53" r="3.4" fill="#4fd1c5" />
          <circle class="ufo-light l5" cx="146" cy="49" r="3" fill="#ffe066" />
        </svg>
      }
    }
  `,
})
export class HolidayNotFoundFlyerComponent {
  private readonly holidayService = inject(HolidayThemeService);
  readonly activeHoliday = this.holidayService.activeHoliday;
}

import { AfterViewInit, Component, ElementRef, Inject, OnDestroy, PLATFORM_ID, ViewChild } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-neural-background',
  standalone: false,
  templateUrl: './neural-background.component.html',
  styleUrl: './neural-background.component.scss',
})
export class NeuralBackgroundComponent implements AfterViewInit, OnDestroy {
  @ViewChild('latentCanvas') canvasRef?: ElementRef<HTMLCanvasElement>;

  private animId: number | null = null;
  private resizeListener?: () => void;
  private pointerListener?: (e: PointerEvent) => void;
  private width = 1280;
  private height = 720;
  private prefersReduced = false;
  private readonly pointer = { x: -999, y: -999, tx: -999, ty: -999 };
  private readonly stars = Array.from({ length: 64 }, (_, i) => {
    const layer = i < 32 ? 0 : i < 52 ? 1 : 2;
    return {
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * (0.000032 + layer * 0.000022),
      vy: (Math.random() - 0.5) * (0.000032 + layer * 0.000022),
      r: layer === 0 ? 0.7 : layer === 1 ? 1.0 : 1.35,
      layer,
      phase: Math.random() * Math.PI * 2,
    };
  });

  constructor(
    private readonly themeService: ThemeService,
    @Inject(PLATFORM_ID) private readonly platformId: object,
  ) {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId) || !this.canvasRef) {
      return;
    }

    this.prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.resizeCanvas();

    this.resizeListener = () => this.resizeCanvas();
    this.pointerListener = (e: PointerEvent) => {
      this.pointer.tx = e.clientX;
      this.pointer.ty = e.clientY;
    };
    window.addEventListener('resize', this.resizeListener);
    window.addEventListener('pointermove', this.pointerListener, { passive: true });

    const loop = (t: number) => {
      this.draw(t);
      if (!this.prefersReduced) {
        this.animId = requestAnimationFrame(loop);
      }
    };
    this.animId = requestAnimationFrame(loop);
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (this.animId !== null) {
      cancelAnimationFrame(this.animId);
    }
    if (this.resizeListener) {
      window.removeEventListener('resize', this.resizeListener);
    }
    if (this.pointerListener) {
      window.removeEventListener('pointermove', this.pointerListener);
    }
  }

  private resizeCanvas(): void {
    const el = this.canvasRef?.nativeElement;
    if (!el) {
      return;
    }
    const ctx = el.getContext('2d');
    if (!ctx) {
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    el.width = Math.round(this.width * dpr);
    el.height = Math.round(this.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (this.prefersReduced) {
      this.draw(0);
    }
  }

  private draw(t: number): void {
    const el = this.canvasRef?.nativeElement;
    const ctx = el?.getContext('2d');
    if (!ctx) {
      return;
    }

    const dark = this.themeService.isDarkMode();
    ctx.clearRect(0, 0, this.width, this.height);
    this.pointer.x += (this.pointer.tx - this.pointer.x) * 0.09;
    this.pointer.y += (this.pointer.ty - this.pointer.y) * 0.09;

    if (this.pointer.x > -200) {
      const grad = ctx.createRadialGradient(this.pointer.x, this.pointer.y, 0, this.pointer.x, this.pointer.y, 240);
      grad.addColorStop(0, dark ? 'rgba(102,174,255,0.06)' : 'rgba(27,90,209,0.045)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, this.width, this.height);
    }

    const coords = this.stars.map((st) => {
      if (!this.prefersReduced) {
        st.x = (st.x + st.vx + 1) % 1;
        st.y = (st.y + st.vy + 1) % 1;
      }
      return { x: st.x * this.width, y: st.y * this.height, st };
    });

    if (this.pointer.x > -200) {
      const near = coords.filter((c) => Math.hypot(c.x - this.pointer.x, c.y - this.pointer.y) < 175);
      ctx.lineWidth = 0.7;
      for (let i = 0; i < near.length; i++) {
        for (let j = i + 1; j < near.length; j++) {
          const d = Math.hypot(near[i].x - near[j].x, near[i].y - near[j].y);
          if (d < 130) {
            const alpha = (1 - d / 130) * 0.22;
            ctx.strokeStyle = dark
              ? `rgba(140,195,255,${alpha.toFixed(3)})`
              : `rgba(27,90,209,${(alpha * 0.7).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(near[i].x, near[i].y);
            ctx.lineTo(near[j].x, near[j].y);
            ctx.stroke();
          }
        }
      }
    }

    coords.forEach(({ x, y, st }) => {
      const scint = 0.85 + Math.sin(t * 0.001 + st.phase) * 0.15;
      const a = (st.layer === 0 ? 0.2 : st.layer === 1 ? 0.34 : 0.56) * scint;
      ctx.fillStyle = dark
        ? `rgba(235,243,255,${a.toFixed(3)})`
        : `rgba(30,41,59,${(a * 0.45).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, st.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }
}

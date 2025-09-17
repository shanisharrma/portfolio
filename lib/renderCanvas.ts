/* -------------------------
   Utility Classes & Types
------------------------- */

interface OscillatorConfig {
  phase?: number;
  offset?: number;
  frequency?: number;
  amplitude?: number;
}

class Oscillator {
  private phase: number;
  private offset: number;
  private frequency: number;
  private amplitude: number;
  private valueInternal: number;

  constructor(config: OscillatorConfig = {}) {
    this.phase = config.phase ?? 0;
    this.offset = config.offset ?? 0;
    this.frequency = config.frequency ?? 0.001;
    this.amplitude = config.amplitude ?? 1;
    this.valueInternal = this.offset;
  }

  update(): number {
    this.phase += this.frequency;
    this.valueInternal = this.offset + Math.sin(this.phase) * this.amplitude;
    return this.valueInternal;
  }

  value(): number {
    return this.valueInternal;
  }
}

interface NodeProps {
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
}

class Node {
  x: number;
  y: number;
  vx: number;
  vy: number;

  constructor(props: NodeProps = {}) {
    this.x = props.x ?? 0;
    this.y = props.y ?? 0;
    this.vx = props.vx ?? 0;
    this.vy = props.vy ?? 0;
  }
}

interface LineConfig {
  spring: number;
}

class Line {
  private spring: number;
  private friction: number;
  private nodes: Node[];

  constructor(config: LineConfig) {
    this.spring = config.spring + 0.1 * Math.random() - 0.05;
    this.friction = E.friction + 0.01 * Math.random() - 0.005;
    this.nodes = [];

    for (let i = 0; i < E.size; i++) {
      const node = new Node({ x: pos.x, y: pos.y });
      this.nodes.push(node);
    }
  }

  update(): void {
    let springForce = this.spring;
    let t = this.nodes[0];

    t.vx += (pos.x - t.x) * springForce;
    t.vy += (pos.y - t.y) * springForce;

    for (let i = 0; i < this.nodes.length; i++) {
      t = this.nodes[i];
      if (i > 0) {
        const prev = this.nodes[i - 1];
        t.vx += (prev.x - t.x) * springForce;
        t.vy += (prev.y - t.y) * springForce;
        t.vx += prev.vx * E.dampening;
        t.vy += prev.vy * E.dampening;
      }
      t.vx *= this.friction;
      t.vy *= this.friction;
      t.x += t.vx;
      t.y += t.vy;
      springForce *= E.tension;
    }
  }

  draw(ctx: CanvasRenderingContext2D): void {
    let e: Node;
    let t: Node;

    let n = this.nodes[0].x;
    let i = this.nodes[0].y;

    ctx.beginPath();
    ctx.moveTo(n, i);

    for (let a = 1; a < this.nodes.length - 2; a++) {
      e = this.nodes[a];
      t = this.nodes[a + 1];
      n = 0.5 * (e.x + t.x);
      i = 0.5 * (e.y + t.y);
      ctx.quadraticCurveTo(e.x, e.y, n, i);
    }

    e = this.nodes[this.nodes.length - 2];
    t = this.nodes[this.nodes.length - 1];
    ctx.quadraticCurveTo(e.x, e.y, t.x, t.y);

    ctx.stroke();
    ctx.closePath();
  }
}

/* -------------------------
   Globals
------------------------- */
let ctx: CanvasRenderingContext2D & { running?: boolean; frame?: number };
let f: Oscillator;
const pos: { x: number; y: number } = { x: 0, y: 0 };
let lines: Line[] = [];

const E = {
  debug: true,
  friction: 0.5,
  trails: 80,
  size: 50,
  dampening: 0.025,
  tension: 0.99,
};

/* -------------------------
   Handlers
------------------------- */

function onMousemove(e: MouseEvent | TouchEvent): void {
  function createLines(): void {
    lines = [];
    for (let i = 0; i < E.trails; i++) {
      lines.push(new Line({ spring: 0.45 + (i / E.trails) * 0.025 }));
    }
  }

  function setPos(ev: MouseEvent | TouchEvent): void {
    if ("touches" in ev) {
      pos.x = ev.touches[0].pageX;
      pos.y = ev.touches[0].pageY;
    } else {
      pos.x = ev.clientX;
      pos.y = ev.clientY;
    }
    ev.preventDefault();
  }

  function handleTouchStart(ev: TouchEvent): void {
    if (ev.touches.length === 1) {
      pos.x = ev.touches[0].pageX;
      pos.y = ev.touches[0].pageY;
    }
  }

  document.removeEventListener("mousemove", onMousemove);
  document.removeEventListener("touchstart", onMousemove);
  document.addEventListener("mousemove", setPos);
  document.addEventListener("touchmove", setPos);
  document.addEventListener("touchstart", handleTouchStart);

  setPos(e);
  createLines();
  render();
}

function render(): void {
  if (ctx.running) {
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    ctx.globalCompositeOperation = "lighter";
    ctx.strokeStyle = `hsla(${Math.round(f.update())},100%,50%,0.025)`;
    ctx.lineWidth = 10;

    for (let i = 0; i < E.trails; i++) {
      const line = lines[i];
      line.update();
      line.draw(ctx);
    }

    ctx.frame!++;
    window.requestAnimationFrame(render);
  }
}

function resizeCanvas(): void {
  ctx.canvas.width = window.innerWidth - 20;
  ctx.canvas.height = window.innerHeight;
}

export const renderCanvas = (): void => {
  const canvas = document.getElementById("canvas") as HTMLCanvasElement;
  ctx = canvas.getContext("2d") as typeof ctx;

  ctx.running = true;
  ctx.frame = 1;

  f = new Oscillator({
    phase: Math.random() * 2 * Math.PI,
    amplitude: 85,
    frequency: 0.0015,
    offset: 285,
  });

  document.addEventListener("mousemove", onMousemove);
  document.addEventListener("touchstart", onMousemove);
  document.body.addEventListener("orientationchange", resizeCanvas);
  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("focus", () => {
    if (!ctx.running) {
      ctx.running = true;
      render();
    }
  });
  window.addEventListener("blur", () => {
    ctx.running = true;
  });

  resizeCanvas();
};

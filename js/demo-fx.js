// Demo effects for the page, demoscene style, drawn in WebGL: any <canvas data-demofx="..."> becomes a small screen.
// Adapted from the background effects of arcanist.sh (static/js/bg-effects.js there), as figures rather than backdrops.
//   sine  : the classic plasma, a sum of sine waves over x and y turned into a colour from a cycling palette, drawn at
//           a low resolution and scaled up without smoothing, the way it looked on a VGA screen.
//   silk  : fractal noise (the same noise added at halving scales) warped through itself: a plasma that is a fractal.
//   julia : a Julia set whose parameter orbits the edge of the Mandelbrot set, so the shape keeps changing.
// The palette is the site's: ink, teal, gold, cream. Each screen pauses off-screen, in background tabs, and with its
// button; prefers-reduced-motion gets a single still frame. The script may be included more than once on a page.
(function () {
  if (window.__demofx) return;
  window.__demofx = true;

  var HEAD = [
    'precision highp float;',
    'uniform vec2 res;uniform float t;',
    'vec3 pal(float k){',
    '  vec3 ink=vec3(.043,.078,.071),deep=vec3(.06,.33,.35),teal=vec3(.45,.84,.86),gold=vec3(.94,.82,.58),cream=vec3(.96,.94,.87);',
    '  k=fract(k);',
    '  if(k<.25)return mix(ink,deep,k*4.);',
    '  if(k<.5)return mix(deep,teal,(k-.25)*4.);',
    '  if(k<.75)return mix(teal,gold,(k-.5)*4.);',
    '  return mix(gold,mix(cream,ink,(k-.75)*4.),(k-.75)*4.);',
    '}',
    'mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}'
  ].join('\n');

  var FX = {
    sine: {
      scale: 0.22, pixel: true,
      fn: '',
      body: [
        // The same four waves as the C on the page, on a 320-pixel-wide grid; the palette cycles with time.
        'vec2 px=uv*160.;float tt=t*24.;',
        'float v=sin(px.x/16.)+sin(px.y/8.)+sin((px.x+px.y+tt)/16.)+sin(length(px+vec2(40.*sin(t*.4),30.*cos(t*.3)))/8.);',
        'col=pal((v+4.)/8.+t*.08);'
      ].join('\n')
    },
    silk: {
      scale: 0.5,
      fn: [
        'float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}',
        'float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}',
        'float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<6;i++){v+=a*noise(p);p=rot(.6)*p*2.02;a*=.5;}return v;}'
      ].join('\n'),
      body: [
        'vec2 p=uv*2.2;',
        'vec2 q=vec2(fbm(p+vec2(0.,t*.06)),fbm(p+vec2(5.2,1.3)-t*.05));',
        'vec2 r=vec2(fbm(p+3.*q+vec2(1.7,9.2)+t*.04),fbm(p+3.*q+vec2(8.3,2.8)));',
        'float f=fbm(p+3.*r);',
        'col=pal(f*1.1+length(q)*.25+t*.01);'
      ].join('\n')
    },
    julia: {
      scale: 0.6,
      fn: '',
      body: [
        'uv=rot(t*0.03)*uv;uv*=1.5+0.12*sin(t*0.07);',
        'float ph=t*0.05+0.9;vec2 c=0.7885*vec2(cos(ph),sin(ph));',
        'vec2 z=uv;float n=0.;',
        'for(int i=0;i<128;i++){z=vec2(z.x*z.x-z.y*z.y,2.*z.x*z.y)+c;if(dot(z,z)>256.)break;n+=1.;}',
        'col=pal(0.);',
        'if(n<128.){float mu=n+1.-log2(log(length(z)));float v=clamp(mu/128.,0.,1.);',
        ' col=mix(pal(0.),pal(.3+mu*.035-t*.06),smoothstep(.0,.25,v));}'
      ].join('\n')
    }
  };

  function source(fx) {
    return HEAD + '\n' + fx.fn + '\nvoid main(){\n  vec2 uv=(gl_FragCoord.xy-0.5*res)/res.y;\n  vec3 col=vec3(0.);\n' +
      fx.body + '\n  gl_FragColor=vec4(col,1.);\n}';
  }

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var views = [];

  function init() {
    document.querySelectorAll('canvas[data-demofx]').forEach(function (canvas) {
      if (canvas.__demofx) return;
      canvas.__demofx = true;
      var fx = FX[canvas.getAttribute('data-demofx')];
      if (!fx) return;
      var gl = canvas.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power', preserveDrawingBuffer: true });
      var fig = canvas.closest('.demofx');
      if (!gl) { if (fig) fig.classList.add('demofx--off'); return; }
      function shader(type, src) {
        var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      }
      var v = shader(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}');
      var f = shader(gl.FRAGMENT_SHADER, source(fx));
      if (!v || !f) { if (fig) fig.classList.add('demofx--off'); return; }
      var prog = gl.createProgram(); gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { if (fig) fig.classList.add('demofx--off'); return; }
      gl.useProgram(prog);
      var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      if (fx.pixel) canvas.classList.add('demofx__screen--pixel');
      var view = { canvas: canvas, gl: gl, scale: fx.scale, visible: false, paused: false, time: 20, last: 0,
        uRes: gl.getUniformLocation(prog, 'res'), uT: gl.getUniformLocation(prog, 't') };
      var btn = fig && fig.querySelector('[data-demofx-toggle]');
      if (btn) {
        btn.hidden = false;
        btn.addEventListener('click', function () {
          view.paused = !view.paused;
          btn.setAttribute('aria-pressed', view.paused ? 'true' : 'false');
          btn.textContent = view.paused ? (btn.getAttribute('data-play') || 'Play') : (btn.getAttribute('data-pause') || 'Pause');
          kick();
        });
      }
      views.push(view);
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (entries) {
          entries.forEach(function (e) { view.visible = e.isIntersecting; });
          kick();
        }).observe(canvas);
      } else {
        view.visible = true;
      }
      draw(view);
    });
  }

  function draw(view) {
    var c = view.canvas, gl = view.gl, r = c.getBoundingClientRect();
    var d = Math.min(window.devicePixelRatio || 1, 2) * view.scale;
    var w = Math.max(1, Math.round(r.width * d)), h = Math.max(1, Math.round(r.height * d));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; gl.viewport(0, 0, w, h); }
    gl.uniform2f(view.uRes, w, h);
    gl.uniform1f(view.uT, view.time);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  var raf = 0, prev = 0;
  function running(v) { return v.visible && !v.paused; }
  function loop(now) {
    raf = 0;
    if (document.hidden || reduce.matches || !views.some(running)) { prev = 0; return; }
    var dt = prev ? Math.min((now - prev) / 1000, 0.1) : 0;
    prev = now;
    views.forEach(function (v) {
      if (!running(v)) return;
      v.time += dt;
      if (now - v.last >= 33) { v.last = now; draw(v); }
    });
    raf = requestAnimationFrame(loop);
  }
  function kick() {
    if (reduce.matches) { views.forEach(draw); return; }
    if (!raf && !document.hidden && views.some(running)) raf = requestAnimationFrame(loop);
  }

  function start() {
    init();
    document.addEventListener('visibilitychange', kick);
    reduce.addEventListener('change', kick);
    window.addEventListener('resize', function () { views.forEach(draw); });
    kick();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();

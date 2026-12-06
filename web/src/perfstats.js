// Performance overlay data shared by both games: FPS, CPU frame time, GPU frame time / load,
// draw calls, triangles, JS heap and GPU memory.
// Use: const perf = createPerfStats(renderer); per frame: perf.begin() ... render ... perf.end();
//      every ~0.5 s: perf.sample(fps); read perf.stats; format with perfLines(perf.stats).

export function createPerfStats(renderer) {
  renderer.info.autoReset = false;            // count every pass of the frame (scene + bloom + output)
  const gpuTimer = !!(renderer.backend && renderer.backend.trackTimestamp);
  let t0 = 0, cpuMs = 0, gpuMs = null, pending = false, draws = 0, tris = 0;
  const stats = { fps: 0, cpuMs: 0, gpuMs: null, gpuLoad: null, gpuTimer, draws: 0, tris: 0, jsMB: null, gpuMB: 0 };
  return {
    stats,
    begin() { t0 = performance.now(); renderer.info.reset(); },
    end() {
      const dt = performance.now() - t0;
      cpuMs = cpuMs ? cpuMs * 0.9 + dt * 0.1 : dt;
      draws = renderer.info.render.drawCalls; tris = renderer.info.render.triangles;
      if (gpuTimer && !pending) {
        pending = true;
        renderer.resolveTimestampsAsync('render').then(d => {
          pending = false;
          if (typeof d === 'number' && d > 0 && d < 500) gpuMs = gpuMs === null ? d : gpuMs * 0.85 + d * 0.15;
        }).catch(() => { pending = false; });
      }
    },
    sample(fps) {
      stats.fps = fps; stats.cpuMs = cpuMs; stats.gpuMs = gpuMs; stats.draws = draws; stats.tris = tris;
      stats.gpuLoad = gpuMs !== null && fps > 0 ? Math.min(100, gpuMs / (1000 / fps) * 100) : null;
      const pm = performance.memory;
      stats.jsMB = pm && pm.usedJSHeapSize ? pm.usedJSHeapSize / 1048576 : null;
      stats.gpuMB = (renderer.info.memory.total || 0) / 1048576;
    }
  };
}

const k = n => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'k' : String(n);
export function perfLines(st) {
  const gpu = st.gpuLoad !== null
    ? `GPU ${Math.round(st.gpuLoad)}% · ${st.gpuMs.toFixed(1)} ms`
    : 'GPU load n/a';
  return [
    `${gpu} · ${st.draws} draws`,
    `MEM ${st.jsMB !== null ? Math.round(st.jsMB) + ' MB JS · ' : ''}${Math.round(st.gpuMB)} MB GPU`,
    `CPU ${st.cpuMs.toFixed(1)} ms · ${k(st.tris)} tris`
  ];
}

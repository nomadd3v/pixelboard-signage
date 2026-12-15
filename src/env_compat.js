// Back-compat: earlier versions read VELLUM_* environment variables. Copy any
// that are set to their PIXELBOARD_* name unless the new name is already set.
// Import this module first (side effect only) in every file that reads env.
for (const [k, v] of Object.entries(process.env)) {
  if (!k.startsWith('VELLUM_')) continue;
  const next = 'PIXELBOARD_' + k.slice('VELLUM_'.length);
  if (process.env[next] === undefined) process.env[next] = v;
}

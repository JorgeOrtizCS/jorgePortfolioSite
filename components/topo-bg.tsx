// Background: contour lines of real terrain around Fraser, Colorado, built from
// elevation data (Open-Meteo / Copernicus DEM) into public/images/topo-fraser.svg.
// Static image, faded toward the edges, with a tiny coordinate tag in the corner.
export function TopoBackground() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-topo" />
      <div className="bg-glow" />
      <span className="bg-coords">39.88&deg;N 105.85&deg;W &middot; Fraser, CO</span>
    </div>
  )
}

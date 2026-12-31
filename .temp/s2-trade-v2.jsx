<section id="s2-trade" ws:style={css`background-color: #fff7f2; padding: 96px 32px; font-family: 'Overpass', sans-serif;`}>
  <div ws:style={css`max-width: 842px; margin: 0;`}>
    <h2 ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: clamp(2rem, 3.5vw, 2.75rem); line-height: 1.15; letter-spacing: -0.02em; color: #302826; margin: 0 0 24px 0; max-width: 26ch;`}>The trade structured meshing always made</h2>
    <p ws:style={css`font-family: 'Overpass', sans-serif; font-size: 1.15rem; line-height: 1.6; color: #555352; margin: 0 0 40px 0; max-width: 60ch;`}>Usually this happens in meshing, before solving:</p>
    <div ws:style={css`display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-bottom: 48px; @media (max-width: 767px) { grid-template-columns: 1fr; gap: 28px; }`}>
      <div>
        <h3 ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.15rem; color: #302826; margin: 0 0 10px 0;`}>One problem</h3>
        <p ws:style={css`font-family: 'Overpass', sans-serif; font-size: 1.05rem; line-height: 1.6; color: #413f3c; margin: 0;`}>Unstructured meshers do the blocking for you, but the mesh coming out doesn't have the structure you need for convergence.</p>
      </div>
      <div>
        <h3 ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.15rem; color: #302826; margin: 0 0 10px 0;`}>Two problems</h3>
        <p ws:style={css`font-family: 'Overpass', sans-serif; font-size: 1.05rem; line-height: 1.6; color: #413f3c; margin: 0;`}>Structured meshing gives you that structure, but somebody still has to manually block every geometry by hand, and again for every variant.</p>
      </div>
    </div>
    <h3 ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.35rem; color: #155d8a; margin: 0 0 14px 0;`}>How GridPro addresses this</h3>
    <p ws:style={css`font-family: 'Overpass', sans-serif; font-size: 1.15rem; line-height: 1.65; color: #302826; margin: 0; max-width: 62ch;`}>You define the topology once. GridPro's semi-automatic blocking with DBC conforms the blocks to the geometry automatically, so you keep control of the mesh quality without hand-blocking every variant.</p>
  </div>
</section>
<section id="s3-mechanism" ws:style={css`background-color: #e2eeea; box-shadow: inset 0 20px 36px -28px rgba(18, 48, 45, 0.16); padding: 80px 64px; font-family: 'Overpass', sans-serif; @media (max-width: 991px) { padding: 64px 40px; } @media (max-width: 767px) { padding: 48px 24px; }`}>
  <div ws:style={css`max-width: 1100px; margin: 0;`}>
    <h2 ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: clamp(2rem, 3.5vw, 2.75rem); line-height: 1.15; letter-spacing: -0.02em; color: #12302d; margin: 0 0 56px 0; max-width: 24ch;`}>One Blocking, Many Shapes, Many Meshes</h2>
    <div ws:style={css`display: grid; grid-template-columns: 1fr 1fr; gap: 48px 56px; @media (max-width: 991px) { grid-template-columns: 1fr; gap: 40px; }`}>
      <div ws:style={css`display: flex; gap: 24px;`}>
        <div ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.5rem; color: #2a7a73; flex-shrink: 0; min-width: 44px; line-height: 1.2;`}>01</div>
        <div>
          <h3 ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.25rem; color: #12302d; margin: 0 0 12px 0;`}>Semi-automatic blocking</h3>
          <p ws:style={css`font-size: 1.05rem; line-height: 1.65; color: #344744; margin: 0 0 12px 0;`}>You define the blocking topology once for a class of geometry. GridPro then drives that same blocking across multiple shapes without manual re-editing, so a single strategy covers a family of parts rather than one geometry at a time.</p>
          <p ws:style={css`font-size: 0.95rem; line-height: 1.5; color: #47635f; margin: 0; font-style: italic;`}>One Blocking, Many Shapes, Many Meshes</p>
        </div>
      </div>
      <div ws:style={css`display: flex; gap: 24px;`}>
        <div ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.5rem; color: #2a7a73; flex-shrink: 0; min-width: 44px; line-height: 1.2;`}>02</div>
        <div>
          <h3 ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.25rem; color: #12302d; margin: 0 0 12px 0;`}>Automatic shaping of blocks (DBC)</h3>
          <p ws:style={css`font-size: 1.05rem; line-height: 1.65; color: #344744; margin: 0 0 12px 0;`}>The grid structure conforms to the geometry automatically through Dynamic Boundary Conforming. You supply the CAD and the blocking intent; DBC handles the block adjustments that would otherwise require manual iteration every time the geometry changes.</p>
          <p ws:style={css`font-size: 0.95rem; line-height: 1.5; color: #47635f; margin: 0; font-style: italic;`}>The proprietary Dynamic Boundary Conforming (DBC) technology automatically optimises grid structure with minimal manual intervention, in minutes rather than weeks. [self-reported]</p>
        </div>
      </div>
      <div ws:style={css`display: flex; gap: 24px;`}>
        <div ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.5rem; color: #2a7a73; flex-shrink: 0; min-width: 44px; line-height: 1.2;`}>03</div>
        <div>
          <h3 ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.25rem; color: #12302d; margin: 0 0 12px 0;`}>Automatically shaped periodic surfaces</h3>
          <p ws:style={css`font-size: 1.05rem; line-height: 1.65; color: #344744; margin: 0 0 12px 0;`}>For turbomachinery and repeating geometries, you provide the blade profile, wireframe and periodicity constraints. GridPro generates the periodic surfaces and their mesh automatically, removing the hand-blocking step that periodic cases normally require.</p>
          <p ws:style={css`font-size: 0.95rem; line-height: 1.5; color: #47635f; margin: 0; font-style: italic;`}>There is no need for putting periodic surfaces.</p>
        </div>
      </div>
      <div ws:style={css`display: flex; gap: 24px;`}>
        <div ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.5rem; color: #2a7a73; flex-shrink: 0; min-width: 44px; line-height: 1.2;`}>04</div>
        <div>
          <h3 ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.25rem; color: #12302d; margin: 0 0 12px 0;`}>Smart boundary layer clustering and local enrichment</h3>
          <p ws:style={css`font-size: 1.05rem; line-height: 1.65; color: #344744; margin: 0 0 12px 0;`}>Near-wall refinement is placed where the flow physics demand it, without refining the entire domain. The blocking carries orthogonality and smoothness into the boundary layer, so you get controlled resolution where it matters and a clean grid elsewhere.</p>
          <p ws:style={css`font-size: 0.95rem; line-height: 1.5; color: #47635f; margin: 0; font-style: italic;`}>Orthogonality and smoothness, carried by the blocking rather than manual effort.</p>
        </div>
      </div>
      <div ws:style={css`display: flex; gap: 24px;`}>
        <div ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.5rem; color: #2a7a73; flex-shrink: 0; min-width: 44px; line-height: 1.2;`}>05</div>
        <div>
          <h3 ws:style={css`font-family: 'DM Sans', sans-serif; font-weight: 700; font-size: 1.25rem; color: #12302d; margin: 0 0 12px 0;`}>Truly 3D grids and multiscale meshing</h3>
          <p ws:style={css`font-size: 1.05rem; line-height: 1.65; color: #344744; margin: 0 0 12px 0;`}>Full three-dimensional hexahedral grids, not extruded 2.5D approximations. Multiscale meshing handles geometries that span kilometres down to millimetres in a single mesh, from entire airframes to individual cooling-hole details.</p>
          <p ws:style={css`font-size: 0.95rem; line-height: 1.5; color: #47635f; margin: 0; font-style: italic;`}>Exports to all major solver formats. [self-reported]</p>
        </div>
      </div>
    </div>
  </div>
</section>
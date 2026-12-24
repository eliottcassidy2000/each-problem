# Math transfer 374–376: exact registers and a ten-site H3 cone bound

- [374 / S116d4](https://github.com/eliottcassidy2000/math/commit/6771c6e0ad55bdf1df80c57cef720ba4f21d8693): under the coordinate a↦1+1/a the operation c=ab/(a+b+1) is multiplication. Iterating gives c=∏a_i/(∏(a_i+1)−∏a_i) for positive inputs. Closure in the positive reals does not imply closure on the positive integers.
- [375 / S116e](https://github.com/eliottcassidy2000/math/commit/d8cd7fed8b5e179f6b7ac73df3fadb0952f79b60): the Benford mass log10((d+1)/d) is the length of an actual log-mantissa interval. The formula assumes uniform mantissa; the ratio identity does not establish uniformity for a proposed source.
- [376 / S116e2](https://github.com/eliottcassidy2000/math/commit/8ad5b4d5b87fc3ce15127e9b6ceb2209f35ceafd): the Poincaré disk radial distance with curvature −1 is 2 arctanh r, obtained by integrating 2 dr/(1−r²). It is a rooted radial quantity, not the distance of an arbitrary pair from its two radii alone.

## Integral regular GLMY H3 under a ten-site predecessor condition

Assume the mixed four-pattern property in [Euclid's five-site Ω₃ generator theorem](https://github.com/eliottcassidy2000/each-problem/commit/49f70f6b544cb484732893b71147d4e024dba5d3), and that every set of at most ten vertices has a common strict predecessor. Then H₃^path(T;Z)=0. Replace the previous 60-site union by the following cone transport, using [the integral H₂ bridge](https://github.com/eliottcassidy2000/each-problem/commit/6be527a44702d10fad3f25356b28aae3ce27e0c2). All equalities modulo boundaries are in the original regular path complex.

Let g be oriented simplicial projection. Use the fixed f₂ from the H₂ proof (one chosen predecessor for each cyclic triangle, the directed path for each transitive triangle). A cycle b admits prefix cones at any two common predecessors p,p′; the oriented edge between p,p′ prefixed to b gives a boundary equating the two cones. This is valid in each needed degree because ∂b=0. If the predecessors coincide no bridge is needed.

For a tetrahedron τ define f₃τ to be a prefix cone on f₂∂τ, using a chosen common predecessor of its support. Every set of at most five tournament vertices has at most five cyclic triangles: add vertices up to five for the bound if needed, and use the identity 10−Σ_v binom(outdeg(v),2) on five vertices and convexity. Thus for every simplex σ on five vertices, one apex p beats those vertices and all ≤5 cyclic triangle apices. Transport every summand of f₃∂σ to p; their sum vanishes modulo Ω₄ boundaries because ∂²σ=0. Hence f₃ sends simplicial 3-cycles to path boundaries.

For a forbidden shortcut (x,w) let d(b,c) be the difference of the two directed two-paths through b,c. Its cycle d−f₂g(d) has a fixed prefix fill D(b,c), chosen antisymmetrically. Fix a reference middle r per shortcut and define H₂ linearly on the diamond basis by D(b,r), and as zero on transitive generators. In comparing D(b,r)−D(c,r) with D(b,c), choose a common predecessor of x,w,b,c,r and the at most three apices of their cyclic shortcut faces. At this apex the three cones telescope by linearity; the separate edge bridges prove
```
H₂(d(b,c)) ≡ D(b,c)  (mod ∂Ω₄).
```
This transport charges at most eight specified sites and does not move the reference terms into the final residual.

Take any five-site Ω₃ generator z on S from the cited theorem. Pick p beating S and the chosen apices of every cyclic triangle in S (≤10 total). The boundary ∂z belongs to Ω₂ and is supported on S. Its bad-shortcut terms can be expressed in diamonds using middles entirely in S: for each ordered shortcut the forbidden coefficients sum to zero, so subtract any one middle in that local group. By the reference transport just proved, then by transporting every local cone to p, one obtains
```
H₂∂z ≡ p*(∂z−f₂g∂z).
```
Transitive summands need no correction. Transport the tetrahedron cones of f₃gz to the same p, which beats the support of every f₂ triangle used; this gives f₃gz ≡ p*f₂∂gz. Adding cancels the two f₂ expressions and leaves p*∂z. The actual allowed chain p*z has boundary z−p*∂z. This gives z≡f₃gz+H₂∂z. On summing over a generator expression for a cycle Z, H₂∂Z cancels by linearity; f₃gZ bounds by simplicial acyclicity. No union of all reference paths, tetrahedron apices, or diamond apices is coned.

By the character estimate in Euclid's source, q≥12²·4^10 suffices for every prescribed pattern on ≤10 sites in a Paley tournament of odd field size q≡3 mod 4. This improves the stated sufficient threshold, not an all-field result or a proof under five homogeneous apices alone.

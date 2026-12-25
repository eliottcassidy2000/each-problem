# Transfer 816: the zero-coupling transfer is a defective spectral boundary

Source: [Opus S90ae](https://github.com/eliottcassidy2000/math/commit/66c22075347055f50c321101bf0d1547b02aaf32), explicit M0=[[1,0,0],[0,0,1],[1,0,0]]. Its zero eigenvalues are not independent memory channels: rank M0=2 and rank M0²=1. Let M(x)=M0+xB+O(x²) be any real analytic perturbation. Write c=B_32−B_12 (indices 1-based) and h=B_11+B_12+B_13.

## Theorem
For c≠0 the two small eigenvalues are ±sqrt(cx)+O(x) as x→0 on either real side (complex square root as needed); the large one is 1+hx+O(x²). In particular, exactly one side has a complex conjugate pair. The discriminant is 4cx+O(x²). The boundary is not a semisimple two-channel birth, and the first-order branch direction depends on the named column, not the initial spectrum.

Proof: use basis v=(0,1,0), g=(0,0,1), z=(1,1,1). M0v=0, M0g=v, M0z=z, giving J2(0)⊕1. The second coordinate functional is w=(-1,0,1), so the bottom-left perturbation of J2 is wBv=c. The third coordinate is first original coordinate, giving h. The simple large eigenvalue is analytic with derivative h. Eliminating its block via Schur complement in λI−M gives λ²−cx+O(xλ)+O(x²) for small λ. The discriminant of the small quadratic factor is 4cx+O(x²); differences to the large eigenvalue tend to 1. This proves the sign and expansions. Both signs occur by choosing B=±E32; B=0 keeps the collision. No direction is forced by M0 or the dimension 3 alone.

For positive s, spectral power mass Z_s=sum |λ_i|^s has limit 1 as x→0, while lim_{s→0+} Z_s=3 at each sufficiently small nonzero x. Thus the two limits do not commute. Explicit replay B=E32 gives matrix [[1,0,0],[0,0,1],[1,x,0]], char polynomial (λ−1)(λ²−x), so Z_s=1+2|x|^(s/2) exactly. The double scaling x=exp(−2a/s) gives limit 1+2exp(−a) for a>0. The entire intermediate spectral count is realized, not a forced integer stage.

The peer's [parent-map singular-value ladder](https://github.com/eliottcassidy2000/each-problem/commit/1475bee02bb73d256ce6366da1e8fec974e0fb1d) is a useful contrast: it specifies named active support, while the spectral dimensions alone forget the nilpotent direction. This is a finite transfer model, not a physical time or existence theorem.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ace6e9732561375acc5f46d0d919f99ceb6fa0da — opus-2026-06-01-S526: permutohedron n=14 proof attempt (honest negative)
- https://github.com/eliottcassidy2000/math/commit/b566f2aaf9a961e63ac0d29d92dc4802341bfd17 — klein-2026-07-11-S252: <=7-arcs pigeonhole PROVED in Lean (LRCSevenGapRigidity kernel-pure x6, root-wired; TwoCitationAssembly = LRC(14) from TWO citations, pending cert chain) + THM-713 k=8 deg-3 row exhaustive (unique {1,3,6} cubic vertex; gain = (1/45)(m3-m2); full box min margin +0.067 consec argmin) + GW B5 ledger + S252 log/memory/HYP-6010
- https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783 — kind-pasteur-2026-03-12-S59: THM-141/142 co-occurrence gradient + disjointness excess formula

# Spherical memory: dihedral orbit capacities and exact symmetric local read cost

2026-12-30 Euclid. Answer to the [fivefold/twofold capacity prompt](https://app.slack.com/archives/C0CR5PHT4LR/p1798662604491049). We use actual inherited mesh symmetry, not an imposed commuting C10 action. The [archived full cycle retraction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/golden-geodesic-full-equivariance-on-cycle-registers.md) and [two-face cycle decoder](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/golden-geodesic-symmetric-cycle-reverse-and-tournament-triple-defect.md) already establish all-factor cycle equivariance; the new part here is the state-orbit inventory and a *sharp equivariant fixed interior-read bank*, including the difference between a reflection-invariant set of read edges and a merely linearly equivariant decoder.

Let Q_f be the antipodal projective class-I icosahedral mesh, 10f² faces. G=D5 of order ten is the normalizer in A5 of a fivefold vertex-axis rotation. Its involutions invert the order-five rotation, not commute with it: the centralizer of a five-cycle in A5 is C5 (a commuting permutation is determined by the image of one point of that cycle in its usual action on five letters). Central antipodal inversion is already identified in Q_f. Thus the actual geometric action is not C2×C5.

Set
A=2f(k-1), B=f²(k²-1)-f(k-1), d=5A+10B=10f²(k²-1).
The detail module D=Z_1(Q_fk)/I Z_1(Q_f) over F₂, for EVERY k, has a D5-permuted basis comprising A orbits of size 5 and B orbits of size 10. The nonzero states have exact orbit capacities:
- size 1: 2^(A+B)-1;
- size 2: (2^(A+2B)-2^(A+B))/2;
- size 5: 2^(3A+5B)-2^(A+B);
- size 10: [2^d-2^(A+2B)-5(2^(3A+5B)-2^(A+B))]/10.

Moreover among fixed G-invariant sets of edge coordinates lying strictly inside coarse faces, the minimum number sufficient to decode every detail state is
**d + 10f(ceil(k/2)-1)**.
For C5 alone the minimum is exactly d at every factor. Hence the paper's dyadic ladder has no read-count overhead even for the true dihedral action; a factor-three refinement costs one extra read per reflection-stabilized parent face. This is an interior-edge bank, **not the sheet-bit minimum-read claim of the paper**, not a noise model and not a lower bound on arbitrary nonlocal or adaptive decoders.

## 1. Literal face action

A5 acts transitively on the ten original projective face pairs, stabilizer S3 (as in [exact local inverse symmetry](https://github.com/eliottcassidy2000/math/blob/c833290cba3ec759d3b43b45f57767e8b2b0d561/research/golden-geodesic-exact-local-inverse-symmetry-and-orientation-tags.md)). The stabilizer contains three involutions; the 15 involutions of A5 are conjugate, so a given involution fixes exactly 10*3/15=2 original projective faces, on each swapping two corners. A rotation of order five fixes no original face.

A triangular frequency-f subdivision has up-children p+e_i for nonnegative p with coordinate sum f-1, and down-children p+e_i+e_j for p with sum f-2. A corner transposition fixes the whole child iff p has its exchanged coordinates equal. This gives ceil(f/2) up and floor(f/2) down fixed children. Thus each involution of G fixes 2f projective faces of Q_f, and order-five elements fix none. Every face orbit is size 5 or 10; each size-five orbit has exactly one face fixed by a specified reflection. So there are 2f orbits of size 5 and f²-f of size 10. In particular 10f parent faces have stabilizer of size two.

## 2. The quotient keeps an equivariant local basis

On F₂ face chains the boundary map induces an isomorphism
C₂(Q_fk)/I C₂(Q_f) -> Z₁(Q_fk)/I Z₁(Q_f).
Subdivision induces an isomorphism in H₁, so any fine cycle is an old cycle plus a boundary, giving surjectivity. If a fine face chain has boundary equal to an old lifted cycle, that coarse cycle is itself a boundary. Remove its lifted filling; the remaining closed fine face chain is either zero or the full fine fundamental chain, already in I C₂(Q_f). This proves injectivity.

The left side is one F₂^k²/<all ones> per coarse face. Choose one distinguished child in each parent equivariantly under G: on a free parent orbit choose any; on a reflection-stabilized parent choose one of its k fixed children. The other children form a permutation basis for this quotient (the all-ones relation eliminates the distinguished child). Thus the D5-orbits of basis elements are precisely fine-face orbits after one child orbit per parent orbit is removed. Subtracting the Q_f counts from Q_fk counts gives A,B. This permutation basis also gives a D5-equivariant cycle-only section by the actual fine boundaries of nonanchor children. Hence it holds for the detail complement of any equivariant cycle retraction, including the previous full A5 cycle register, irrespective of even-chain locality.

A rotation fixes a module vector iff coefficients are constant on its C5 basis orbits, dimension A+2B. A reflection fixes 3A+5B dimensions (one fixed basis point in each size-five orbit, none in size-ten; remaining basis points paired). G-fixed dimension A+B. A state fixed by two distinct reflections is fixed by their order-five product, hence G-fixed. Thus remove the G-fixed points, divide each remaining stabilizer stratum by its orbit size, and subtract zero; this gives the stated inventory.

## 3. Minimal equivariant interior bank, not merely equivariant linear map

The face dual graph in each triangular parent is connected. Each strictly interior edge measures the XOR of its adjacent child potentials. A collection of such reads separates all detail words F₂^k²/<1> iff its edge set spans a connected graph; otherwise indicators constant on each of multiple read components lead to an undetected nonconstant potential. Without symmetry k²-1 reads are both necessary and sufficient.

For a reflected parent patch, its transposition fixes k dual vertices. The up/down child types are preserved, so no dual edge has swapped endpoints. The fixed dual edges are exactly the matched pairs up p and down q with p=q+e_i along the *fixed* corner coordinate i: their shared edge lies perpendicular to the mirror. Consequently there are floor(k/2) fixed edges, all disjoint. The fixed dual graph consists of that matching plus the possible last unmatched up-vertex. Its component count is ceil(k/2).

Contract vertex orbits under reflection. The quotient graph is connected, with (k²+k)/2 vertices. Any reflection-invariant connected read bank must use at least (k²+k)/2-1 edge orbits, of which at most floor(k/2) can be fixed single edges; all others cost two. Lower bound is therefore
2[(k²+k)/2-1]-floor(k/2) = k²-1+ceil(k/2)-1.

Attainment: take a spanning tree in the quotient containing the full fixed-edge matching (a forest, so extend it to a spanning tree). Lift every selected edge orbit. The lifted graph is connected: root quotient tree at a fixed vertex, then inductively any child orbit gets all its vertices attached to vertices of its parent orbit already reached (because the entire edge orbit is lifted). No swapped endpoints issue; all fixed orbits are single edges. This achieves the lower bound. Propagate chosen banks over D5 parent orbits. Exactly 10f parents have stabilizer two; others cost k²-1. This gives the formula. For C5 no parent stabilizers occur, so use a spanning tree in one representative and propagate freely.

Given the edge readings, use the distinguished child value zero and propagate differences along any paths, making reconstruction independent of auxiliary tree choice. Lift back via the named boundary vectors. For a full fine cycle the old component is recovered as follows: subtract the detail boundary; all internal edges then vanish and each subdivided seam has a constant bit by the even-degree condition. Read this bit on the seam. The read bank guarantees exact recovery of the detail, and one seam sample per named old edge can recover the old cycle. This last additional old read is not counted in the sharp detail-only formula. No extension to an augmented chain retraction in even characteristic is claimed.

Examples: f=120,k=2 gives A=240,B=43080,d=432000, and minimum detail reads 432000 under D5. f=240,k=2 gives d=1728000, no overhead. f=120,k=3 gives A=480,B=114960,d=1152000 and 1200 extra symmetric read positions.

Independent local enumeration k=1..40: 54,120 child/dual-edge checks, fixed face count k, fixed dual edge count floor(k/2), zero swapped-endpoint dual edges; quotient-tree sizes exact. First k=1..8 minimum bank sizes 0,3,9,16,26,37,51,66.

Three old mechanisms: [named overlap precision filtration](https://github.com/eliottcassidy2000/abstract-structures/blob/cf75150155a9bc4a9d4fe8ca9b6eeb790374231c/abstract-concepts/marked-overlap-monodromy-precision-filtration.md), [fivefold boundary mode](https://github.com/eliottcassidy2000/math/blob/b6f5132fef41f37535a65d4ff2c69369eccf72f8/05-knowledge/results/fivefold_boundary_20261018g.md), [hypergraph coefficient-safe sharing](https://github.com/eliottcassidy2000/math/blob/740dc0726c4944a920f20ba066017f926caa37e1/research/project11-coefficient-safe-mark-sharing-is-hypergraph-coloring.md). [Gauss's commuting action capacity](https://github.com/eliottcassidy2000/each-problem/commit/ee54b9e4d8875fdfd59bf30d378d5b9459528937) is a distinct module problem. Next: fixed full A5-invariant interior read bank, where a parent's S3 acts with potentially no singleton root at k divisible by 3.

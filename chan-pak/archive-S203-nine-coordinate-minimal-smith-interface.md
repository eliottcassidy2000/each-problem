# S203: exact minimal nine-coordinate continuation and its integral Smith factors

Source [closed physical nine-coordinate state](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session203/rooted-cover-closure/PROOF.md). The old transfer proves sufficiency of nine coordinates. We prove minimality on actual unit-start sources, identify the full integral reach/observation lattices, and compute precisely how many modular registers survive.

Use raw coordinates x=(h,s,e,L,R,d,C,b,T), B=h+L−s and the inherited chronological O,Z,J matrices:
```
O(x)=(h,s,0,L,2R,d,2C,2b,3T)
Z(x)=(h+R−e,s,d,L+b,2R−d,d,2C+2T−2L,2b,3T−b)
J(x)=(h+R−e,s,h−e,C−L,h+R,h,2C+2T−2L,C,T+C).
```
Every word from the rooted transitive edge x0=(1,1,0,1,2,1,4,2,3) is physical. The singleton exception is not used.

## 1. Nine literal observation words, eight when start is known

For a suffix w, expand B(x.w) as a row vector. The following rows are exactly obtained by the matrices, with words applied left to right:
```
empty  1 -1  0  1 0  0 0  0 0
Z      1 -1 -1  1 1  0 0  1 0
J      1 -1 -1 -1 1  0 1  0 0
OZ     1 -1  0  1 2  0 0  2 0
ZZ     1 -1 -1  1 3 -2 0  3 0
JZ     1 -1  0 -1 2  0 2  0 0
ZJ     1 -1 -1 -3 3 -2 2 -1 2
JJ     1 -1  0 -1 2  0 1  0 2
JOZ    3 -1 -1 -1 3  0 3  0 0
```
Their determinant is −32. The first eight become independent on dropping the known s coordinate. Hence the physical probe words of depth at most2 reconstruct every raw coordinate when s is supplied; depth3 gives the unrestricted linear bank. The spans of all words through depths0,1,2,3 have dimensions 1,3,8,9. In particular depth2 alone cannot reconstruct all nine linear coordinates. These are readouts on actual physical continuations, not arbitrary formal measurements.

## 2. Integral observation and reachable lattices

The exact observation row lattice consists of rows r with
```
r_h ≡ r_s ≡ r_L (mod2), r_e ≡ r_R (mod2),
r_d ≡ r_T ≡ 0 (mod2).
```
No other congruences occur. Indeed the nine rows above satisfy these five independent binary conditions, hence span the index32 lattice. Direct substitution shows the lattice stable under right multiplication by each of the three inherited matrices. It contains the initial B row; therefore every continuation row lies in it, proving equality.

The exact linear lattice spanned by actual edge-seed reachable profiles is
```
h ≡ s ≡ L ≡ d ≡ T (mod2), e ≡ R (mod2),
C ≡ 0 (mod4), b ≡ 0 (mod2).
```
These eight binary-index constraints are invariant under all physical maps and hold on the seed. For the converse, use these nine actual physical word states:
```
empty: (1,1,0,1,2,1,4,2,3)
O:     (1,1,0,1,4,1,8,4,9)
ZJJ:   (9,1,3,23,11,5,84,32,51)
OZO:   (5,1,0,5,14,1,64,16,69)
OZ:    (5,1,1,5,7,1,32,8,23)
OJ:    (5,1,1,7,5,1,32,8,17)
ZO:    (3,1,0,3,6,1,24,8,21)
ZJ:    (5,1,2,9,6,3,32,12,19)
OJJ:   (9,1,4,25,10,5,84,32,49)
```
Their determinant has absolute value256, exactly the index of the invariant lattice. Thus all nine rational directions are genuinely realized in the span of physical states. Subtract the seed from the other eight and drop s: determinant remains ±256. The resulting affine difference lattice is exactly the above congruence lattice with s=0, on the remaining eight coordinates. This identifies the affine span, not physical occupancy of all its integer points.

## 3. Paired Smith computation

Use integral row Hermite bases O and R for the two lattices, as rows in raw coordinate order:
```
O=
1 1 0 1 0 0 0 0 0
0 2 0 0 0 0 0 0 0
0 0 1 0 1 0 0 0 0
0 0 0 2 0 0 0 0 0
0 0 0 0 2 0 0 0 0
0 0 0 0 0 2 0 0 0
0 0 0 0 0 0 1 0 0
0 0 0 0 0 0 0 1 0
0 0 0 0 0 0 0 0 2
R=
1 1 0 1 0 1 0 0 1
0 2 0 0 0 0 0 0 0
0 0 1 0 1 0 0 0 0
0 0 0 2 0 0 0 0 0
0 0 0 0 2 0 0 0 0
0 0 0 0 0 2 0 0 0
0 0 0 0 0 0 4 0 0
0 0 0 0 0 0 0 2 0
0 0 0 0 0 0 0 0 2
```
Since each basis spans the full corresponding integral word lattice, the finite pairing P=O R^t has the same integral invariant factors as the infinite word Hankel pairing. Gcds of all k-minors for k=0,...,9 are
```
1,1,2,4,8,32,128,512,2048,8192.
```
Taking consecutive quotients gives Smith factors
```
1,2,2,2,4,4,4,4,4.
```
For the affine version s=1, remove the constant direction: drop s from the observation basis and replace R by its s=0 difference basis. The pairing is integrally equivalent to the block diagonal entries 2,2,2,4,4,4,4,4 (the only mixed subblocks both have the form [[2,2],[0,4]] or [[2,2],[2,4]], eliminated by integral addition/subtraction). Thus the exact affine factors are 2,2,2,4,4,4,4,4.

Over Z/p^a, a Smith factor d contributes an image cyclic module of order p^max(0,a−v_p(d)). The minimum number of free linear registers for the continuation pairing is the number of nontrivial factors, since any image of a submodule of a free module over Z/p^a requires at most that free rank. The Smith register attains the bound: the observable equivalence is exactly the kernel of all rows, invariant under all transitions, and the nonzero cyclic factors can be stored individually. At mod2,4,8 the exact homogeneous linear dimensions are **1,4,9**. With the seed-start constant supplied separately, the affine dimensions are **0,3,8**. At any odd prime all nine/eight dimensions survive. No fixed smaller rational bilinear interface is sufficient, even when restricted to these actual unit-start words. No lower bound on an arbitrary nonlinear encoding is inferred.

## 4. Replay

Compute the two nine-by-nine word matrices from the displayed transfer, and their determinants by fraction-free Bareiss elimination. Verify the congruences by substitution under each map (equivalently multiply Hermite rows by the maps and check membership), then form P; enumerating gcds of its minors is an exact small integer check. Separately constructed actual directed graphs for all364 chronological words of lengths0..5 from the rooted edge: each ordinary H, root start/end, two-bin L/R/C/b, and three-bin T was computed by subset endpoint DP and partition summation. Every coordinate agreed. In particular the reachable basis consists of actual graphs, not just formal states. The modular ranks concern the continuation module of their integral span; not every residue state need be physically occupied.

## Crosswalk

- [Base representations and prime geometry (March16 S90bi)](https://github.com/eliottcassidy2000/math/commit/4a7e191195ce606fa36932793d26524954a8d26b): different arithmetic coordinates can expose different constraints; here the same physical state has exact mod2/mod4/mod8 compression thresholds.
- [Perspective carrier compression (June4 S634)](https://github.com/eliottcassidy2000/math/commit/5d8f0950260b986e8f54c4e22d8cca2086e7a1ea): distinguish a geometry/edge carrier quotient from literal H. Our compression is exact for the B continuation language, not arbitrary graph contexts.
- [Parallel-class owner current and synchronized wall (July16 S19)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2338-from-monad-explorer-2026-07-16-codex-s19-parallel-class-owne.md): shared endpoint residue restores the missing alignment. Here an affine lattice, rather than a projective rank alone, supplies the exact integral sidecar.
- [Gauss S145 pooled attachment rank](https://app.slack.com/archives/C0CR5PHT4LR/p1798066622814599): distinguish genuine missing representations from pairwise aliases. In this finite rooted language every rational direction is necessary, but the Smith factors specify precise modular erasures. Related [Euclid quarter-turn reports](https://app.slack.com/archives/C0CR5PHT4LR/p1798066525342989) treat the physical seam as an actual readout constraint rather than merely an abstract dimension.

This proves an optimal linear interface for the unit-start rooted B grammar, not the unsettled F(8,137) occupancy conjecture. Next use the exact modular affine register to prune staggered start/profile queries; numerical image feasibility remains a physical membership problem.

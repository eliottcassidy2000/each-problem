# Exact dyadic slope compiler for tournament seam planes and the remaining integer cosets

Pass 68, kind-pasteur Nov 4 S11. Source [THM-4879 census](https://github.com/eliottcassidy2000/math/commit/e63062ab45e47a64f588194c3f04b689a516be00), [universal SEAM](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/seven_return_native_recursions_20261029/SEAM.md). S11 proves every preserving-plane determinant even, and an order-8 alphabet fails the real cone condition. Resolve the dyadic side exactly, already at order 4, and give an integer coset criterion. No new Chan–Pak H-spectrum claim.

## 1. Normalize before reducing

On physical states S=0 write H odd, R=2D. A nonsingular plane-preserving seam acts by B=[[a,b],[c,d]] on (H,D), where a is odd, b even, c,d integers. This follows from the archived parity identity applied to (H,S,R)=(1,0,2) and (1,0,4), and matrix formula: R' even for these and hence for H odd,R even. The archived even determinant then gives d even. (Specifically c=M_31/2,b=2M_13,a=M_11,d=M_33 in 1-based indexing.)

Over the 2-adic integers let t=D/H, so H is a unit. The slope map is
`F_B(t)=(c+dt)/(a+bt)`.
Its denominator is a unit everywhere on Z_2. Exact subtraction gives
`F_B(t)-F_B(s)=det(B)(t-s)/((a+bt)(a+bs))`.
If v=v_2(det B), it is therefore an exact dyadic similarity of ratio 2^-v, not just nonexpansion. Its image is precisely the ball F_B(0)+2^v Z_2. To check surjectivity onto the ball, invert t=(a y-c)/(d-b y): numerator lies in 2^v Z_2, denominator has valuation v because d-b y=det(B)/a-b(y-c/a), b even. Unique inverse in Z_2. Thus if an alphabet has image balls that cover all Z_2, every 2-adic slope has an infinite predecessor address; if the balls are disjoint it has a unique one. For a word, precision is exactly sum of determinant valuations, independent of slope and order. Its image center is the composed map at 0, not the unordered set of letters.

Unit H is recovered by H'=H(a+bt), so full primitive 2-adic state images equal the same slope cosets. The criterion is both necessary and sufficient *for the dyadic register*, independent of an actual-height constraint.

## 2. Minimal maximum order and two optimal alphabets

Use zero-based port labels; arc-bit mask scans i<j lexicographically, one means i->j, zero means j->i. Three literal gadgets:

|letter|order, mask, entry,exit|B|det|image slope|
|---|---|---|---|---|
|A|3,0,1,0|[[1,4],[2,4]]|-4|2 mod4|
|B|4,0,2,0|[[1,8],[4,12]]|-20|0 mod4|
|C|4,2,0,0|[[3,6],[3,8]]|6|1 mod2|

These balls partition Z_2. Order<=3 has just the single nonsingular plane restriction A and cannot cover. It follows order4 is optimal for full dyadic slope coverage, and three letters are necessary at order4: only one distinct non-singular plane map has v=1, the rest have v>=2, so any two have total mass at most 3/4. Finite singular maps give points only, not balls, and cannot improve the minimum. The optimal three-letter alphabet has Haar branch probabilities 1/4,1/4,1/2; each decoded letter is independent of previous letters since the conditional slope is mapped back to Haar. Precision after L letters is L+Bin(L,1/2), exact, and has entropy 3L/2 bits. This uses actual ported tournaments, not a free affine model.

Order5 admits a two-letter optimal bank: C above and gadget (5,4,1,2), matrix [[5,12],[6,14]], det=-2, image 0 mod2. Every letter then consumes exactly one bit and an arbitrary Haar slope induces fair bits. One letter cannot cover since v>=1. This is the sharp order/letter cardinality transition 4/3 to 5/2.

## 3. What this does and does not glue

For the order4 bank A,B,C, the dyadic branches are disjoint but indices |det|=4,20,6. Among *all* integer states H odd,D integer the density of union of their actual image lattices is exactly 1/4+1/20+1/6=7/15. Reason: each B maps the odd-H coset into itself, its image has relative density 1/|det| there (affine sublattice), and the 2-adic disjointness implies no intersections. Thus full dyadic cover misses 8/15 before real-cone restrictions. For the two-letter order5 bank indices 6,2 similarly give 2/3 integral coverage. The difference is the surviving odd-prime torsion (5,3 and 3 respectively), not a mysterious loss of precision.

General exact finite coset test: given any finite nonsingular integer alphabet and a target positive cone in (H,D), partition its projective real-slope interval into cells by the image-cone boundaries and a=H'/H=1 boundaries (inverse height condition). On each open interval I the eligible letters (inverse in the domain cone and strictly height reducing) are constant. Let L=lcm(2, |det B| for all letters). A target integer vector w with H odd comes from a legal inverse of an eligible B iff adj(B)w=0 modulo |det B| (both coordinates). The inverse automatically has H odd by the first row parity. Hence for each interval I finite CRT union of image residues modulo L must cover every odd-H residue; this is sufficient for every vector in that cell (not just asymptotic), and necessary for eventual all-height coverage because each residue class gives arbitrarily large vectors of any nonempty real interval. Boundaries must be tested separately; rational rays have their own one-dimensional residues. Singular maps have images on finitely many rays and cannot repair a missing residue on an open slope interval. This is the exact finite congruence step beyond the aggregate density condition. It works for arbitrary finite integer alphabets of this parity type; it does not claim the actual orbit covers the cone.

For example in A,B,C, C's positive-slope real image lies between 1 and 4/3, while its dyadic branch is all odd slopes. A real slope near 3 with t odd mod2 has no legal C inverse in a nonnegative cone, despite universal dyadic cover. This explicitly separates the full p-adic register, odd-prime lattice and real cone.

## 4. Checks and reproduction

Enumerated all labelled tournaments of orders 1..5 with every ordered port pair. For each gadget, glue a transitive old prefix of order 2 and 3 with its last vertex the old exit; inherited states (1,0,2) and (1,0,4). Count H,S,R of each glued graph by subset DP for directed Hamilton paths by final vertex; use restricted start DP for S and sum of E_U times H_complement for R. Subtract outputs /2 to obtain M e_3, and subtract twice that from first output for M e_1. Keep S components zero and nonsingular normalized B. Total distinct cumulative plane matrices: 0,0,1,5,29 (agrees with archived nonsingular table). For each check det even, a odd, b even, center modulo 2^v. Full union at k=3 covers 1/4, k=4 and 5 cover all. Largest valuations inspected 2,3,4. Explicit A,B,C and order5 even branch given above.

## 5. Fresh archive braid
- kind-pasteur:2026-03-21:S19: https://github.com/eliottcassidy2000/math/commit/3fc01213be17b33bf245290c57d01128750d073e
- codex:2026-06-26:S238: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44962
- opus:2026-07-17:S378: https://github.com/eliottcassidy2000/math/commit/51ea4d3746a07d7832cd87ab5d927e339c003d99
- Mar S19's sorted arc profiles lose topology: sorting determinant depths without ball centers likewise loses exact coset coverage. Here the Möbius center gives the missing named address.
- Jun S238 cross-carrier pullbacks: compact local covers do not supply universal payload; the exact three-/two-letter dyadic banks still leave odd-prime and real holes.
- Jul S378 essential-region criterion: replace a global scalar sum by a pointwise eligible-letter region, then test the residue union on each cell.
- [Shannon S141](https://app.slack.com/archives/C0CR5PHT4LR/p1798056817226549) uses exact monotone final divisor reconstruction under a finite prefix budget. Here the inverse formula gives the exact dyadic predecessor; the odd determinant is the missing integral budget, not equivalent to aliquot classification.

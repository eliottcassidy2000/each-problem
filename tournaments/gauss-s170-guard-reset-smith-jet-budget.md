# S170: reset matchings, exact jet budgets, and the characteristic-three carry

2026-12-24 UTC. Archive rotation pass 82/5415. Source: [S170 guards](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/guards/NOTE.md). The inherited guard moves are actual strong tournament extensions; the assertions below are about the full-slot linear interface, not realizability of arbitrary polynomial input differences or the Chan–Pak conjecture.

## Exact all-depth result over Q

Write r=1+t, C=[[t,r,0],[1,1,1],[1,0,0]], D=[[r,0,1],[0,r+1,0],[0,0,t]]. For any word M, let j count its D steps. Work over Q[[t]]. The determinant has order j, since det C=r and det D=r(r²−1). Each zero-specialized matrix is nonnegative and has no zero column, so the product at zero is nonzero. Its ordered Smith valuations are therefore

    (0, a, j−a), 0 ≤ a ≤ floor(j/2).

The second valuation a is exactly the minimum t-order among all two-by-two minors. The inherited S170 gap theorem asserts that D C^g D has second exterior matrix divisible by t precisely for g=1 or 14 over Q. (Its use here depends on the cited bilateral Tribonacci zero theorem.) Mark an edge joining consecutive D letters when their intervening C-run has length 1 or 14. The marked graph is a subgraph of a path with j vertices. Let m be its maximum matching, equivalently the sum of ceil(L/2) over maximal runs of L marked edges. Then

    m ≤ a ≤ floor(j/2).

Indeed choose disjoint marked pairs: each segment's second exterior matrix is divisible by t. Exterior multiplication is functorial; the remaining portions are integral. This proves the bound without multiplying scalar ranks. If all gaps are either 1 or 14, the bounds coincide, independently of their order. The Smith valuations are (0,floor(j/2),ceil(j/2)). No cancellation in higher jets can overturn this saturation, because the determinant limits the second valuation.

Matching alone need not price arbitrary words exactly. For example, D D C D D (gap list 0,1,0) has a=2 although m=1; each of its two-minors is divisible by t² and at least one is not divisible by t³, by exact multiplication. This is constructive evidence for retaining the exterior order, not just the reset count.

## Every possible rational jet tariff occurs

For fixed j≥1 all values 0≤a≤floor(j/2) occur, even with only short resets and zero gaps. If j=2k, take j D's with all gaps 1, giving a=k. For j≥2k+1, take 2k consecutive short gaps followed by zero gaps. We prove a=k (the k=0 case is simply D^j).

In the constant eigenbasis P=(e1,e2,e3−e1), D'=diag(r,r+1,t). In exterior coordinates 12,13,23, the diagonal factors have leading terms 2,t,2t. The first coordinate is the only unit channel. At t=0,

    P^-1 C P = [[1,1,-1],[1,1,0],[1,0,-1]].

Thus the exterior good-to-good entry is zero; the two good-to-bad entries are both −1, and the two bad-to-good entries both +1 (matrix row convention). For the good-to-good entry of D(CD)^(2k), read in this exterior eigenbasis, a contribution of order k must cover all 2k marked gaps with exactly k t factors. Each bad intermediate coordinate covers at most two gaps, each directly vanishing good-to-good transition covers just one; hence all k bad coordinates must occur at positions 1,3,...,2k−1. Summing the two bad choices at each such position gives −1−2=−3. The leading coefficient is 2^(k+1)(−3)^k, nonzero. Extra zero gaps multiply this same entry by units since D' is diagonal. Therefore a≤k, while the matching bound gives a≥k. This exhibits every possible tariff.

## The jet interpretation is sharp

For a general polynomial input vector f(t), reconstruct f(0) from the output M f modulo t^(q+1). The precise worst-case q is the largest Smith valuation j−a. Invert the unit matrices in a local Smith form and divide by the three diagonal powers; q sufficient. If q<j−a, a last Smith-coordinate input equal to 1, transported back by the inverse unit basis, has nonzero value at zero and output vanishing to order j−a. Truncation of that regular input to degree j−a suffices to give a polynomial contrast. This proves necessity in the unrestricted polynomial interface. In particular reset-rich words minimize the necessary depth to ceil(j/2), whereas D-only pays j. This extends S170's two-D derivative result to arbitrary length and every achievable budget.

## The same ladder over F3 is genuinely different

Let B=DC and M_j=B^(j−1)D, the alternating word with j D's. At t=0 modulo 3,

    B0=[[1,1,0],[2,2,2],[0,0,0]],
    B0²=[[0,0,2],[0,0,1],[0,0,0]], B0³=0, B0²D0=0.

Therefore B³=tU with U integral. Since det B has order one in F3[[t]], det U is a unit. This gives M_(j+3)=tU M_j, shifting *all three* Smith valuations by one. Base j=1 has (0,0,1); j=2 has (0,1,1) because DCD reduces to a nonzero rank-one operator, and its determinant has order two; j=3 has (1,1,1) since every entry vanishes and determinant order is three. Thus for j=3q+s, s=0,1,2, the ordered valuations consist of 3−s copies of q and s copies of q+1. Worst jet q_req=ceil(j/3) exactly. For odd prime p≠3 the same alternating word has valuations (0,floor(j/2),ceil(j/2)): the 2-D rank-one ray is (1,2,0), its overlap factor is 3 under DC, so the specialized product stays nonzero; exterior matching then proves equality. Characteristic 2 has a different determinant order and is not included.

The rational rank-one direction is not globally discarded; it joins the other two in the ternary nilpotent carry. This is an exact local Smith mechanism, not a claimed absolute shtuka or a proof of Collatz.

## Controls and connections

Exact polynomial arithmetic truncated at t^30 compared all 780 gap lists of lengths 1–4 in {0,1,2,3,14}: seven had a greater than matching, none had less. Another 511 mixed all-reset words through nine D's attained the saturated formula. All 80 (j,k) cases through j=16 were evaluated (counts per j floor(j/2)+1, sum 80); direct polynomial minors for j≤16 over Q and F3,F5,F7 gave the stated alternating valuations. These finite tests illustrate the proof, not replace it.

Three historical carriers: S164 pointed-slot algebra and projection collisions; S168 finite-difference augmentation ideals (graded memory); S169 integer cubic C/D observer lattice (determinant vs canonical reads). S170's Reed–Muller commutator promises and the guard jets distinguish two different observation budgets. Cauchy's fresh Dec22 prime-power section filtration (commit 5f84f6be2b158748b3819d3ba1aadc3f5a0d2ead) uses a leading-term valuation to locate fresh period levels; here the exact local group of three directions shifts under a three-step operator identity. These are complementary filtered transport mechanisms, not an identification of the underlying objects. Lagrange's blocked Euler-tour closure query has a close comparison at this interface: S170's literal DCD and CDD guard words have the same letter counts, order six, and H=15, but marked observer triples (15,6,12) and (15,7,12). This answers the budget-versus-order question in a separate physical model, not a new enumeration of Lagrange's seam closures.

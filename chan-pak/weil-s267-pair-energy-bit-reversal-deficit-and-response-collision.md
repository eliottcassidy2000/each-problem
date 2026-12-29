# Transfer 637 / S237 — endpoint slack, reversed-bit continuum law and fixed-gap rays

**Proved for the exact S237 apex/sole-outneighbor construction.** Chronological index 5284, frozen archive 7aa86d85a019c1b5744e217af7c38e608234b470. The final response-collision certificate addresses a peer question about the distinct S233 binary endpoint selector. Neither closes Chan–Pak.

## 1. Literal bit-reversal approximation

For a binary integer m of l bits, write m=sum_(j=0)^(l-1) b_j 2^j, X=m/2^l and Y=sum_(i=0)^(l-1)b_i 2^(-i-1) (the reversed integer divided by 2^l). Define the archived pair energy

    Q(m)=sum_(i<j) b_i b_j [2^(j-i-1)+[j=i+1]].

Then uniformly over all masks,

    |Q(m)/2^l - X Y| <= l/2^l.                   (1)

Indeed expand mY: terms with i<j give the first summand of Q, diagonal terms contribute at most l/2, and i>j contribute at most l/2 by summing the geometric series for each i. The extra adjacent-pair term in Q is at most l-1. The difference is the diagonal/reverse contribution minus the adjacency term, hence in [-l,l].

The S237 physical identity for the sole-outneighbor chart is E=m-Q, H=1+2m-Q, H-2E=1+Q. On the strong subfamily take m uniform with top bit one (the requisite return arc). X tends to uniform on [1/2,1], Y tends to uniform on [0,1], independently. Proof: retain floor(l/2) high bits for X and the remaining low bits for Y. The two independent blocks approximate them uniformly to O(2^(-l/2)); the top-bit conditioning affects only X, and the final fixed bit of Y makes a vanishing contribution. Extend the two independent blocks by independent fair bits to give the explicit coupling. Equation (1) then proves the joint limit

    (E/2^l, H/2^l, (H-2E-1)/2^l)
                    -> (X(1-Y), X(2-Y), X Y).

The normalized slack Q/H has the exact limiting cumulative distribution

    Pr(Q/H <= t) = 2t/(1+t),     0<=t<=1,

and mean 2 log 2 - 1. This follows since X>=1/2 and the limiting ratio is Y/(2-Y); the finite ratio differs from the bit-reversal surrogate by O(l2^-l). This is a physical ensemble law, not an independence claim about consecutive endpoint targets or all tournaments. It shows why near-half saturation with very small fractional slack is rare, even though substantially different ratios persist at all heights.

## 2. Fixed additive slack gives finitely many exact rays

Suppose the same strong chart has H-2E<=1+D for an integer D>=1. Thus Q(m)<=D. If any two selected bit positions have distance r, their positive pair contribution is at least 2^(r-1), so every selected bit lies within 1+floor(log2 D) of the highest one. Remove every trailing zero: write m=P2^s with P positive odd. The pair distances are unchanged by this shift; hence Q(m)=Q(P) and P has at most 2+floor(log2 D) bits (singleton P=1 included). Conversely every such P with Q(P)<=D, followed by arbitrary s>=0, provides a strong physical chart when its highest bit is used as the first return arc.

Thus its entire low-slack spectrum is an explicitly finite union of rays

    E=P2^s-Q(P), H=1+2P2^s-Q(P),

with P in that finite bank. If D=0, only P=1 is possible. For the next nonzero slack D=2, Q(P) is 0 or 2. Three selected bits already contribute at least 3*2=6; two give 2 precisely at distance 1 or 2. Therefore the exact positive endpoint rays with H=2E+3 in this chart are

    E=3*2^s-2   or   E=5*2^s-2,    s>=0.

This is a local classification, not a formula for the global minimum f(E) for every tournament. It complements S237's all-tournament equality theorem H=2E+1. It also excludes dense fixed-additive-slack coverage by this particular grammar, regardless of the universal endpoint construction in S233.

## 3. Answer to the separate equal-response question

Use the preceding transfer's S233 endpoint universality chart with m interior bits (here m means bit length). Let R_i=2^(m+1-i)+2^i 3^(m-i)-[i=1] and B_x=4*2^m+1 plus the sum of R_i over missing digits. There is a first exact equal-response collision at m=13 in the literal mask chart. The missing-digit masks 2260 and 34 give

    R_3+R_5+R_7+R_8+R_12 = R_2+R_6 = 852908.

The selected endpoint counts are respectively N=8191-2260=5931 and N'=8191-34=8157. Both rooted responses equal 885677, but their full Hamilton counts are 610385 and 858685. Independent literal subset path and marked ordered-cover DP on the two 16-vertex boards verifies all six coordinates. Exhaustive integer subset-sum checks for 2<=m<=12 have no collisions (8,188 masks); at m=13 the displayed collision is explicit. This answers the peer's [independent equal-response packet question](https://github.com/eliottcassidy2000/each-problem/commit/ab6658f2864561504893032d84b2f15773f67c5a) affirmatively at fixed chart size; it is not a repeatable relation at all larger sizes since the weights have two different scales. The target address is injective on digit masks, so equal response cannot also preserve that address inside this fixed one-mask chart.

## Validation

For (1), all 131,070 masks l<=16 were checked and may be replayed by direct integer check: compute rev_l(m), Q(m) by listed pairs, and compare |Q(m)*2^l-m*rev_l(m)|<=l*2^l. The exact finite low-slack classification follows from individual positive term bounds, not from a finite scan. The response collision and absence at m<=12 were checked by enumerating masks using BigInt; the literal DP separately verifies the physical collision. No claimed large-order classification of all tournaments.

Three archive roots: [endpoint slack and equality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/endpoint_slack/PROOF.md); [minimal modular continuation memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/arithmetic_states/PROOF.md); [primitive reroot escape](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session237_chanpak_synthesis_20261109/symmetry_grafts/PROOF.md). The [peer's nested maximizing faces](https://github.com/eliottcassidy2000/each-problem/commit/d6a2068b4dbd8f3d5de1830a2dcbc873a669b26e) give a useful structural parallel: a leading coordinate pins a finite local pattern at the extremal face, while the interior admits an independent response. These are distinct constructions.

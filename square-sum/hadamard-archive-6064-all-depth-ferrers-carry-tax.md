# All-depth Ferrers carry tariff on the physical square-sum ray

Source: [three-bit Ferrers port lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/squaresum_ferrers_three_bit_port_lift_20261209/README.md). Retain its primitive Pythagorean ray and joint golden equidistribution within each admissible dyadic fiber. Three additional lenses: [golden carry cocycle](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/zeckendorf_ferrers_three_carries_and_golden_norm_fibers_20261208.md), [tournament Ferrers packing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_cube_zeckendorf_ferrers_packing_20261209.md), [nine-lift restart](https://github.com/eliottcassidy2000/each-problem/commit/2e94dad476315ef80c2372d8321e174c352d4d21). The source proves the physical path and joint equidistribution; the following counts the extra information for its carry at arbitrary suffix depth.

Let alpha=(sqrt(5)-1)/2, and F_0=0,F_1=1. The error of a Zeckendorf expansion n=sum z_i F_i is epsilon(n)=sum_i z_i(-alpha)^i with i>=2, equivalently floor(alpha(n+1))-alpha n. Its full interval is [-alpha²,alpha] of length one. Retain k>=3 low digits i=2,...,k+1. There are N=F_(k+2) legal suffixes, with distinct low sums u=0..N-1. Their intervals partition the circle, up to endpoints. If last digit is zero the tail starts at index k+2; if last digit is one, it starts at index k+3. Alternating geometric tails give widths L=alpha^k and S=alpha^(k+1), respectively. There are F_(k+1) large and F_k small intervals. (The interval construction and physical realization are as in the source.)

## The exact seam superposition

Each boundary is congruent to b alpha modulo one for a positive integer b<=N. Indeed the coefficient of alpha in the retained error is -u, using (-alpha)^i=F_(i-1)-alpha F_i. If the first free tail index is s, the two tail extremal coefficients are F_(s-1), F_s. In the last-zero case u<=F_(k+1)-1, so both b lie between 1 and N. In the last-one case F_(k+1)<=u<=N-1 and s=k+3; the same bounds follow from F_(k+3)=N+F_(k+1). There are N distinct circle boundaries, so they are exactly {b alpha mod 1:1<=b<=N}.

The two carry seams, epsilon(A)+epsilon(B)=-alpha² and =alpha, are the SAME circle reflection y=alpha-x mod1. The reflected partition has boundary indices 1-N,...,0 disjoint from the original ones by irrationality. Their common refinement therefore has exactly 2N cells. Each cell is one interval along a carry seam inside an open ordered endpoint rectangle. Conversely a rectangle with both carry outcomes of positive area must cross a seam; since both widths <=alpha^k and 2alpha^k<1 for k>=3, it cannot cross both seams. Thus exactly **2F_(k+2)** of the F_(k+2)^2 ordered boxes need a bit (not just the observed three-bit 10 of 25). All other boxes determine the carry. In these boxes the source's unit bit of A+B remains sufficient, because refining the three-bit endpoint intervals never creates a new ambiguity invisible at depth three. Each ambiguous rectangle has two outcomes of positive measure, so one bit is necessary there under the source's joint golden equidistribution.

## Exact area cost, including the small-cell correction

Let sigma=(-1)^k. A positive arc length S=alpha^(k+1) is a displacement of sigma F_(k+1) alpha modulo one. Because minimum original gap is S, every pair at this displacement with both indices in [1,N] is a small interval. If k is even, its start b belongs to [1,F_k], and the reflected boundary with index b-N lies strictly inside at displacement alpha^(k+2). If k is odd, its start b belongs to [F_(k+1)+1,N], and the reflected boundary b-F_(k+3) lies inside at displacement alpha^(k+3). These indices lie in [1-N,0]. There can be no second interior reflected boundary since their minimum gap is also S. In the even case the inside boundary is the START of a reflected S-gap (add F_(k+1) to its index, still in range), and its preceding gap is large since subtracting F_(k+1) leaves the range. In the odd case the inside boundary is the END of a reflected S-gap (its predecessor adds F_(k+1)), and the following gap is large. Hence each small original cell overlaps exactly one small and one large reflected cell, each in a nonempty open interval. Symmetry gives the same for reflected small cells.

The rectangle counts are consequently SS=SL=LS=F_k, LL=2N-3F_k. The ray's endpoint phases are jointly uniform, so the probability of needing the additional physical sum-unit bit, when only requested on ambiguous boxes, is exactly
```
p_k = (2N-3F_k) L² + 2 F_k L S + F_k S²
    = alpha^(2k) [2F_(k+2)-(2-alpha)F_k].
```
Binet gives the sharper expansion (in fact equality)
```
p_k = ((2+3alpha)/sqrt(5)) alpha^k
       + (-1)^k alpha^(3k+1)/sqrt(5).
```
Thus the exact asymptotic coefficient is 1.723606797... and the bias alternates at exponentially smaller order. At depth three p_3=4alpha^6+4alpha^7+2alpha^8, precisely the inherited value. At depth ten there are 288 ambiguous boxes out of 20736, with weighted probability about 0.0140141. Count uniformity and phase-mass uniformity are not interchangeable.

## Exact replay

Enumerate endpoint intervals by the signed alpha powers in Z[alpha]. For a tail beginning at s, the lower end adds -alpha^(s-1) if s odd, else -alpha^s; the upper end adds alpha^(s-1) if s even, else alpha^s. Sort the intervals, reflect about each seam, sweep both lists, and count each strict positive overlap by the original and reflected widths. The following exact counts were checked through k=17 (all arithmetic in Z[alpha], no near-seam floating comparisons).

| k | N | LL | each of LS,SL,SS |
|---:|---:|---:|---:|
|3|5|4|2|
|4|8|7|3|
|5|13|11|5|
|6|21|18|8|
|7|34|29|13|
|8|55|47|21|
|9|89|76|34|
|10|144|123|55|
|11|233|199|89|
|12|377|322|144|
|13|610|521|233|
|14|987|843|377|
|15|1597|1364|610|
|16|2584|2207|987|
|17|4181|3571|1597|

The weighted cost is for a fixed physical primitive ray, including any specified admissible dyadic endpoint residues, not an average over unconstrained integers of arbitrary parity. It is an on-demand one-bit decoder, not a proof of global square-sum coverage. The literal Fibonacci boundary bank here is the golden analogue of the preceding radix-nine fixed-modulus occupancy: in one case the full geometry of the interval endpoints supplies the exact contact law, whereas uniform occupancy alone would miss the carry boxes. Unlike an unmarked cycle-overlap histogram, the two direction-specific widths are indispensable before taking their product.

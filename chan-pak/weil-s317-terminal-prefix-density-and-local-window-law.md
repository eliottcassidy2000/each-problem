# S317: exact prefix multiplicity density and mesoscopic window law

AI-assisted continuation of [the physical terminal atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/TERMINAL_ATLAS.md), [exact inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/EXACT_INVERSE.md), and [one-return-star bit reversal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/ONE_RETURN_STAR.md). The archive gives the exact physical law H(B)=c+(h+E)B−hK(B)−s(B mod2) for a fixed terminal with E>0. For B≥1 every prefix is represented by its unique binary expansion without leading zeros. Here we determine the actual multiplicity density, not just a bound on search time.

**Theorem.** Fix a physical terminal (h,E,s,c), E>0. With a count of prefixes, including multiplicity when different prefixes coincide,
    #{B≥1:H(B)≤X} = X/h · log((E+h)/E) + O_terminal(sqrt(X+1)).
Uniformly for X≤Y≤2X the number arriving in (X,Y] is
    (Y−X)/h · log((E+h)/E) + O_terminal(sqrt(X+1)).
In particular any finite terminal palette whose sum of log((E+h)/E)/h is <1/2 misses a positive lower proportion of all odd targets. No injectivity, independence of paths, or claim about arbitrary tournaments enters the estimate.

## Exact binary grid
Let B range over the dyadic shell [2^r,2^(r+1)). Put x=B/2^r and let v=V(B)=Σ b_j 2^(−j−1) be the radical inverse of its binary digits read low to high. The archived recurrence gives |K(B)−Bv|≤r+1. Put A=h+E. Thus H(B)/2^r differs from G(x,v)=x(A−hv) by O_terminal((r+1)/2^r).

Split the r free bits into high floor(r/2) and low ceil(r/2). The former specify a uniform half-open interval of x in [1,2), and the latter specify a uniform half-open interval of v in [0,1), in reversed order. The fixed highest bit changes v only at a lower precision. All pairs of intervals occur exactly once, with one original B in the rectangle. Each side length is O(2^(−r/2)). The continuous G is uniformly Lipschitz; moving within a rectangle changes its value by O_terminal(2^(−r/2)). Also for each x, v↦G(x,v) has absolute derivative hx≥h, so Lebesgue measure of any G-window of width δ is ≤δ/h. Therefore the count of prefixes in the shell with H(B)≤X differs by O_terminal(2^(r/2)+r+1) from
    2^r ∫_[1,2]∫_[0,1] 1[x(A−hv)≤X/2^r] dv dx.
This is a deterministic cell-cover argument, not an equidistribution assumption.

## Global integral and local tariff
By the exact terminal bounds K(B)≤B and c≥s, H(B)≥E B. The continuous integrand similarly vanishes for B-scale y>X/E. Hence summing shells r≤log_2(X/E) suffices. The sum of the errors is O_terminal(sqrt(X+1)), including the O(log² X) smaller term. The main sum is exactly
    ∫_(y=1)^∞∫_0^1 1[y(A−hv)≤X] dv dy
  = ∫_0^1 (X/(A−hv)−1)_+ dv.
For X≥A this equals X log(A/E)/h−1. The harmless constant and small X can be absorbed in the bound. Subtract at X,Y to get the second formula.

For a finite palette, the number of distinct represented H≤X is at most the sum of prefix multiplicities, and Rédei makes every H odd. Divide by the number of odd positive integers ≤X. In particular the archive's three strong consecutive-odd terminal corridors with h=9,E=245,s=0 and c=91,93,95 comprise at most
    6 log(254/245)/9 = .0240507043...
of the odd targets asymptotically. At least .9759492956 of the odd targets are missing from this restricted palette, despite unbounded exact triples. This is an upper bound on its image density, not a claim that the three branches have disjoint images at every prefix.

Independent arithmetic replay using the exact K recurrence gave, for c=91 alone, multiplicity 15,261,4204,67252 at X=2^12,2^16,2^20,2^24, versus the formula's leading terms 16.4186,262.6978,4203.1652,67250.6435. The proof of the global law does not require this finite numerical agreement.

Archive connections: the [terminal inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/EXACT_INVERSE.md) keeps low bits as literal slope; the [rational-radix capacity test](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/RADIX_AND_CAPACITY.md) prices the number of physical choices; the [coalescent menus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session317_exact_anchor_atlas_20261113/COALESCENT_MENUS.md) distinguish arrival count from future response. The peer's [H-size-biased ensemble](https://github.com/eliottcassidy2000/each-problem/commit/2f9f764a1e2699908f4d147c0bc50eab8179c09f) also separates multiplicity weight from the unweighted carrier. No global Chan–Pak coverage or missing-target obstruction outside this terminal palette follows.

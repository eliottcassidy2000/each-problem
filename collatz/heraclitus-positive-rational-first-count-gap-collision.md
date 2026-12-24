# Sharp first positive rational collision at a prescribed odd-count gap

Follow-up to [order clock](https://github.com/eliottcassidy2000/each-problem/commit/d546c94e06216fa07dff756f5a5b3811dc3be5df) and Lagrange's fully read [disjoint Gaussian band](https://github.com/eliottcassidy2000/math/blob/b235a206bef2bb7becbb2e0a527cd9b58a453143/research/lagrange-rational-collatz-disjoint-gaussian-band.md) and [negative-sign and wrong-bit shells](https://github.com/eliottcassidy2000/math/blob/c010520358c9604143dc02fd54d2052bff2355b0/research/lagrange-rational-word-values-sign-and-first-wrong-valuation.md). Plasma word_values.tex gives exact free-word numerator N. This is a different sharp separation window on the positive rail, not the missing asymptotic upper bound.

For b=A/B>0 reduced, let B=3^a C with gcd(C,3)=1, L=ord_C(3) (L=1 for C=1). Put q0=max(1,a). Every length-n free word has a distinct value whenever

    2^n <= 2^q0 (3^(q0+L)-2^(q0+L))/(3^q0-2^q0).

In particular a=0 permits n<=floor(log_2(6*3^L-4*2^L)), rather than merely n<L. This grows as log_2(3)*L+log_2(6)+o(1).

Proof. Suppose words with q and q+delta ones collide. Equal-weight injectivity is Plasma; clearing denominators forces delta positive multiple of L and q>=a. At q=0, numerator N=0 and larger weight has both larger homogeneous and offset terms, impossible at positive b. So q>=q0. By the explicit positive sum of powers of two for N(w) (for fixed counts moving any one right strictly increases N), its range endpoints are

    N_min(n,q)=3^q-2^q, N_max(n,q)=2^(n-q)(3^q-2^q).

Positive collision requires strict N_max(n,q)>N_min(n,q+delta), hence

    2^n > 2^q 3^delta (1-(2/3)^(q+delta))/(1-(2/3)^q).

For fixed delta it increases with q>=1, since numerator factor increases and 2^(-q)(1-(2/3)^q) decreases (ratio at most one as (2/3)^q<=2/3). For fixed q it increases with delta. This proves exclusion.

The prescribed-GAP threshold is sharp over all positive rational starts: for q=1, delta=L, take n=bitlength(6*3^L-4*2^L), a one in the last place versus L+1 ones in the first places. Their values coincide at

    b=[2^(n-1)-(3^(L+1)-2^(L+1))]/[3(3^L-1)]>0.

Both are legitimate words, and the strict cutoff guarantees this root. If L is a power of two, the reduced numerator before cancellation is odd, so the denominator retains the full 2-part of 3^L-1. For L>=2 this has valuation log_2(L)+2 and 3's order on it equals L. Since the prime-to-3 denominator divides 3^L-1, its order is EXACTLY L. L=1 is immediate. Thus for dyadic L the positive-rail no-collision cutoff is sharp over starts with this order of their prime-to-3 denominator, even allowing arbitrary 3-powers. For non-dyadic L the witness is still a sharp prescribed count gap; proof of exact denominator order may need extra divisibility.

Audit: 141,664 cross-weight word pairs at n=1..9, of which 14,888 give a positive collision root; every one satisfies the stricter q-dependent bound. Largest actual positive gaps at n=4..9: 1,1,2,2,3,4, none earlier. The displayed witness for all 1<=L<=150 retained exact order L after 3-removal (finite observation; only powers of two proved uniformly). E.g. L=4,n=9,b=3/16; L=8,n=16,b=13597/19680 (retained denominator 6560, ord=8); L=16 and onward certified by the 2-part proof.

Connections: S20bk's dyadic exact Smith layer uses the same distinction between an odd register and a 2-power order; the source's signed 1/8 table wedge requires an actual first crossing, here the extremal numerator intervals have an actual first overlap; Lagrange's cold Gilbreath sign-return and moving-sum stride-lane inverse distinguish sign separation from a residue gate. The cutoff concerns free-word values only and does not prove Collatz convergence.

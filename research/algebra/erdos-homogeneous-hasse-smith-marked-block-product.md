# Homogeneous Hasse Smith spectrum: one marked carry and closed block products

Source: [M66903](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-11/src/P/M66903.lean), read in full (w154556 coefficient house sum, w812224/w939470 ordinary derivative bounds). This is a separate integral Hasse extension, not a Lean replay or global geometric statement. Use the [proved arbitrary-total-order deficiency formula](https://github.com/eliottcassidy2000/each-problem/commit/c0741a86331bbaffe28da2f17ba04b60692915cc).

Fix homogeneous degree N, d variables, order 0<=h<=N, and prime p. Each named monomial i=(i_1,...,i_d), sum i_j=N, has its own disjoint jet-output block. Its Smith valuation is the number of q=p^r with sum(i_j mod q)<h mod q. In the homogeneous slice
    sum(i_j mod q) = N mod q + q C_r,
where C_r>=0 is the ordinary sum carry into digit r. Thus only the eligible cuts
    E={r>=1: h mod p^r > N mod p^r}
can contribute, and at those cuts precisely C_r=0 contributes. No second carry is needed. This also proves that the entire histogram depends on h only through that named cut mask. The mask is unchanged by h -> N-h.

## Closed marked intersection product

For any subset of eligible cuts r_1<...<r_m, set q_j=p^r_j, q_0=1. The number of homogeneous monomials simultaneously deficient at all these cuts is exactly
    F(S)= binom(floor(N/q_m)+d-1,d-1)
          * prod_{j=1}^m binom(floor((N mod q_j)/q_{j-1})+d-1,d-1).
Here empty S has F(empty)=binom(N+d-1,d-1).
Proof: zero sum carry at every marked cut means each separated digit block has coordinate sum equal to the corresponding block of N. Block sums are strictly smaller than their radix, so stars and bars never encounters an individual digit-block cap. The high block is unconstrained except for its sum floor(N/q_m). Blocks concatenate bijectively. Thus the marked joint law is a literal product, not an independence claim.

Let H(z)=sum_i z^v(i). Expanding one factor 1+(z-1) for each actual mark gives
    H(z)=sum_{S subset E} (z-1)^|S| F(S).
The product sum can be evaluated by a last-mark chain recurrence with O(L^2) polynomial operations for L digits of N: from cut a to b>a multiply by (z-1) binom(floor((N mod p^b)/p^a)+d-1,d-1), and terminate with the high-block binomial. Start at cut 0 with weight 1; allow termination at any cut including zero.

Equivalent direct digit transfer: ordinary degree carry c between 0 and d-1; choose digit sum s of d digits with c+s=N_a+p c'. Weight by its coefficient in (1+x+...+x^(p-1))^d and by z iff c'=0 and a+1 belongs to E. Start and end carry zero. This is d states, rather than a d(d+1) joint carry product.

## Exact global torsion exponent and the whole primitive slice

For every column the p-exponent is bounded by |E|=v_p binom(N,h) by Kummer. The vertex monomial (N,0,...,0) attains the bound simultaneously at EVERY prime. Consequently the exponent of the torsion subgroup of the integral cokernel of the full homogeneous order-h jet map is exactly binom(N,h). (The free part of the cokernel is irrelevant.) It is torsion-free iff binom(N,h)=1, i.e. h=0 or N, including N=0. Over Z_p every column is primitive iff binom(N,h) is a p-unit. In particular N=p^L-1 gives primitive columns at every h in every number of variables; more generally any N with all lower digits p-1 has this property. These are information statements; the number of surviving individual jet slots can still vary radically with h.

## Exact checks

Independently enumerated all compositions of N into d=2,3,4 coordinates for N<=32, every h=0..N and p=2,3,5,7. Direct prefix deficits and the marked-window product expanded into z-coefficients agree on all 6,732 histograms, 6,972,108 named columns and 16,695 marked intersections. A separate direct min-convolution of literal binomial valuations over all i,j<60, h<=i+j, p=2,3,5 matches the already proved arbitrary-h prefix formula on 648,000 cases.

Historical source comparisons:
- [Gaussian square carry matrix](https://github.com/eliottcassidy2000/math/commit/aa7e54ae74689b2db2ae409190d9c34fd993a7c2): distinguish full incoming states from reachable slice.
- [Homogeneous tree boundary powers](https://github.com/eliottcassidy2000/math/commit/79b7d35591c1fdb60d655621629f4afa168e81c9): fixed branching and homogeneous restrictions may simplify the receiver, but a physical terminal constraint stays essential.
- [Spitzer no-descent convolution](https://github.com/eliottcassidy2000/math/commit/34f74a5204ad81a434c68fbabb25375e0017ffd8): grouping by the final reset produces a renewal-type convolution; no claim of a Collatz proof.

The homogeneous formula uses equal weights. It does not imply aggregation for unequal weighted total orders or compute general global norms.

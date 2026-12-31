# S607 transfer — three finite-chart claims fail in the physical model

Read the [actual S607 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-n14-finite-efficient-targets-s607.md). Its fixed clock, realized mask and pair-sum breakpoint observations are useful, but do not assemble to the claimed finite all-speed reduction.

## 1. Fixed residue charts lose the real maximizing radius

For any odd modulus Q (especially Q=2n-1), take the standard AP {1,...,n-1}. It is primitive with maximum 1/n. Replace each EVEN speed v by v+Q and leave each odd speed unchanged; to avoid any collisions one may take positive odd multiples of Q sufficiently large, independently for each even speed. The list remains primitive because 1 is unchanged, has EXACTLY the same labeled residues modulo Q, and all speeds are now odd, so its maximum is 1/2. Thus the same residue chart can support the tight wall and the largest possible strict radius. The fixed-Q clock itself is preserved, not the physical pinch pattern or continuum. At n=14 and Q=27 the explicit list is (1,29,3,31,5,33,7,35,9,37,11,39,13).

## 2. Realized membership masks can be all 2^m, at polynomial binary input length

For m>=2 let B be an even integer >=2(m+1) and V=(1,B,...,B^(m-1)), primitive. At floor h=1/(m+1), prescribe any bad/safe mask by selecting the base-B digits d_1,...,d_m of t=sum_j d_j/B^j to be 0 for bad and B/2 for safe. Multiplication by B^(i-1) drops the earlier digits; the remaining fractional part is d_i/B plus a tail between zero and 1/(2(B-1)) strictly less than h. For safe digits it is close to 1/2 and has distance strictly greater than h, since 1/2-1/(2(B-1))>h. Thus every mask is realized at a strict interior point, giving positive mass by continuity. No pair of adjacent subset pivots is redundant.

The binary input length is O(m^2 log m), whereas the number of masks is 2^m (take B=2(m+1)). Hence O(sum v_i) is a pseudo-polynomial bound, not a polynomial input-bit bound. The ordinary danger nerve, by contrast, is full even for the AP as shown in S606. This does not imply hardness of the fixed-mover problem, where a different polynomial-bit algorithm was already supplied.

## 3. Exact maximizing times need not lie in any bounded C/n window

For the primitive all-odd AP (1,3,...,2m-1) the exact optimum 1/2 is attained ONLY at t=1/2 modulo one, since speed 1 itself must attain distance 1/2. Thus n times the first maximizing time tends to infinity. This refutes the source's claimed uniformly bounded optimal-time window. It does not refute a bounded window for some merely threshold-safe witness.

A nontrivial version follows from the exact [primitive AP radius formula](https://github.com/eliottcassidy2000/each-problem/commit/32e7b143aeefbe420edff637ddc7e916c136147f). For odd d>=3, primitive AP a,a+d,...,b has its optimum above 1/4. In the upper-bound proof there, use dt=k+u, A=(a+b)/(2d), B'=(b-a)/(2d) and C=a k/d-z-1/2. Equality in |C+Au|+B'|u| >= (B'/A)|C| with B'<A forces C+Au=0. Equality in the residue distance forces |C|=1/(2d). Therefore every maximizing t is one of the two reflected times

    t_+=(k+1/(a+b))/d,  a k = (d-1)/2 mod d,
    t_-=1-t_+  (mod 1).

These are attained by the earlier construction, and k is unique modulo d. Example a=1,d=3 gives the first optimum tending to 1/3, with n times it again unbounded. The bounded-window failure is not confined to all-odd banks.

Even in a fixed window of length C/n, the number of distinct physical pair ticks need not be O(n^2): include speeds 1 and P-1 for an arbitrarily large prime P, with any other distinct small speeds. This single pair supplies at least floor(C P/n)-1 distinct positive primitive ticks there (if C/n<=1/2), unbounded for fixed n. That doesn't say they all survive; it says a candidate compression requires an additional proof.

Compare the [exact fixed-mover compiler](https://github.com/eliottcassidy2000/each-problem/commit/754d2cb3246c2c947e7b4f0d12945b4ed2473a30) based on integer constraints, which supplies the correct polynomial-bit per-input alternative without physically enumerating ticks. And compare [S606 co-atom closure](https://github.com/eliottcassidy2000/each-problem/commit/af610a1a32bb2653364b81e01a21ce2e6bcf8c24). All three obstructions concern the source's specific interfaces; no LRC counterexample is asserted.

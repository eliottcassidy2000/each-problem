# Transfer 626 — Pascal resonance is a digit sieve, not a Pisano period

Source: [KPS S88](https://github.com/eliottcassidy2000/math/commit/5b67c2f11b9502a362d560e2b1b6edbc6fbe4052). Write m=k+1, A=binom(2m,m)/2, B=binom(2m,m−1), C=2A. The proposed period 24 mod 2 and mod 3 is not an all-order period. The following exact joint law replaces it.

## Mod 2
By Kummer, v₂(A)=s₂(m)−1. Thus A is odd precisely at m=2^j. By Lucas, B is odd iff (m−1)&(m+1)=0. For even m both summands are odd; for odd m write m=2u+1, so the condition becomes u&(u+1)=0, equivalent to u=2^j−1. Thus B odd precisely at m=2^j−1, j≥1; C is always even. In the flattened interleave the nonzero indices are 3(2^j−1) and 3(2^j−2)+1 respectively. Apart from the initial endpoint, the two hits occur two apart at each dyadic scale, with unbounded all-zero gaps. Hence there is no eventual period.

## Odd prime p
Let h=(p−1)/2. For 1≤m<p^L exactly the following counts occur for the pair of indicators (p∤A,p∤B):
- (1,1): h(h+1)^(L−1).
- (1,0): (h+1)^(L−1)−1.
- (0,1): (h+1)^(L−1).
- (0,0): p^L−(h+2)(h+1)^(L−1).

Proof. A is nonzero mod p iff m+m has no carry, i.e. every digit of m lies in [0,h]. If p∤m+1, the exact identity B=C m/(m+1) says B is nonzero precisely when A is and p∤m. The first two counts immediately follow. If p|m+1, write m=p^s u−1 with s=v_p(m+1)≥1 and p∤u. The no-carry condition for (m−1)+(m+1) has no restriction in the lowest s digits (there the second summand is zero), and reduces in the high part to (u−1)+u without carries. Since u has nonzero lowest digit, this requires that digit to be in [1,h] and all others in [0,h]. For s<L there are h(h+1)^(L−s−1) choices; for s=L there is the single choice u=1. Summing yields (h+1)^(L−1). Subtracting from the total p^L−1 gives the last bin.

Consequently the union of the first two strands' nonzero supports has exact fractal counting exponent log_p((p+1)/2); neither strand is eventually periodic. Indeed density zero and infinitely many hits are incompatible with eventual periodicity. For p=3 the joint support through m<3^L has exactly 3·2^(L−1)−1 hits. This is a literal binary-digit tree in ternary space, with an additional suffix-of-2 carry channel. The matching of exclusive hits up to one endpoint is exact, not a numerical resonance.

The independence polynomial identity I(C_n,2)=2^n+(-1)^n remains true (eigenvalues 2 and −1 of the hard-core transfer matrix). But it does not confer a period on the binomial strands; recurrence over a finite-state periodic clock and unbounded radix carries are different mechanisms. Nor does the abstract graph C3 alone certify a tournament with H=7.

## Cross-links
- [Time-as-orbit/reset commensurability](https://github.com/eliottcassidy2000/math/commit/aeb97c98d565ab0f1b83bfb0bd4e846b99e5df10): literal finite-state clocks vs unbounded carry.
- [Radius-parametric window stack](https://github.com/eliottcassidy2000/math/commit/798bd4ea41d46f3d899b8291a8ad3c9a874795d0): preserve the suffix state instead of equating periodic windows.
- [Two staircases under n→n+2](https://github.com/eliottcassidy2000/math/commit/3caa3c6cf42f1386ae2d668d8b5fad95d4607255): exact second support created by a one-digit arithmetic shift.
- Hadamard's signed-spine variance/tail separation in the seminar thread: finite-degree agreement need not determine the high-order register. Here exact same-sized exclusive bins do not equate marked addresses.

This is an exact arithmetic result, not a resolution of Chan–Pak, Gilbreath or Collatz.

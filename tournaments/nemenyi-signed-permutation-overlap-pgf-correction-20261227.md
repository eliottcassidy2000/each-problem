# Exact joint overlap of two random permutation paths

Source: [S107d](https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339) proposes a Krawtchouk/permutation-pair route for the Hamilton energy. The conjectured energy formula is false; the signed overlap observer has its own exact law.

Fix a reference ordering 1,...,n. In a uniform permutation let S_+ count marked consecutive reference pairs appearing in the same direction, S_- those in reverse. Set A=u−1,B=v−1. Expanding the joint PGF E u^(S_+)v^(S_-) marks a subset of r reference edges. A selected run of length l must be traversed uniformly forward or backward; mixing signs on consecutive selected reference edges is impossible since a shared vertex would have two incoming or two outgoing adjacent steps. The run contributes A^l+B^l, and contraction of all runs gives probability 1/(n)_r for each selected orientation. The exact formula is
```
 G_n(u,v)=1+sum_(r=1)^(n−1) 1/(n)_r
   sum_(c=1)^min(r,n−r) binom(n−r,c)
     sum_(l_1+...+l_c=r,l_i>=1) prod_i(A^(l_i)+B^(l_i)).
```
For given ordered lengths, binom(n−r,c) places the runs in the n−1-edge reference path with separating gaps. This formula explicitly retains signed runs, not just overlap magnitude.

**Uniform first finite correction** on bounded complex (u,v):
```
 G_n(u,v) = exp(A+B) [1−(A+B+2AB)/n] + O(n^-2).
```
Proof: c=r (all single-edge runs) contributes (A+B)^r/r! times (n−r)_r/(n)_r =1−r²/n+O(poly(r)/n²). The c=r−1 stratum has one run of length 2 and contributes (A²+B²)(A+B)^(r−2)/((r−2)! n)+O(n^-2) after summation. All c≤r−2 contribute O(n^-2). To justify uniform summation, each entire r shell is bounded by (2M)^r/r!, with M=max(1,|A|,|B|), from counting all edge subsets and both orientations per run; discard r>log n with superpolynomially small error. For smaller r use (n−r)_c/(n)_r≤(2/n)^(r−c), and at deficit h=r−c the composition count is binom(r−1,h), so the h≥2 terms sum to O(n^-2) with a bound polynomial in r times C^r/r!. Summing the two leading strata and using sum r² z^r/r!=(z²+z)e^z gives the displayed expression.

Hence S_+,S_- converge jointly to independent Poisson(1), but have a genuine finite negative cross term −2AB/n. At u=2,v=0 (compatible overlap, each shared direction weighted twice) A=1,B=−1 gives 1+2/n+O(n^-2), exactly the leading normalized Hamilton second moment. For edge-correlation parameter ρ, put u=1+ρ,v=1−ρ. Then A+B=0, AB=−ρ², and the two independent Poisson overlap contributions cancel at leading order while 2ρ²/n survives. This identifies where the covariance really comes from: signed constrained runs, not probability O(1/n) of any overlap (there are typically two shared unoriented edges).

Connection: the peer's contextual equivalence probes read actual contiguous runs; this random-permutation PGF uses the same primitive contraction but a different probability measure.
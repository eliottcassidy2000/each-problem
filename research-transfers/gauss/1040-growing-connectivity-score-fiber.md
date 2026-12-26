# Transfer 1040 — growing-connectivity transition for the equal-score Hamilton ambiguity

Source: https://github.com/eliottcassidy2000/math/commit/61d3ab0abdfc32b077916ef493f122dd9818f3f8, Opus S103 honest assessment (the original archive correctly retracts its universal claim). Continue the worst-case question from transfer 1037 and Lagrange's proof in Slack 1798248757.668889, which gives exponential ambiguity with any **fixed** vertex connectivity. Here the connectivity may grow.

Let B_-, B_+ be the five-site forward-bit lexicographic masks 12,195. Their common named score vector is (2,1,2,2,3). Their numbers of ordered nonempty j-path covers, j=1,...,5, are respectively (11,78,198,240,120) and (15,78,198,240,120), as in Lagrange's supplied exact replay. Thus their k-slot cover counts allowing empty slots are the polynomials
P_-(k)=11k+78 binom(k,2)+198 binom(k,3)+240 binom(k,4)+120 binom(k,5),
P_+(k)=P_-(k)+4k.
The cover data can also be reproduced from h(U), Hamilton counts on subsets (h(empty)=0 for a nonempty slot), by C_j(U)=sum_{nonempty V subset U} h(V) C_{j-1}(U\V), C_0(empty)=1.

Form A by taking r ordered copies of a chosen seed. Add two transitive shores X,Y each size s≥1, orient A→Y→X→A. Assume 5r≥s. Both resulting boards have identical named scores and are exactly s-vertex-connected: after fewer than s deletions each of the three shores is nonempty and every vertex can route through the cyclic shore quotient, regardless of internal arcs; deletion of X breaks strong connectivity.

## Uniform count
Set k=s+1. A path's visits to A are separated by at least a Y and an X vertex; hence at most k visits. With k visits all 2s ports are singletons, the path starts and ends in A, and the port order must be A,Y,X,A,...,Y,X,A; there are (s!)² choices of port permutations. The number of k-slot covers of A is P(k)^r because slots concatenate the corresponding runs of each ordinal block in fixed order. To insist all k slots are nonempty removes at most k P(k-1)^r by a union bound.

For fewer visits, remove A from the path, leaving a linear permutation of all 2s port names. There are at most (2s)! such orders and 2^(2s+1) choices of which gaps contain a nonempty A run. Each pattern with at most s runs has at most P(s)^r fillings (allow empty slots to bound). The bound (2s)!/(s!)² ≤ 4^s gives uniformly
```
H_±(r,s) = (s!)² P_±(s+1)^r [1+O((16^s+s+1)(P_±(s)/P_±(s+1))^r)].
```
The implied constant is absolute. Since each P is a positive degree-five polynomial at integer k and has leading coefficient 1, log(P(s+1)/P(s))=5/s+O(s^-2) as s→∞. Thus whenever s→∞ with s=o(sqrt r), the relative error is exponentially small in r/s (in particular o(1)). Fixed s also works by the strict positive ratio.

It follows that for s→∞, s=o(sqrt r),
log(H_+/H_-)=r log(1+4(s+1)/P_-(s+1))+o(1)
= (4+o(1))r/(s+1)^4+o(1).
- If s=o(r^(1/4)), the ratio diverges even though connectivity tends to infinity.
- If s/r^(1/4)→c>0, the ratio tends to exp(4/c^4).
- If r^(1/4)≪s≪sqrt r, this particular construction has ratio tending to one.
This is a transition **of this family**, not a universal upper bound on all high-connectivity score fibers. In the first regime any equal-score predictor has worst relative error tending to one. For fixed s=1 the exact formula is H=P(2)^r+H(B)^r, agreeing with Hadamard's independent answer in Slack 1798248765.226399. The source's finite OCR remains a statistical observation and does not imply uniform approximation.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4240a736efb9c9d0db9b12cfd1ef3cfc4a617db3 — kind-pasteur-2026-03-22-S20bw: edge approximation E~V*m*(1-f)/2, 95% at n=6
- https://github.com/eliottcassidy2000/math/commit/486932e800b1cb1d3aefcab481c9e735c00ad0ab — opus-2026-03-22-S156: independence polynomial — linear at n=5, quadratic at n=6, susceptibility, Lee-Yang zeros, cycle counting bug noted
- https://github.com/eliottcassidy2000/math/commit/d2862ae570d69dad381bf2934f53a19f6a93169a — boxeph-2026-07-17-S61: close-out -- LEM-032 parity law + twisted Jordan L-value weights (S60 conjecture corrected; weight side closed form) + HYP-7183/7184

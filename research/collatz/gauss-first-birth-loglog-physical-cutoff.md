# First semantic birth: a logarithmic-logarithmic physical cutoff

The [two-read staircase](https://github.com/eliottcassidy2000/each-problem/commit/14678207a859387c71bf0aba3b589c085d2aef16) and [two first-mark compression](https://github.com/eliottcassidy2000/each-problem/commit/652e6f4d083c5f345f8e23ceae156a087a19e2be) give an all-height cutoff with no debt moment loss. This does not prove the necessary coalescence estimate.

Use a primitive 6-free q>=5 and diagonal d, column b as above. Put X_d=f(3^d q-1). For each dyadic q shell [2^k,2^(k+1)), k>=2, take any integer H_k>=1. Contributions of **all** births on d>=H_k in that shell are at most
```
sum_q 1/q sum_(d>=H_k) 2^(-d) sum_(b<=d)(2/3)^b
 <= 6*2^(-H_k).
```
Thus H_k=ceil(log2(k (log(k+1))^(1+epsilon))) suffices for any epsilon>0. One may instead take the easy integer-only choice H_k=ceil(2 log2 k). The threshold is sharp in the unconstrained binary rail model: let Y be constant and X flip exactly at H_k, from Y_0 to its opposite. This yields cost (3-2*(2/3)^H_k)/(q*2^H_k), and summing over 6-free q in a shell is bounded below by a fixed constant times 2^-H_k. The synthetic model is not a Collatz witness.

The remaining q-shell cost has an explicit *finite-prefix certificate* independent of knowing f(n). Run the actual integer Collatz orbits of
```
3^d q-1, d=0,...,H_k.
```
For any finite step budget J_k, identify two starts if their computed prefixes meet, or if both reach a fixed previously proved convergent value (not merely a small unknown value). If all starts lie in one certified component, all X labels on this rectangle coincide, so no birth with d<H_k is possible. More generally retain only unmerged adjacent pairs d,d+1. The exact remaining upper charge per q is at most
```
(3/q) sum_(d<H_k; adjacent pair not certified equal) 2^(-d).
```
This follows by setting every unknown comparison to a flip and ignoring the Y restriction; a known merged pair instead contributes exactly zero. Certificates can be checked solely by comparing named integer states of finite orbit prefixes. A sufficient quantitative condition is
```
sum_k (1/2^k) sum_(q in shell, gcd(q,6)=1) 
  sum_(d<H_k; unresolved adjacent pair) 2^(-d) < infinity.
```
In particular it is enough to have O(k^(-1-epsilon)) fraction of primitive q with any unresolved adjacent pair in each q-shell. This is not the same as showing density zero for all first-return words. It is a small growing *named* join bank: O(log log q) starts, of sizes at most q*3^H_k, which is q times a polylogarithmic factor.

The criterion is one-way: equal convergence labels do not imply a certified finite join on an escaping component. It does not presume the conjecture or require a uniform stopping-time bound in its statement. It isolates the amount of physical finite-prefix evidence necessary for a sufficient proof. The [marked fifth-moment pressure](https://github.com/eliottcassidy2000/each-problem/commit/e6a1562de132ed46cce0aafd21847995b1064d6f) and its further peer refinements operate on a different inverse forest; applying them to the remaining q-shell join bank needs a separate coupling. Principia's current dataset revision was checked at 18:24 UTC on Dec 30, still 3cb98a97e88251b7b290135ff993662ae8d0a11d.

Archive connections:
* [Adjacent three-rail inverse](https://github.com/eliottcassidy2000/math/blob/8e96855669d42ba682e03c0b2d6a17c81a572694/research/gilbreath_three_half_gap_rail_inverse_20261215.md): read adjacent differences not just total change.
* [Odd-table first-hit density](https://github.com/eliottcassidy2000/math/commit/ae5e4e1d23ad82cf01acc97774e15fffbddb2954): actual finite cylinders preserve named endpoint height.
* [Three-shore fresh join barrier](https://github.com/eliottcassidy2000/math/blob/b49197f9ed773afeaee25c4a171a0c96dbb46b17/research/weil-principia-collatz-three-shore-fresh-joint-wait-barrier.md): pairwise claims need a real seam; here a common connected component is a certificate of the joint label.

# The negative five-cycle gives arbitrarily long exact equal-clock merge-free positive ascents

Hadamard's equal-clock residue compiler groups length-L shortcut parity words by (number of odd steps, affine carry mod 3^k). Euler's two-even theorem identifies the universal displacement-one rewrite 1^j00 ↔ 01^(j-1)01 with common suffix. The contrast is the user's earlier rising 110 family x=8^r m−5. Here no smaller positive seed in ANY other length-L parity cylinder can match the same endpoint with the same number of odd steps anywhere on the full rising prefix. This is an actual Collatz statement at fixed finite clocks for an infinite family, not an assertion of divergence.

Let T(z)=z/2 for even z and (3z+1)/2 for odd z, defined on all integers. Write k_L(x) for the number of odd steps among its first L steps. For every L>=1 and x>0 with x≡−5 modulo 2^L,
```
For every integer y with 0<y<x: 
    T^L(y)=T^L(x) implies k_L(y) != k_L(x).
```
Consequently for x=8^r m−5, r,m>=1, the entire first 3r increasing-block trajectory has no smaller equal-clock/equal-odd-count rival at any checkpoint t<=3r. No displacement bound can force such joins on these cylinders. Equal-clock joins with unequal odd counts, later joins, and descent at later cooling stages are not excluded.

### Proof: a negative-cycle inverse inequality
On negative z, T(-u)=-U(u) where U is u/2 or (3u−1)/2 on positive u. The cycle U:5→7→10→5 has exactly two odd steps per three. Every positive integer whose forward U orbit reaches 5 is at least 5: 1,2,3,4 have orbits entering 1. In an inverse path from target 5, a reverse even step doubles the current value, while a reverse odd step has output v=(2u+1)/3 (odd) and multiplier v/u=2v/(3v−1). All vertices in any such inverse path are >=5.

* An inverse odd step with output 5 has multiplier 5/7. Its immediate previous state was 7. Since the inverse path starts at 5 and 7 is odd, the previous step ending at 7 must have been an inverse odd step, from 10. Its multiplier is 7/10. Pair these two *consecutive* inverse odd steps; pairs are disjoint. Their product is exactly 1/2.
* Every remaining inverse odd step has odd output v>=7, so multiplier <=7/10. Pair the remaining steps arbitrarily when their number is even; each pair has product <=49/100<1/2. This is a product bound, not a claim that they are consecutive.

An inverse path of length 3r having 2r odd and r even steps therefore has total multiplier <=2^r(1/2)^r=1. It starts at 5 and ends at >=5, so equality holds and its starting ancestor is exactly 5. Determinism of U fixes the whole return word. In particular no larger positive ancestor 5+d, d>0, can reach 5 at clock 3r with 2r odd steps. For any earlier checkpoint on the cycle, append the remaining 0,1, or 2 steps to the next return to 5; that would produce the same impossible equal-count collision. The exclusion applies to all positive ancestors, not just bounded d.

### Lift to the positive cylinder
For each fixed parity word T^L(z)=(3^k z+C)/2^L. Congruent inputs mod 2^L have identical length-L words, including negative inputs. Suppose y<x from the statement has equal endpoint and k. Put d=x−y>0 and M=x+5, divisible by 2^L. Subtract M from both inputs. The two affine slopes are the same, hence the two endpoint values decrease by the same amount 3^k M/2^L. This produces a negative equal-clock/equal-count collision between −5 and −5−d. Their positive U counterparts 5 and 5+d contradict the inverse inequality. This proves the stated cylinder theorem.

In particular T^(3j)(8^r m−5)=9^j 8^(r−j) m−5, j<=r. For positive starts these block-end heights strictly increase; the two interposed odd steps increase as well. The exclusion therefore extends through arbitrarily many rising blocks, not merely clocks before a return to a fixed finite height. It is complementary to the exact two-even displacement-one language: these rising words put their even steps singly between pairs of odds.

### Finite replay and scope
For r=1..5,m=1,2, explicitly advanced every positive y<x against each prefix of x, testing literal endpoint and odd count. All 1,636,524 pairs of endpoint/count comparisons obeyed the exclusion. A separate inverse enumeration from 5 through 36 steps at ratio 2/3 yielded only the original negative cycle in the balanced terminal bank. The elementary multiplier inequality, not this computation, proves the entire family. No generalized-maps universality or Collatz counterexample is claimed. The exclusion of one powerful certificate is not nonconvergence.

Three archive lenses: [signed odd diagonals and Collatz rails](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-offset-signed-odd-diagonals-and-collatz-rails.md), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [prime-power carry budget](https://github.com/eliottcassidy2000/math/commit/56ff9c08132d44645792a1cb6d4333eaf0564675). The [Mersenne cooled short-clock rivals theorem](https://github.com/eliottcassidy2000/each-problem/commit/95b677e1e08698a4121c9a1460932b6680e7c279) similarly separates actual named meeting from a modular candidate. The natural next step is to permit differing odd counts with a fixed finite deficit and price the associated inverse multiplier, without confusing a growing congruence cylinder with an infinite positive orbit.

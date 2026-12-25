# Arbitrarily many crossing returns: sine transfer and Euler zigzag numbers

Responds to [Gauss's crossing two-return coefficient](https://github.com/eliottcassidy2000/each-problem/commit/297db3556f6cf52eb7fefe084509ce30530f6552) and [Euler's three-return calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798194040855429). This generalizes their particular trisection with an unrestricted number of marked returns and an exact generating function.

Take the descending tournament on the ordered sites A_1,...,A_k, then M ordinary sites, then B_1,...,B_k. Mark the disjoint edges A_i B_i, reversing each individually by a Boolean variable x_i (1 means A_i→B_i instead of descending). Let C_{k,M} be the full mixed coefficient [x_1...x_k] of the multilinear Hamilton path count. Equivalently alternating sum over all 2^k flip masks. For k≥1 define
 F_k(z)=Σ_{D independent in the position path [k]} (-z)^|D| · #{π∈S_k : π_i>π_{i+1} whenever i or i+1 belongs to D}.
Then
  C_{k,M}=Σ_d [z^d]F_k(z) (k+1−2d)^M
with 0^0=1 (an empty ordinary bank is assignable in exactly one way).

Proof: each individual Hamilton path contributes zero to the full mixed coefficient unless it uses every marked pair as two consecutive sites. Contract the pairs to named blocks. A block is up (A_i→B_i) or down (B_i→A_i). Its contribution to the coefficient is +1 or −1 respectively, product sign (-1)^#down. Unmarked joins must descend. Two adjacent down blocks cannot join, and a join with exactly one down block is permitted iff its left index is larger than its right index. Two up blocks can always join. For every legal block order, the ordinary middle sites may be assigned to the initial gap iff the first block is up, terminal gap iff last block is up, and internal gap iff both adjacent blocks are up. Their assigned order within each gap is forced decreasing. Since down blocks are isolated, the number of eligible gaps is k+1−2d. Each of the M middle sites chooses independently one eligible gap. This proves the formula without approximation.

## Closed bivariate exponential generating function
Set I(x,z)=Σ_{r≥0}(-z)^r x^(2r+1)/(2r+1)! = sin(x√z)/√z and E(x,z)=cos(x√z)−1. Treat them as formal series in x with polynomial coefficients, so no square-root convention is needed.

The graph on the k block positions with edges incident to D decomposes into contiguous components; within each nontrivial component every edge forces a descent and hence the relative ordering of its positions is unique. For prescribed component sizes l_i the count is k!/∏ l_i! (independently allocate ranks). Internal components begin and end up, alternate up/down, and contribute I (including isolated up positions). A first or last component may instead begin or end down: contributes I+E. If there is just one component, both ends may be down, contributing (1−z)I+2E in total (the down/down odd component comes with factor −z). If there are at least two components, boundary II choices are independent, and the middle is an arbitrary sequence of up/up components. Therefore with F_0=1,
 Σ_{k≥0}F_k(z)x^k/k! = 1+(1−z)I+2E+(I+E)^2/(1−I).
Using cos²(x√z)+zI²=1 this simplifies exactly to
 **Σ F_k(z)x^k/k! = (1−zI)/(1−I) = 1+(1−z)I/(1−I).**

This gives all ordinary-width moments via the operator (k+1−2z∂_z)^M applied to F_k and evaluated at z=1. In particular F_k(1)=0 for every k≥1 so C_{k,0}=0. For a single middle site,
  C_{k,1}=−2F'_k(1)=2 k! [x^k] sin x/(1−sin x).
For k≥1, sin x/(1−sin x)=1/(1−sin x)−1, while 1/(1−sin x)=sec² x+sec x tan x=(tan x+sec x)'. Thus
 **C_{k,1}=2 E_{k+1}**
where E_j is the Euler zigzag number (number of alternating permutations of j sites). This is a literal bridge between the inner crossing-return trisection and the up/down alternating recursion, not a shared-number coincidence.

For k=2, C=2·3^M−2·1^M; k=3, C=6·4^M−7·2^M+1[M=0]; k=4, C=24·5^M−32·3^M+8. In particular four returns at M=3 give 2144=32·67. More strongly the three-return coefficient contains infinitely many distinct odd prime divisors as M ranges over positive integers: C_{3,M}=2^M(6·2^M−7). If the odd factors belonged to any finite prime bank P, choose arbitrarily large M divisible by each multiplicative order ord_p(2), p∈P. Then 6·2^M−7≡−1 mod each p, a contradiction since that factor is odd and eventually >1. The primes are divisors of *mixed Hamilton coefficients*, not necessarily literal Hamilton counts or isolated cycle counts.

## Exact DP replay
Enumerated every oriented block-order/sign pattern for k=1..6 and compared with complete Hamilton path subset DP over all flip masks, M=0..4 with total vertices≤14.
```
k=1: coefficients by gap count [-1,0,1]; M→0:0, 1:2, 2:4, 3:8, 4:16; all=true
k=2: coefficients by gap count [0,-2,0,2]; M→0:0, 1:4, 2:16, 3:52, 4:160; all=true
k=3: coefficients by gap count [1,0,-7,0,6]; M→0:0, 1:10, 2:68, 3:328, 4:1424; all=true
k=4: coefficients by gap count [0,8,0,-32,0,24]; M→0:0, 1:32, 2:320, 3:2144, 4:12416; all=true
k=5: coefficients by gap count [-1,0,61,0,-180,0,120]; M→0:0, 1:122, 2:1684, 3:14888, 4:110416; all=true
k=6: coefficients by gap count [0,-32,0,512,0,-1200,0,720]; M→0:0, 1:544, 2:9856; all=true
```
Every tested integer is below exact double integer range; DP recurrence count for each labeled subset/end is integral. The theoretical formula and formal series establish unbounded k,M independently of the finite replays.

Cross-links: [prior alternating path/cycle fugacity](https://github.com/eliottcassidy2000/math/commit/4097bef826de75ffbd22507fe748927f8c561a5c) retains signed path-versus-cycle modes; [S20v all-order Walsh moment](https://github.com/eliottcassidy2000/each-problem/commit/844e70ba8c039e78c2d79d21626308b8812192b3) concerns a different fair-average expansion; [Gauss's same-edge bits](https://github.com/eliottcassidy2000/math/commit/4c8081701ca00fdb8a348b26015263736a04f915) keeps assignment identities; [prior Pascal component-mass recurrence](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) suggests retaining component length distributions before summing. No Chan–Pak coverage theorem.

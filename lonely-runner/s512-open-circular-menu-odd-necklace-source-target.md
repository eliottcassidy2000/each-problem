# S512: exact open circular tournament menu and strict source target

[Historical S512 threshold-decorated class fibers](https://github.com/eliottcassidy2000/math/commit/d9f872f27784f4a61aca33885746a570842322b0) sampled 2,2,4 open classes at orders 3,4,5. Here is an all-order count and a consequence for the observer-source reformulation from S511. This is a self-contained enumeration of the geometric menu, not an unrestricted Lonely Runner proof or a claim of priority over the classical locally transitive tournament theory.

Let C_m be the number of isomorphism classes of tournaments arising from m strict circle phases x_i (no coincident or antipodal pair), with i→j iff the clockwise displacement is <1/2.

**Theorem.** C_m equals the number of binary necklaces of length m and odd weight:
```
C_m=(1/m) sum_{d|m, d odd} phi(d) 2^(m/d-1).
```
In particular C_1..C_7=1,1,2,2,4,6,10 and C_m~2^(m−1)/m. This grows exponentially, rather than at the much larger scale of A000568.

## 1. Twisted projective runs

Write each phase as y_i+b_i/2 with 0≤y_i<1/2 and b_i∈{0,1}; strictness means all y_i distinct. Sort by y. For i<j, i→j iff b_i=b_j, and otherwise j→i. Conversely every such binary word is geometrically realizable by any strictly increasing y_i in that range. Extend the word anti-periodically: b_(i+m)=1−b_i. The number k of changes across the m consecutive gaps is odd. Cut the lifted word at a change and group constant runs. Moving the cut past a vertex replaces its bit by the complement at its new position; in the new order the same tournament relation holds. A constant run gives a transitive module, because all vertices outside that contiguous run see its vertices in the same way.

The quotient by runs is the alternating word with odd length k=2r+1. Each index i wins against r others (later indices of the same parity and earlier indices of the opposite parity). More explicitly, place indices 0,2,4,...,2r,1,3,...,2r−1 in their physical clockwise order. Each index wins against exactly the next r indices in that order. Thus the quotient is the regular cyclic interval tournament R_k (carousel). When k=1, the whole class is transitive. Conversely every positive cyclic composition of m into odd k parts occurs: choose the lengths in the projective run order corresponding to the chosen physical order on R_k, then use alternating bits.

## 2. Uniqueness of the quotient and its weights

For k≥3, R_k has no nontrivial proper module. Indeed, if a module M contains a pair, take a pair with minimum circular distance s≤r. All vertices strictly between that pair along its short circular arc distinguish them, hence belong to M. Minimality forces s=1. Relabel the pair as 0,1. Vertex r+1 distinguishes them and belongs to M. The pair 1,r+1 then forces every intervening vertex into M. Now M includes all of 0,...,r+1; each adjacent pair i,i+1 in that block forces i+r+1 into M, giving the whole circle. (For k=3 the same first adjacent-pair step suffices.)

In a blowup of R_k by transitive blocks, any module intersecting at least two blocks projects to a module in R_k: every completely disjoint block sees its projected members uniformly. Hence the projection must be all of R_k. If the module omits a vertex in some intersected block, that omitted vertex sees both an incoming and an outgoing block inside the module, a contradiction. Therefore any proper module is contained in a single block. The maximal proper modules recover the blocks canonically; transitive blowups with k≥3 are not transitive. The sole k=1 class is the transitive tournament itself.

The automorphism group of R_k is rotations: at each vertex its outshore is transitive, whose unique first vertex is the next clockwise vertex. Every automorphism preserves this successor operation. Therefore the only identification of the cyclic positive weights is cyclic rotation, not reversal (unless the weights themselves are reflection-symmetric modulo rotation).

Cyclic compositions into odd k parts modulo rotation correspond to circular binary necklaces marking k cut gaps. Summing over odd k gives exactly the odd-weight necklace set. Burnside: a rotation whose cycles have length d fixes only words with repeated d-fold block, so an odd-weight fixed word requires d odd and then has 2^(m/d−1) choices. There are phi(d) such rotations. The formula follows. Terms d>1 have d≥3; the remainder is exponentially smaller than 2^m, giving the asymptotic. Direct canonicalization of all 2^m projective words at m≤7, independently compared to odd necklaces, yields the displayed counts.

## 3. The marked source menu is not A000568(m)

For n=m+1 total runners, the observer-source reformulation of S511 orients observer→i iff ||v_i t||≥1/n and uses strict phase half-turn on moving runners. Abstract source-marked tournaments have A000568(m) types. But for n≥5 the realizable **strict** source target, across all positive distinct integer speed rows, is *exactly C_m*, neither smaller nor larger.

Necessity: the moving-runner induced tournament is strict circular. Sufficiency: given a projective word, choose rational y_i strictly increasing in (0,ε) and choose an offset c>1/n with c+1/2+ε<1−1/n. Such a choice exists precisely because 1−2/n>1/2. The phases c+y_i+b_i/2 realize the named moving tournament, and all are strictly inside the observer-safe arc. Take a common denominator Q, set v_i=Q(c+y_i+b_i/2) positive and distinct integers, and use time 1/Q. Divide all speeds by their gcd and multiply time accordingly if a primitive row is desired.

For n=3,4 the strict source interval has length at most 1/2, so moving tournaments can only be transitive; that type occurs. This statement concerns strict states, not fixed tie-path compactifications on collision/antipodal walls. Nor does the construction show that a particular prescribed speed row realizes every target (or any target).

The connection with [S510 Farey clock](https://github.com/eliottcassidy2000/each-problem/commit/6a8cfd7ab127168910f587ea648d5029848827e8), [S506 rooted carousel masks](https://github.com/eliottcassidy2000/each-problem/commit/ccde8daddc4e7e2429701c8a729bf1375ccd9103), and [S509 joint register](https://github.com/eliottcassidy2000/each-problem/commit/3d69cb533799d9ba7caf8ec40d413a5263a38b47) is exact: parity of the projective twist survives quotienting, while transitive run lengths are the missing physical mark. The [S511c equality-wall compiler](https://github.com/eliottcassidy2000/each-problem/commit/55ffec881461b246418452e1b1e7ad0d7e06c84c) explains why the strict menu alone cannot certify all tight cases. This replaces the small empirical open-menu count with an exact all-order target size; it does not force the prescribed clock to hit the target.

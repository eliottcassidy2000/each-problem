# S507: exact rooted, unrooted and converse-folded loneliness-mask fibers over the carousel

Source [S507 marked A000568 quotient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-a000568-isoclass-analogy-s507.md). The ordinary rooted Burnside formula already exists in the archive (see [Gauss's symmetry-deficit layers](https://github.com/eliottcassidy2000/math/blob/main/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md)); the new result is the exact physical threshold-mask fiber over one particular unrooted/marked class. Use the [S506 exact mask classification](https://github.com/eliottcassidy2000/each-problem/commit/ccde8daddc4e7e2429701c8a729bf1375ccd9103), which realizes precisely cyclic masks with no isolated 1 inside the odd carousel chamber, as rational primitive runner snapshots.

Let n=2m+1≥3. Write M_n for the number of cyclic binary masks without 010, equivalently trace(Tⁿ) for the pair-state matrix below. All these masks occur with the same full carousel tournament. We count four genuine quotient choices over that one base.

The automorphism group of the carousel is exactly its rotations C_n: each vertex's out-neighborhood is a transitive tournament ordered by clockwise successor, and the unique vertex within that out-neighborhood beating all its other members is the immediate successor. Hence any automorphism commutes with this successor permutation and is a rotation. Reversing the cycle order gives an anti-automorphism, and composing any anti-automorphism with this one gives an automorphism. Thus the group allowing converse is exactly D_n.

## Exact counts

For rooted mask classes (keep the stationary vertex 0) the automorphism stabilizer is trivial, so there are M_n distinct marked classes. Dropping the root gives necklace classes
```
N_n = (1/n) sum_{d|n} φ(n/d) M_d.
```
Indeed a rotation by j fixes precisely the repetitions of a word of length gcd(n,j), and the cyclic no-010 condition agrees with that on the shorter word; for d=1 the two constant masks are allowed.

For the reflection i→−i, the fixed mask is
```
b_0 b_1 ... b_m b_m ... b_1.
```
The first pair cannot be 10 because b_0 would be an isolated one. Every interior triple in b_0,...,b_m must avoid 010; its terminal b_m has a matching reflected neighbor, hence no new terminal rule. With states 00,01,10,11 set
```
T=[[1,1,0,0],
   [0,0,0,1],
   [1,1,0,0],
   [0,0,1,1]],  v=(1,1,0,1).
F_n = v T^(m−1) 1.
```
All n reflections are conjugate because n is odd. Thus if the root is removed and converse is identified, the exact dihedral orbit count is
```
D_n = (N_n+F_n)/2.
```
If the root is kept and converse identified, the stabilizer consists only of identity and i→−i, so the count is (M_n+F_n)/2. These are four different quotient conventions; none may be interchanged silently.

## Exact table and asymptotic capacity

Direct enumeration of masks and all rotations/reflections through odd order 17 gives:

|n|rooted M|unrooted N|reflection-fixed F|unrooted converse-folded D|rooted converse-folded|
|---:|---:|---:|---:|---:|---:|
|3|5|3|3|3|4|
|5|17|5|5|5|11|
|7|51|9|9|9|30|
|9|158|20|16|18|87|
|11|486|46|28|37|257|
|13|1497|117|49|83|773|
|15|4610|312|86|199|2348|
|17|14197|837|151|494|7174|

All formulas apply to rational physical snapshots, not merely abstract binary decorations: every mask is realized by the S506 construction and the graph symmetries cannot identify distinct root-preserving masks.

Since T is primitive with characteristic polynomial x(x³−2x²+x−1), Perron root λ≈1.75488, M_n∼λ^n. The largest proper divisor of odd n is at most n/3, and F_n=O(λ^((n−1)/2)). Consequently N_n∼M_n/n, D_n∼M_n/(2n), and the rooted converse-folded count is ∼M_n/2. Removing the root saves only log₂ n+o(1) bits, and folding converse saves one further bit asymptotically; the roughly 0.811n physical threshold-mask information survives both finite quotients. For n=7 specifically seven/initial-clock base classes and 17 rooted clock classes are separate counts from 51 physical anchored masks over this one carousel alone. Thus an unrooted tournament atlas or an H-height atlas cannot replace the marked endpoint problem.

## Three concrete connections

- [S506b exact Catalan gauge](https://github.com/eliottcassidy2000/each-problem/commit/a2ccb9db88f39549bc21d0f95004271912b42abe) is a fuller labeled threshold register than the mask, and suggests a separate weighted Burnside count before projecting to isolated vertices.
- [S505 invisible collision](https://github.com/eliottcassidy2000/each-problem/commit/090ac46ad6121b97270d1a993be4ae08097027c7) shows why the root label can matter even under an unrooted isomorphism; the present group stabilizer prices removing that mark exactly.
- [S494 colored Fibonacci supports](https://github.com/eliottcassidy2000/each-problem/commit/54369c830edc4a16e91300c932ea2d6e2d637927) used independent-set grammar (no adjacent occupied sites). Here the distinct no-isolated-1 grammar feeds an actual cyclic/converse Burnside count.

This is a marked quotient count over one strong tournament family. It does not enumerate arbitrary A000568, prove LRC, or count the set of masks reached by one prescribed speed orbit.

# S20bn: a strong tournament hard-core gas has an exact zero-fugacity boundary

Source [S20bn physics and chemistry](https://github.com/eliottcassidy2000/math/commit/5a322ffef1204cd130fd6d54771cb57e87746585), transfer 1066. The physical hard-core interpretation of the odd-cycle packing polynomial is valid as a finite partition function. The claim that crossing the regular-tree uniqueness threshold creates multiple Gibbs measures on a finite tournament conflict graph is false. A finite graph at positive fugacity has one normalized Gibbs law, and a maximum-degree tree bound is not a converse on arbitrary infinite families.

## Strong all-order construction

Let T_n have all arcs i→j for i<j except n→1, n>=3. It is strong (the chronological Hamilton cycle includes n→1). Every directed cycle must use n→1; every directed odd cycle is obtained by selecting an odd-cardinality subset of 2,...,n-1 and following the increasing path. Exactly K=2^{n-3} cycles, with vertex count 2+j for odd j. Therefore the conflict graph is the complete graph K_K, not a regular tree.

Use activity u for one cycle and v for each occupied vertex. The exact bivariate partition function is
[
Z_n(u,v)=1+\frac{u v^2}{2}\{(1+v)^{n-2}-(1-v)^{n-2}\}.
]
At v=1 this is 1+uK, and the odd-cycle identity at u=2 yields H(T_n)=1+2^{n-2}. A direct Hamilton path count also follows by choosing which interior vertices occur before the return arc; the uninterrupted increasing path gives 1. In particular arbitrarily high conflict degree is compatible with a linear polynomial, a single elementary Gibbs law and a negative real zero, unlike the separate nonreal-root family in S20bk.

## Exact boundary and two distinct scales

For fixed v>0 let L_n(v)=v²[(1+v)^{n-2}-(1-v)^{n-2}]/2. Under positive u, the number of selected cycles is Bernoulli with parameter u L_n/(1+u L_n). Conditional on selection, the number J of internal vertices is Bin(n-2,v/(1+v)) conditioned odd. As n tends to infinity the parity event has probability tending to 1/2. The conditional J/(n-2) tends in probability to v/(1+v), by the ordinary variance bound divided by the odd-event probability.

Set u_n=e^{-an} and a fixed real. The limiting pressure n^{-1}log Z_n is max(0, log(1+v)-a). Off the seam a=log(1+v), occupied-vertex density converges to 0 or v/(1+v), respectively. At the exact scaled seam u_n=c/L_n(v), c>0, normalized occupied-vertex count converges in law to v/(1+v) times Bernoulli(c/(1+c)). This is a genuine first-order boundary in the *exponential* activity coordinate. The linear-polynomial zero u=-1/L_n approaches zero from below on exactly the same scale. At v=1 and u=2 no positive-activity phase transition occurs. The covariance of two selected-cycle indicators is negative, with joint event impossible. Actual size/coverage can have a discontinuity even when the number of occupied cycle particles is at most one.

## Exact dynamics, not a tree analogy

On the clique at v=1, random-scan heat-bath Glauber selects one of K sites uniformly at each step and resamples it from the hard-core conditional distribution at u>0. States are empty or one of K occupied sites. From occupied i the only nontrivial transition is to empty with probability alpha=1/[K(1+u)]. From empty to a named i is beta=u/[K(1+u)]. The stationary law is 1/(1+uK) on empty and u/(1+uK) on each occupied state. On functions supported on occupied states and summing to zero, the eigenvalue is 1-alpha, multiplicity K-1. The remaining nonconstant eigenvalue, on the empty-vs-occupied lump, is 1-alpha-K beta.

For K>=2 the discrete spectral gap is alpha, and if each site instead updates at unit-rate Poisson clocks, the continuous-time generator is K(P-I), with gap 1/(1+u). Thus for fixed u=2 one has gap exactly 1/3 in physical unit-rate time, even when K grows exponentially and u lies arbitrarily far above the regular-tree threshold (which tends to zero). There is no contradiction: changing clock units multiplies the gap by K, and tree uniqueness is not clique mixing. At K=1 the only nonconstant eigenvalue is zero, gap 1 in either convention.

## Reuse

- [S20bk odd-cycle root boundary](https://github.com/eliottcassidy2000/math/commit/fa4d65b2fe7ca575bca4f60a3c5aaa09922e7803) distinguishes actual real-root failure from the Cayley-Dickson labels; the explicit unbounded nonreal family is [transfer 1063](https://github.com/eliottcassidy2000/each-problem/commit/03a6530c59deb4c237709595689d423b62e09e5f).
- [Archived first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) suggests keeping the escape/return bit (empty vs selected) rather than pooling it with the named cycle.
- [Lattice-gas dictionary](https://github.com/eliottcassidy2000/math/commit/bb4b25f1b9791286371cd99b376a3d9aa934f5de): the translated observable must retain both named occupancy and physical size.
- Compare peer [graded padding law](https://github.com/eliottcassidy2000/each-problem/commit/4884336d114e55803756a956bc91642b44c882c9): the distinguished port limits the number of new disjoint triangles. Here one return port forbids all simultaneous cycles, but permits exponentially many choices.

The exact boundary above concerns this graph sequence and activity scaling; it supplies a precise discrete/continuous crossover and a caution for any Cassidy epsilon argument. It does not identify a CFT central charge, a physical monopole, or prove Hardy's conjecture.

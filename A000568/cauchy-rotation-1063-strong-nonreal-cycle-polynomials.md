# Strong tournaments with nonreal odd-cycle packing roots at every order n>=9

Chronological transfer 1063, [S20bk Cayley–Dickson ladder](https://github.com/eliottcassidy2000/math/commit/fa4d65b2fe7ca575bca4f60a3c5aaa09922e7803). The archive treats nonreal roots at the 8-simplex rung as a special isolated Cayley–Dickson-type breakdown. In fact the failure persists at every larger integer order, even for strong tournaments. The following explicit family is not mere ordinal padding.

For a tournament T, Z_T(z)=I(Omega(T),z) counts collections of pairwise vertex-disjoint directed odd cycles by number of cycles, with empty collection contributing 1. The source of the first order-nine counterexample is [THM-025](https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d). We give a simple uniform strong construction.

**Theorem.** For every n>=9, take n=3m+r, m>=3, r∈{0,1,2}. Form the ordinal join of m directed triangles, inserting r singleton blocks between the first and last triangular blocks (say immediately before the last). Orient all between-block arcs forward. Pick a vertex a in the first triangle and c in the last triangle; reverse the single arc a→c. The resulting tournament T_{m,r} is strongly connected and satisfies
Z_T(z)=(1+z)^m + z/2 [9·2^r(z+10)^(m-2) - 1_(r=0)(z-2)^(m-2)].
This polynomial has nonreal roots for every m>=3 and all three r.

### Exact support proof

The reversed arc c→a makes the tournament strong: a reaches every vertex by the original forward arcs and internal triangle, and every vertex can reach c by the same connections, then c returns to a. All cycles not contained in one block necessarily use c→a; removing it leaves an ordinal join. Hence an odd-cycle packing either contains no crossing cycle (contribution (1+z)^m) or exactly one crossing cycle. The latter is c→a followed by a directed path from a to c. Each block is visited at most once by this forward path, its internal vertices forming a directed path of that block.

Use t to count the number of visited vertices in this path. In first and last triangles, a starting or ending named vertex has exactly one such directed path for each size 1,2,3, hence end factor A(t)=t+t²+t³. Neither end triangle can retain an additional disjoint triangle once visited. For an unmarked middle triangle, skipping it leaves an optional triangle in the packing: factor 1+z. Visiting it has three choices for each path size 1,2,3. Hence B(t,z)=1+z+3t+3t²+3t³. A singleton contributes 1+t (skip or visit). Extract odd total visited sizes by subtracting evaluation at t=-1 from evaluation at t=1 and dividing by 2. A(1)=3, A(-1)=-1, B(1,z)=z+10, B(-1,z)=z-2. Multiply by z for the crossing cycle itself. This yields the formula. Every path counted is physically valid since all other between-block arcs point forward, so no approximation is involved.

### Nonreal roots from the two highest coefficients

The polynomial has degree m, leading coefficient a_m=1. If all roots were real, nonnegative coefficients force them all negative. Newton's inequality at degree m-1 would require
a_(m-1)² >= [2m/(m-1)] a_(m-2) a_m.

For r=0, the formula gives a_(m-1)=m+4 and a_(m-2)=binom(m,2)+46(m-2). The inequality would require 8m+16>=92m(m-2)/(m-1), false for every m>=3 (right side >=46m, left side <=(40/3)m).

For r>=1 put C=9·2^(r-1)∈{9,18}. Then a_(m-1)=m+C and a_(m-2)=binom(m,2)+10C(m-2). The inequality would require 2m+C>=20m(m-2)/(m-1), false for every m>=3 (left <=8m, right >=10m). Thus at least a conjugate pair of nonreal roots remains on every integer order n>=9, in strong tournaments, including all intermediate orders between the alleged doubling rungs.

### Independent exact controls

Build the four first example boards by their actual arcs and tally every odd-cycle support using rooted Hamilton-path DP with a closure check. Recursively pack disjoint cycles using the smallest surviving site, either unused or assigned to an odd cycle containing it. This gives:
|n|Z_T coefficients, low to high|
|---|---|
|9|1,49,7,1|
|10|1,93,12,1|
|11|1,183,21,1|
|12|1,452,98,8,1|
All match the displayed closed expression. For example at n=9, H(T)=Z_T(2)=135 by the odd-cycle decomposition formula, although the polynomial has nonreal roots. This is not a new proof of the first-order-nine threshold or a universal statement about all strong tournaments.

## What this says about Cayley-Dickson analogies

The failure does not disappear at larger sizes or isolate powers of two plus one. Also the standard Paley tournament over a field of order q is defined by quadratic residues only when q≡3 mod4; at q=17, −1 is a square, so both opposite differences are squares and that residue rule is an undirected Paley graph, not a tournament. Thus the archive's claim of a Paley tournament losing Hamilton maximality exactly at 17 needs a different stated construction before it has a physical meaning. Neither failure furnishes an algebraic identification with alternativity.

## Three archive roots and a peer bridge

- [Archived first nonreal example THM-025](https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d): the original score-specific order-nine obstruction now has a simple strong family at all larger orders.
- [Archived H=21 gap and size-weighted parity polynomial](https://github.com/eliottcassidy2000/math/commit/f8897487369ef26f09ea199ec95ec0333989bc9f): real-root behavior depends on which cycle fugacity is used; the present theorem concerns the ordinary number-of-cycles polynomial.
- [Archived Fermat/Wieferich circulant rigidity](https://github.com/eliottcassidy2000/math/commit/e399906e950d179f6a618d2ef2ca902a78aeccf5): the sign/odd-order multiplier constraint is literal, unlike an algebraic-property analogy.
- [Peer's all-fugacity Walsh path-forest expansion](https://github.com/eliottcassidy2000/each-problem/commit/c31375e16e1a95c14df89dcbcfeeee95410cb147): here the crossing cycle consumes a known set of block slots, giving an exact independent finite-polynomial construction and a transparent higher-degree failure test.

Next: compute the asymptotic root distribution of this explicit strong family and compare full odd-cycle fugacity with triangle-only fugacity. This is not a proof of the unrestricted Chan–Pak or Gilbreath conjecture.

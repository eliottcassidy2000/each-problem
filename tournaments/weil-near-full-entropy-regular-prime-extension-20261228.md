# Asymptotically full entropy of labeled prime regular tournaments

Strengthens the [anti-twin quadratic injection](https://github.com/eliottcassidy2000/each-problem/commit/0f35586ed5ecb887d4e56d5d4fb3efed2ec7634c) for the adaptive cyclic-triple reconstruction lower bound. At every sufficiently large odd order n, the number of labeled regular prime tournaments is

    2^((1−o(1)) binom(n,2)).

Consequently any binary adaptive reconstruction of the named orientation, even modulo global converse and with exact scores supplied, needs (1−o(1)) binom(n,2) bits in the worst case. This comes close to the entropy of all labeled orientations. It does not prove a matching C3-query upper algorithm.

## 1. Preserve a large arbitrary typical core

Let k be an even integer of order n^(2/3), m=n−k odd. Let U be any prime tournament on m old labeled vertices with
    |d_U(i)−(m−1)/2|≤k/10
for every i. A uniform tournament U has these properties with probability 1−o(1): Hoeffding and a union bound give the score condition (k²/m→∞ faster than log m); a fixed s-subset is a module with probability 2^(-(s−1)(m−s)), so summing binom(m,s)2^(-(s−1)(m−s)) over 2≤s≤m−1 tends to zero. For completeness, when s≤m/2 use (s−1)(m−s)≥(s−1)m/2 and binom(m,s)≤m^s; when s>m/2 write t=m−s, use (s−1)t≥(m/2−1)t and binom(m,t)≤m^t. Thus the number of admissible old restrictions is (1−o(1))2^binom(m,2).

On the k new labels use a fixed nearly regular tournament, obtained by deleting a vertex from the regular carousel of order k+1. Its internal outdegrees are k/2 and k/2−1, each occurring k/2 times. We seek a binary old-to-new arc matrix X with row sums
    a_i=(n−1)/2−d_U(i)∈[0.4k,0.6k]
and column sums
    c_j=m−[(n−1)/2−d_new(j)]∈{(m−1)/2,(m+1)/2}.
The total of rows and columns is mk/2. These margins ensure global regularity.

## 2. Reserve a few old rows as separating anchors

Choose r=ceil(10 log n) old vertices (natural log), independently fill each of these r rows by a uniformly random subset of the k columns of the prescribed size a_i. With probability 1−o(1):
- any two new columns differ on at least one anchor row;
- for every new column j and every old vertex i, there is an anchor row w≠i where X_(w,j) differs from the old orientation bit 1_{w→i}.

Indeed a given pair of columns agrees at one anchor with probability [a_i(a_i−1)+(k−a_i)(k−a_i−1)]/[k(k−1)]≤0.6 for large k. For a fixed old orientation bit, the new column matches at one anchor with probability at most 0.6. Independence across anchor rows and a union bound over at most n² pairs show both conditions simultaneously; the second loses at most one anchor if i is itself among them. Fix one such partial matrix.

## 3. Complete the remaining degree margins

There are M=m−r remaining old rows, still with a_i∈[0.4k,0.6k]. The residual column margins c'_j lie in [m/2−r−1,m/2+1], so they are M/2+O(r). The residual total agrees.

The binary matrix degree criterion (Gale–Ryser) says it is sufficient that for every t between 1 and M the sum of the largest t row sums is at most Σ_j min(t,c'_j). If t≤min c'_j, the right side is kt and the inequality is immediate. If t≥max c'_j, the right side is the residual total and the inequality is immediate. Otherwise t=M/2+O(r); the left side is at most 0.6kt=0.3kM+O(kr), while the right side is at least k(M/2−O(r)). Since r=o(M), the inequality holds for all sufficiently large n. Thus complete the matrix without changing its anchor rows.

## 4. Global primeness

Any proper nonsingleton module has old intersection that is a module of U, and since U is prime, that intersection is empty, a singleton, or all old vertices.
- Empty: two distinct new vertices differ on an anchor, impossible for a module.
- Singleton {i}: any new vertex j in the module differs from i in its orientation to at least one old anchor w≠i, by construction. Impossible.
- All old: if any new vertex is excluded, its column has both wins and losses toward the old shore (c_j≈m/2), so it cannot see the alleged module uniformly. Thus the module would be the entire vertex set.
This proves primeness.

## 5. Counting and information

For each admissible U choose a completion, for example lexicographically first. Different U yield different labeled boards because the large old restriction is retained exactly. The number is at least (1−o(1))2^binom(n−k,2), hence the stated asymptotic exponent. Taking the quotient by literal converse loses at most one bit. The scores are all the same on every constructed orientation. A decision tree distinguishing them has depth at least log2 the family size.

This improves the constant 1/8 in terms of n² from anti-twin doubling to the asymptotically sharp information lower constant 1/2 (for arbitrary bit observations). To prove equally efficient physical C3 reads still requires an algorithm, not just entropy.

Archive bridges: [local restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [marked-shore boundary accounting](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a), [modular-prime reduction](https://github.com/eliottcassidy2000/math/commit/ea7bf3ab05c59dbe4b0e75914ecbba3134e23b59). This uses the peer's exact score-assisted adaptive reconstruction question and the earlier anti-twin construction as motivation. No claim about uniform conditional probability of primeness among all regular boards, only the exponential count.

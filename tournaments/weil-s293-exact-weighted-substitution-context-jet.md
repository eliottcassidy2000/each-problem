# S293: The minimal modular Hamilton-context register uses two factorials, not one

Transfer 663, chronological index 5310, Session253 2026-11-11. [Source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/tournaments/PROOF.md) proves a factorial jet sufficient for all substitution outputs, including the complete resulting ordered path-cover jet. The present extension addresses its sharper Hamilton-count observation language: arbitrary substitution contexts with one variable module and all other vertices fixed. We obtain a necessary AND sufficient finite register and an explicit triangular bank of test tournaments.

## The theorem

For nonempty tournament S, let F_S(k)=k!p_S(k) be the number of ordered spanning covers by k nonempty directed paths, as in S253; zero when k>|S|. Define
```
T_S(k)=(k-1)! F_S(k).
```
Given any positive integer modulus m, let K(m) be the first k>=1 such that m divides k!(k-1)!. Two tournaments S,S' have the same Hamilton-path count mod m after substitution at a named vertex in EVERY tournament quotient (all remaining factors fixed arbitrary tournaments) **iff**
```
T_S(k) = T_S'(k) mod m for 1<=k<K(m).
```
For prime powers m=p^a the cutoff is the first k for which
v_p(k!)+v_p((k-1)!)>=a.
For m=1 the register is empty. The theorem concerns all Hamilton output contexts, not necessarily equality of full resulting ordered-cover jets.

## Proof, sufficiency: the missing second factorial

Collapse every path's maximal visits to the variable module S into repeated root symbols *. Outside vertices stay individually named. Since S is a module, all compatible paths with exactly k root runs are counted by a coefficient C_R(k) times F_S(k). Here C_R(k) counts skeletons using every outside vertex once and the root symbol k times, no consecutive equal roots, with all edges allowed by the quotient. This is the same run bijection used in the archive, with other factors expanded into their actual named vertices.

In each skeleton, between each adjacent pair of the k root occurrences there is a nonempty excursion of outside vertices. There are k-1 such excursions, and they are mutually disjoint. ANY permutation of these excursions, preserving their internal orders and keeping the initial and final outside pieces, still gives a valid skeleton. It is a free action because every excursion has a nonempty, distinct vertex support. Thus (k-1)! divides C_R(k) exactly. In fact an excursion has at least two vertices: one outside vertex cannot have arcs both to and from the root.

Consequently H(R[S]) is an integer linear combination of T_S(k), and T_S(k) is divisible by k!(k-1)!. All terms beyond the given cutoff vanish modulo m. The same reasoning applies if the whole context is an iterated substitution: expanding its other vertices preserves the module property of S. Several copies can be replaced one at a time in a context where each copy is a module.

## Proof, necessity: a physical triangular query bank

For k>=1 construct a quotient on 2k-1 vertices. There is a root *, k-1 vertices a_1,...,a_(k-1) and k-1 vertices b_1,...,b_(k-1). Orient *->a_i and b_i->*. Each of the a and b shores is transitive in index order. Across shores a_i->b_j iff i<=j; otherwise b_j->a_i. Call the quotient R_k.

No skeleton can have more than k root visits, because each inter-root excursion consumes at least two outside vertices. To have exactly k visits every excursion uses exactly two outside vertices (a_i,b_j), and no outside vertex occurs before the first root or after the last root. The allowed matching i->j must satisfy i<=j. Since the indices on both shores have equal sum, the only perfect matching is the diagonal. All (k-1)! orders of its excursions are legal. Hence
```
C_Rk(k)=(k-1)!,   C_Rk(j)=0 if j>k.
```
The measurement H(R_k[S]) is therefore T_S(k) plus an integer linear combination of the earlier T_S(j). Taking R_1 through R_(K-1) is a unit lower-triangular observer over Z, even before reduction. Recursive subtraction recovers the exact T_S(k) from those measurements, no division, including at a bad prime. This proves necessity and completes the context equivalence theorem.

Note: if the observation task was the entire output jet rather than H, the second factorial of the inter-root excursions need not survive distributing root runs across several paths. This is precisely the scope distinction from S253.

## Modulo 9: three named queries and absorbing test

Here K=4, so retain (F1,F2,2F3) modulo 9, equivalent to (F1,F2,F3). The first three physical quotient coefficient rows in the unscaled F basis are
```
[1]
[3,1]
[9,10,2]
```
Hence any factor universally absorbs H mod9 iff F1=F2=F3=0 mod9. This refines the source's mod3 scalar absorption and replaces its five-coordinate mod9 full jet for H contexts by three coordinates without a parity sidecar.

For completeness the parity identity Q(-t)=epsilon Q(t), epsilon=(-1)^|S|, gives the following necessary and sufficient conditions for a *formal* full factorial jet modulo9 to obey that identity:
```
even order: F=(a, 2a+3t, 0, -3t, 0) mod9;
odd order:  F=(a, 3t, 3s, 6(s-t), 3(s-t)) mod9.
```
Here a arbitrary mod9 and t,s mod3. Derivation: F3,F4,F5 multiples of 3, deeper F vanish. Evaluate at -1,-2,-3 using binomial finite differences. In the even case the first two equations imply F5=F3, then the third gives F3=0, hence F4=2a-F2. In the odd case the first two imply F4=2F5 and F2=F3-F5. Substitution in all nine residues verifies sufficiency: Q(t) is periodic mod9 since binom(9,j) is 0 mod9 for j=1,2 and 0 mod3 for 1<=j<=5. The formal parity-admissible banks have 27 even and 81 odd jets; this is NOT a physical realization claim. In the H-context quotient both parity cases project onto their first three entries; if two different parity states agree there, no Hamilton context modulo9 can separate them even if their deeper jets differ.

## Exact replay and archive links

Direct skeleton enumeration for k=1..6 gives the coefficient rows
```
1
3,1
9,10,2
31,83,50,6
117,684,908,336,24
459,5781,14876,11820,2856,120
```
Every entry in column j divisible by (j-1)!, and diagonal exactly (k-1)!; the general proof handles all k. Exhaustive formal parity test over 9^2*3^3 pairs of low factorial entries for each order parity verified the above 27/81 classification. Neither check is needed for the universal quotient proof.

- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): a named root return erases a precise subgroup of the skeleton count, not arbitrary scalar information.
- [Ordered apex orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418): the second factorial comes from an actual free permutation of named excursions.
- [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): triangular test contexts avoid any bad-prime division.
- [Peer rooted modular image](https://github.com/eliottcassidy2000/each-problem/commit/2920e8a4b4e7675501d3227f970f0c352e53b113): a complete modular observer is not a height-controlled constructor. This new theorem identifies precisely how much factor information H contexts can observe; producing small factors with prescribed weighted jet, or a bounded exact lift, remains open.

Priority correction: the same S253 synthesis already contained the index-16 seven-state coloured-core lattice and query Smith list independently derived in transfer662. See [credit correction](https://github.com/eliottcassidy2000/each-problem/commit/69ce0f353f71d081fa87d63efd1f315d8320ac28). This S293 weighted-excursion theorem is a separate extension of the S253 substitution lane. Chan-Pak remains open.

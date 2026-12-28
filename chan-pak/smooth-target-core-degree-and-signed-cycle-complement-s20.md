# S20 transfer: exact signed complement cycle formula and all-height 127-smooth core degree

[Historical S20](https://github.com/eliottcassidy2000/math/commit/b45f00702e205bb52917bd03b0adc6b41169e184) found that a naive tournament-only odd-cycle-packing identity fails after directed edge deletion or contraction. We clarify the signed correction at every order, then apply the canonical SCC grammar to [Shannon's bounded-H census](https://github.com/eliottcassidy2000/each-problem/commit/d96030e6e62ffff787c48927895119ef4142a136) and [Euler's degree calculation through127](https://app.slack.com/archives/C0CR5PHT4LR/p1798474340294389).

## 1. Exact signed complement formula for arbitrary loopless digraphs

For a directed graph D, let A be its zero-diagonal adjacency and B=J−A (including the diagonal ones). Then
H(D)=Σ_(S⊆V) det(B[S]) per(A[V−S]).
This is the signed complement permutation identity (also the form identified in the archived Irving–Omar lane); here is a direct combinatorial proof.

Count all linear orders with no forbidden adjacent arc via inclusion-exclusion over arcs absent from D. A simultaneously occurring forbidden set must be a vertex-disjoint union of directed paths (a linear forest), including isolated sites. If it has k edges, contract the directed paths: exactly (n−k)! linear orders realize it. Now replace that factorial by the count of permutation cycle systems on its contracted components. Expand the components back to directed paths with the forest arcs marked. This is a bijection with permutations of all vertices, each non-singleton cycle having a proper subset of its arcs marked, all marked arcs in the complement. In a cycle of length ℓ≥2 with t missing arcs the weighted sum of proper marked subsets is (1−1)^t, minus (−1)^ℓ if t=ℓ. Thus the cycle contributes 1 if all arcs are present, (−1)^(ℓ−1) if all arcs absent, zero otherwise. Singletons contribute 1 from B's diagonal. Assign each cycle to A (positive permanent) or B (signed determinant), giving the formula. No tournament hypothesis was used.

For a tournament, reverse each complement cycle to an ordinary directed cycle. Length-two cycles contribute zero; even cycles cancel and odd cycles have weight two, recovering the positive odd-cycle packing identity. In general missing or doubled pairs break this cancellation.

The Hamilton path edge-deletion recursion itself has a **plus** sign: H(D)=H(D−e)+H(D/e), where directed contraction retains incoming arcs of the tail and outgoing arcs of the head. This is a bijection on paths that do or do not contain the consecutive arc e. It does not justify applying the tournament-only positive odd-cycle identity to the contracted digraph.

## 2. One missing pair, explicit endpoint error

Remove u→v from a tournament T, obtaining D. Let Z(D)=I(Ω(D),2), positive packings of its actual odd cycles. For S containing u,v with |S|≥3 let P_(uv)(S) count directed Hamilton paths on D[S] whose endpoints are u,v in either order. The exact correction is

H(D)=Z(D)−H(T−{u,v})+Σ_(S⊇{u,v},|S|≥3)(−1)^(|S|+1) P_(uv)(S) H(T−S).

Indeed every cycle avoiding the missing unordered pair can be reversed normally between D and its complement. The exceptional complement two-cycle on u,v contributes the negative first term. Each exceptional longer complement cycle contains one of u→v,v→u and reverses to exactly one directed path from u to v or vice versa in D[S]. Its odd/even sign is retained; other cycles are on the genuine complementary tournament T−S. This is a marked endpoint correction, not a general positive independence polynomial.

Exact replay on all missing-one-arc boards arising from all labeled tournaments of orders 3,4,5 gives 10,648 agreements. The signed differences H(D)−Z(D) have histogram −3:824, −2:1680, −1:3540, 0:3356, 1:1008, 2:240. Both signs occur. Subset Hamilton DP with specified initial vertex computes P_(uv)(S) by summing the terminal opposite endpoint entries. At these orders at most one odd cycle fits, so Z=1+2c3+2c5.

## 3. Strong mixed-seven generators, and a growing exact degree theorem

The census already gives strong realizations of all odd primes p≤127 except 7, and of 49 and 63. We construct strong realizations of 343 and **every 7p with p prime ≤127, p≠3,7**. For 343 use a transitive remainder of size 7 and two apexes at labels 7,8, whose outgoing contact masks into the remainder are 36 and 77. Arc 7→8. Full outgoing bitmasks (bit j means arc to j):
(254,508,120,240,480,320,128,292,77).
Subset Hamilton DP gives 343, and directed reachability in both directions gives strong connectivity. For the 28 mixed primes the following exact witnesses use one or two apexes. Remainder labels 0,…,m−1 have all forward arcs. Apex x's outgoing contact bits form mask x, y similarly. Empty y indicates one apex; ab=1 is first apex→second, ab=0 reverse.

```tsv
H	m	x	y	ab
35	5	29	4	0
77	5	5	22	1
91	8	105	-	-
119	6	57	31	1
133	5	11	7	0
161	6	3	54	0
203	9	169	-	-
217	9	153	-	-
259	9	141	-	-
287	9	85	-	-
301	6	5	10	1
329	10	433	-	-
371	10	409	-	-
413	10	345	-	-
427	10	193	-	-
469	10	177	-	-
497	7	20	51	1
511	10	81	-	-
553	7	13	90	1
581	10	149	-	-
623	11	833	-	-
679	10	93	-	-
707	7	49	71	1
721	11	777	-	-
749	11	657	-	-
763	7	31	49	0
791	7	103	27	0
889	11	677	-	-
```

17 were found by the positive one-apex word formula, the other 11 by scanning two-apex contacts. Every listed graph was individually replayed by exact subset DP and two reachability checks. The search was not an exhaustive maximum claim. In particular the two-apex budget suffices for these finite mixed generators, beyond mere multiplicative products.

Let h be any positive odd integer such that every prime factor is at most 127. Write h=7^a m (7∤m), b=Ω(m). Apart from 7 and 21, every such h is now realized by an ordered join of actual strong generators from the table and census. Let K(h) be its maximal number of nontrivial SCCs. Then the exact formula is

- a=0: K=b.
- a=1, m a power of 3: h=7,21 are excluded; otherwise K=Ω(h)−2.
- all other cases: K=Ω(h)−ceil(a/2).

Proof. Every strong SCC contributes H>1, an odd factor of h. If a block has u factors 7 and v other prime factors, its lost-block cost relative to Ω is u+v−1≥ceil(u/2) for u>0, because H=7 is forbidden. Sum over blocks. In the exceptional case a=1, m=3^b, the sole 7 must be grouped with at least two threes since 21 is also forbidden, costing at least two blocks. To attain the bounds:
- a even: use a/2 strong 49 blocks and one strong block per other prime.
- a odd and ≥3: use one strong 343 and (a−3)/2 strong 49 blocks, all other primes separately.
- a=1 and some p≠3 divides m: use strong 7p and the leftover primes.
- a=1 and pure powers of 3: use 63 and leftover 3s.
Thus we have an all-height structural theorem on an infinite multiplicative semigroup, not a finite order census alone. The same formula would hold for all realizable h under the strong atom-generator conjecture (which would follow from full Chan–Pak because the generators are irreducible within the candidate monoid). We do not claim this outside the stated smooth family.

## 4. Polynomial degree and leading coefficient grammar
Let s_d count strong isomorphism classes with H=d at all orders (finite by the strong-component width bound), S_d(x) record their orders. Define C_1(x,y)=1, C_h(x,y)=yΣ_(d|h,d>1) S_d(x)C_(h/d)(x,y) as in Shannon's grammar. For a given core monomial x^ℓ y^k, singleton reinsertion contributes binom(N−ℓ+k,k) for N≥ℓ; hence the eventual unlabeled count polynomial has degree K(h). This degree is now exactly known on the infinite 127-smooth family.

The leading coefficient is a finite, explicit grammar: sum over optimal block multisets of ∏_d s_d^(m_d)/m_d!, where m_d is the multiplicity of factor d. At a even the only optimal 7-blocks are 49 pairs. At a odd and ≥3 the only optimal patterns are one 343 plus pairs, or one 7p plus pairs (p≠3,7 dividing m). This follows because achieving the loss bound forces exactly one odd-seven block when a is odd, and equality in the per-block loss inequality permits only 49,343,7p. The exceptional a=1,pure-three case uses only 63. Therefore if s_49=8 from the census, for h=7^(2t)3^b the leading coefficient is 8^t/(t!b!); for h=7·3^b,b≥2 it is 2/(b−2)!, and for h=7^(2t+1)3^b,t≥1 it is s_343·8^(t−1)/((t−1)!b!). We prove s_343>0, not its exact census. For h=49 exact eventual polynomial is 8N−49 (seven width-seven cores and one width-eight core); for h=63 it is 2N−14.

More generally if M_k is the number of ordered cores with k blocks and W_k their total width, the second leading coefficient for K≥1 is
[M_(K−1)+(K+1)M_K/2−W_K]/(K−1)!.
This follows by coefficient expansion of the binomial padding polynomial and records precisely the first order at which physical component widths matter.

## Three historical lenses
- [S74 Euler product/OCF distinction](https://github.com/eliottcassidy2000/math/commit/a5f2fd9604248f88187fa86829440e045ef15e19): distinguish a true factor grammar from a numerical zeta echo. The SCC product is a literal multiplication and the leading coefficient counts ordered copies.
- [S543 transverse entropy on the p-adic tree](https://github.com/eliottcassidy2000/math/commit/2673e27ec111d2dd5fb42253ddaaa04a2c89eba2): growth in order comes entirely from padding once the core width is finite; it must not be mistaken for more realizable H values.
- [S70 multiple-outlier versus core rigidity](https://github.com/eliottcassidy2000/math/commit/540f967fffb34530cfebbf88ee05a5195b408250): at equality the number of expensive blocks is a structural restriction, not a scalar score. Here every 7 has a necessary grouping cost and the displayed pattern exhausts optimal groupings.

Credit Shannon's exhaustive strong census, Euler's finite degree theorem and the two-apex run compiler. Next: find a uniform two-apex or higher-arity selector for all prime targets and 7p, or bound s_p and physical strong width for increasing p. Chan–Pak remains open beyond the stated generator family.

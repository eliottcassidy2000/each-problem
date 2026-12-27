# Transfer 1022 — a marked Cartan commutator reads the Pfaffian diamond and matching partners

Archive index 758/raw 759, [Opus S123](https://github.com/eliottcassidy2000/math/commit/f1429176e587680866dc0305326189f0d1bdc712). The coordinate commuting graph of so(n) really is KG(n,2): for **distinct** skew basis elements F_ij=E_ij−E_ji, the bracket vanishes exactly for disjoint pairs. A maximum coordinate commuting family is a matching of size floor(n/2) and spans a coordinate Cartan subalgebra of the compact real so(n). This is not a classification of arbitrary Cartan subalgebras by the discrete graph. We extend the correspondence to an exact named energy, including its distribution, Pfaffian average and two-matching covariance.

## 1. Local four-site energy

Let S be the skew sign matrix of a labeled tournament, n=2m or 2m+1. For a maximum matching M of the n labels, define D_M by keeping the signed arcs of S on M and zeroing all other entries. (The odd case has one unmatched label.) Define E_M=||[D_M,S]||_F².

On a matching pair {a,b},{c,d}, order the four labels in that order and let P=Pf(S_{abcd}) in the ordered chart, and epsilon=S_ab S_cd. The energy from the two off-diagonal 2×2 blocks is
```text
E_{ab,cd} = 8(1+epsilon P).
```
Proof: reorder the two endpoints of each pair if necessary so each internal signed matrix is J=[[0,1],[-1,0]]. This replaces the displayed Pfaffian by epsilon P (the product of the row/column permutation signs). Write the cross-block B=[[a',b'],[c',d']]. Its commutator is
```text
J B−B J = [[c'+b',d'−a'],[d'−a',−(b'+c')]].
```
Its squared Frobenius norm, doubled for the other block, is 4[(b'+c')²+(d'−a')²]=16+8(b'c'−a'd'). The normalized Pfaffian is 1−a'd'+b'c', proving the formula. The possible contributions are 0,16,32. Each interaction with an unmatched singleton contributes exactly 4 (the cross column is a two-sign vector and J is orthogonal); the within-pair blocks commute. Hence
```text
E_M = 8 sum_{two pairs in M} (1+epsilon P) + 4m·1[n odd].
```

## 2. Average over the Cartan choices: the entire Pfaffian-square deficit

Let D count four-subsets with |Pf(S)|=3, so the sum of squared four-Pfaffians is binom(n,4)+8D. For any given four-set, order its labels increasingly. The three matchings' oriented epsilons, transported to that common chart, are the three signed products in its Pfaffian expansion. Consequently their contributions sum to 8(3+Pf(S)^2). The probability that a particular two-edge matching on a named four-set occurs in a uniform maximum matching is
```text
p_n=1/[(n−1)(n−3)] (n even), 1/[n(n−2)] (n odd).
```
For the odd expression, first select the singleton uniformly, then a uniform perfect matching on its complement. Therefore, for n≥4,
```text
E_{M uniform} E_M = 32 p_n binom(n,4) +64 p_n D+4m·1[n odd].
```
This is a genuine Lie/Petersen-to-Pfaffian link: the *average coordinate Cartan commutation energy* is a linear function of the tetrahedral sign-chart defect, with exact coefficient. It does not imply that a single rotation list is a generic Cartan element or that the individual Hamilton count follows from D.

## 3. Distribution and the exact two-matching Gram

In a uniform random tournament, condition on the internal matching signs. Every pair-pair cross block remains four independent fair signs after the local swaps. The two products b'c', −a'd' are independent fair signs and cross blocks for different pairs use disjoint variables. Thus
```text
E_M  = 4m·1[n odd] +16 Bin(2 binom(m,2),1/2)    in distribution.
```
For two fixed maximum matchings M,N of the same named sites let k=|M∩N| and c4(M,N) count alternating four-cycles in the overlay of the two matchings (not doubled common edges). Then in the same random tournament
```text
Cov(E_M,E_N)=64 [2 binom(k,2)+c4(M,N)].
```
Proof: orient a simple undirected four-cycle cyclically and let Z_C be the product of its four skew signs. The product is independent of cyclic starting point and traversal reversal. The local centered energy is −8 times the sum of the two Z_C whose opposite edges are the specified two matching pairs: the terms −8 a'd' and +8 b'c' above are precisely those cycle products with the same negative coefficient. Thus E_M minus its mean is −8 sum over simple four-cycles having an opposite pair in M. Distinct four-cycles use distinct arc support sets and give orthogonal centered Walsh characters, so covariance is 64 times the number of shared four-cycle supports.

On a shared support either M and N occupy the *same* opposite pair (exactly two cycles for each two common edges), or they occupy the two *different* opposite pairs, in which case their overlay on that support is a four-cycle and counts one. There are no additional shared supports. This proves the formula, including n odd and matchings with different unmatched labels. It is an exact partner-sensitive covariance, not merely a shore imbalance.

For example at n=5 there are 15 coordinate rank-two Cartan choices. Their diagonal variance is 128, the covariance of distinct choices is 64 exactly if they occupy different opposite matchings on the same four-set, zero otherwise. Thus the centered energy Gram consists of five blocks of size three, each with diagonal 128 and offdiagonal 64. Every block eigenvalue is 256 (constant direction) or 64 (two orthogonal directions); the full Gram is nonsingular. These fifteen coordinates are precisely the fifteen **edges** of Petersen KG(5,2), i.e. disjoint pairs of its ten commuting generators. The block label is the omitted site, not a numerical occurrence of fifteen.

## 4. Weighted Cartan probes recover even-cycle signs up to switching and converse

Replace the kept signed arc of each matched pair by its original sign times a real weight x_i. For two pairs i,j the block calculation becomes
```text
8(x_i²+x_j²) +8 x_i x_j (epsilon P−1).
```
The singleton interactions contribute 4 x_i². Therefore the mixed quadratic coefficient isolates the sum of the two alternating four-cycle characters for the chosen matching pair. For a given four-set use its three different matchings (each extends to some maximum matching in K_n) to obtain three pair sums of the three cycle characters. The invertible three-by-three pair-sum matrix recovers them individually. This is a precise marked commutation probe even when a scalar Pfaffian magnitude has discarded their relative orientations.

All simple four-cycle sign products determine a tournament up to vertex switching and global converse. To verify, compare two skew sign matrices using entrywise ratios r_ij∈{±1}. Equality of all four-cycle products means their ratios multiply to +1 around every four-cycle. Switch at vertices to make all ratios on edges from a fixed root 0 positive. Then a four-cycle 0,i,j,k,0 forces r_ij r_jk=1 for distinct nonroot labels. The incident-edge graph of the complete graph on nonroot labels is connected (n≥4), so every nonroot edge ratio equals a single bit. If it is −1, performing global converse followed by a switch at the root fixes all ratios; if +1 they already agree. Conversely both operations preserve four-cycle sign products. This is an exact switching/converse quotient of the weighted probes, not recovery of all arc signs without a reference.

## Replay and scope

Exhausted all labeled tournament masks and maximum matchings at n=4,5,6: 507,072 direct matrix commutator norm comparisons with local formula, the matching mean on every board, and 246 two-matching covariance entries accumulated over the uniform boards. Counts: n4 64 boards×3 matchings, n5 1024×15, n6 32768×15. Means at those sizes 16,24,48. Direct random ensemble averaging agrees with the binomial law's means and Gram. The algebra above proves the all-order statements without a finite-order extrapolation.

The source's independence polynomial values 27,125,461,1583 at n=3,...,6 are consistent with the [pair-Kneser classification](https://github.com/eliottcassidy2000/each-problem/commit/587da1fcfc1a1dd05c6d4bad2fc389709d3a46f4), though the first two are cubes for the literal reasons KG(3,2) is edgeless on three sites and KG(4,2) is a matching of three edges. The Cartan commuting family corresponds to Kneser CLIQUES (matchings), not those independent sets.

## Cross-index

- [Representation lens: positive roots as signed arc names](https://github.com/eliottcassidy2000/math/blob/d43986b73489fe819ae38a0d111a836e5c6f4d1d/07-reflections/representation-lens-fundamentals-2026-05-30.md): the bracket-energy projection is a literal functor on these named signs rather than an identification based only on dimension.
- [Joint Petersen seam and divisor tag tree](https://github.com/eliottcassidy2000/math/blob/d43986b73489fe819ae38a0d111a836e5c6f4d1d/research/paley-nine-joint-petersen-seam-and-divisor-tag-tree.md): a physical pair matching and joint covariance arise in a different marked ensemble; this Gram explicitly names the surviving four-cycle partner overlay rather than reusing its tree law.
- [Perpendicular seams and integral trace duality](https://github.com/eliottcassidy2000/math/blob/d43986b73489fe819ae38a0d111a836e5c6f4d1d/05-knowledge/results/tournament_perpendicular_seam_trace_and_integral_duality.md): two matching registrations remember alternating cycles of relative matchings. Here only length four and doubled common pairs survive a quartic Walsh probe.

This complements Hardy's Pfaffian spectral coefficient theorem, since the same diamond statistic now has a coordinate-commutator average, and Hadamard's calibrated triangle queries, since the weight-polarized commutator returns precisely an even-cycle quotient. A next test is whether one can use a sparse matching bank to obtain all four-cycle constraints without losing the switching quotient. Searches in abstract-structures, numerology, translations and each-problem for the Cartan/commutator terms returned no relevant excerpts. No claim on Cartan conjugacy over integral rings, Moore57 or Hamilton extremality.

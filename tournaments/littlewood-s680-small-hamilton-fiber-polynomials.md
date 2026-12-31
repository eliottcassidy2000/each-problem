# Claude S680: exact small Hamilton-count fibers and minimal orders

[Actual S680 archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69041-L69046) and [source proof script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/h21_proof_complete_s680.py) prove the exclusion H=21 using the odd-cycle packing count and strong order cutoff. The exclusions 7 and 21 were already noted in the literature discussion; they do not prove that all other odd numbers occur. Here we replace the large labeled census by an exact small-count, all-order ordinary isomorphism-fiber table.

We use [Busch, A Note on the Number of Hamiltonian Paths in Strong Tournaments, EJC 13 (2006), Theorem 1](https://www.combinatorics.org/ojs/index.php/eljc/article/download/v13i1n3/pdf), actual paper read: if a tournament is strong of size n≥3, its Hamilton path count is bounded below by 3·5^((n−3)/3), 5^((n−1)/3), or 9·5^((n−5)/3) for n≡0,1,2 mod3, respectively; these bounds are achieved. In particular the minimum at n=9 is75 and increases thereafter. Thus every nontrivial strong component of a tournament with H≤71 is of size≤8. No assertion of a bound on total order is needed.

## Exact finite strong polynomial bank

Generate ordinary types at each size by appending a vertex with every possible directed contact word to every previous-order representative. Canonicalize by sorting the outdegree list and minimizing the adjacency mask over permutations inside equal-degree classes only. This is a complete canonical test: any isomorphism preserves degrees, and every labeling sorted by degrees is among those permutations. Every tournament arises from a vertex-deleted parent by this extension, so induction gives exhaustive generation. On each representative compute strongness by forward/backward reachability, and Hamilton paths by the exact subset/end dynamic program D({v},v)=1, D(S∪{w},w)+=D(S,v) for arcs v→w with w outside S, H=Σ_vD(V,v).

Orders 1..8 contain ordinary class totals 1,1,2,4,12,56,456,6880 and strong class counts 1,0,1,1,6,35,353,6008. The first singleton has H=1, and there are no other strong H=1 classes. Strong minima at orders3..8 are 3,5,9,15,25,45 as expected. The following table is the complete strong polynomial bank through H=71, where n:c means c ordinary strong classes on n vertices. The last three columns describe *all* ordinary tournaments, not just strong ones.

| H | strong polynomial terms (n:c) | least order N | classes at N | classes at N+1 |
|---:|---|---:|---:|---:|
| 3 | 3:1 | 3 | 1 | 2 |
| 5 | 4:1 | 4 | 1 | 2 |
| 7 | — | — | 0 | 0 |
| 9 | 5:2 | 5 | 2 | 5 |
| 11 | 5:1 | 5 | 1 | 2 |
| 13 | 5:1 | 5 | 1 | 2 |
| 15 | 5:2,6:2 | 5 | 2 | 6 |
| 17 | 6:2 | 6 | 2 | 4 |
| 19 | 6:2 | 6 | 2 | 4 |
| 21 | — | — | 0 | 0 |
| 23 | 6:4 | 6 | 4 | 8 |
| 25 | 6:2,7:1 | 6 | 2 | 5 |
| 27 | 6:2,7:3 | 6 | 2 | 7 |
| 29 | 6:4,7:2 | 6 | 4 | 10 |
| 31 | 6:2,7:2 | 6 | 2 | 6 |
| 33 | 6:5,7:3 | 6 | 5 | 13 |
| 35 | 7:2 | 7 | 2 | 4 |
| 37 | 6:5,7:2 | 6 | 5 | 12 |
| 39 | 7:2 | 7 | 2 | 6 |
| 41 | 6:1,7:5 | 6 | 1 | 7 |
| 43 | 6:2,7:2 | 6 | 2 | 6 |
| 45 | 6:2,7:5,8:5 | 6 | 2 | 9 |
| 47 | 7:2 | 7 | 2 | 4 |
| 49 | 7:7,8:1 | 7 | 7 | 15 |
| 51 | 7:8,8:4 | 7 | 8 | 20 |
| 53 | 7:4,8:6 | 7 | 4 | 14 |
| 55 | 7:4 | 7 | 4 | 8 |
| 57 | 7:4,8:3 | 7 | 4 | 11 |
| 59 | 7:8,8:4 | 7 | 8 | 20 |
| 61 | 7:1,8:4 | 7 | 1 | 6 |
| 63 | 8:2 | 8 | 2 | 4 |
| 65 | 7:11,8:3 | 7 | 11 | 25 |
| 67 | 7:6 | 7 | 6 | 12 |
| 69 | 7:12,8:6 | 7 | 12 | 30 |
| 71 | 7:7,8:4 | 7 | 7 | 18 |

The two missing values 7 and21 are impossible at every order by the component factorization below. Every other positive odd value≤71 has a strong minimum-order witness, except the singleton H=1 handled separately. Moreover every witness at minimum order for H>1 in the table is itself strong: any decomposable witness is ruled out by the same exact recurrence (or compare the coefficient at N to the strong count). The separate table shows where decomposable classes first contribute one order above minimum.

## Every order for each listed H

Strong components of a tournament lie in a total transitive order. An ordinary isomorphism respects that order and the component types, so the ordered component word is unique; Hamilton paths concatenate across components and their counts multiply. Write S_d(x)=Σ_n (# ordinary nontrivial strong classes of H=d on n vertices)x^n, from the table, and A_h(x)=Σ_n (# all ordinary classes of H=h on n vertices)x^n, including the empty order for h=1. For every h≤71,
A_h(x)=Σ_{r≥0} Σ_{d_1,...,d_r>1, ∏d_i=h} [∏ S_(d_i)(x)]/(1−x)^(r+1).
The r+1 factors permit arbitrarily many singleton components in each gap. The ordered factorization sum is finite since d_i≥3. Equivalently,
A_1(x)=(1−x)^−1,
A_h(x)=(1−x)^−1 Σ_{d>1,d|h} S_d(x) A_(h/d)(x).
These formulas give exact counts for every order, finite recurrences and eventual polynomials, without an enumeration at larger orders. Coefficients at N and N+1 above use this recurrence. H=1 is always exactly one transitive class.

In particular S_7=S_21=0 and 21 cannot factor into available proper nontrivial values because 7 is missing. This re-proves the exclusions from a smaller finite proof: Busch excludes strong order≥5 for H7 and ≥7 for H21. The general Chan–Pak spectrum conjecture remains open; an all-order bound for each *fixed* H is not an all-H proof. This table is an exact census, not new priority for the exclusions.

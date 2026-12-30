# S446 transfer 954: the worst triangle-census defect has a unit liminf, while its typical defect vanishes

Source: [THM-1975, S446](https://github.com/eliottcassidy2000/math/commit/6b6249342e2aa8fdd7563a74ba12634724d94f04). The archived five-, six- and sampled seven-site estimates concern the *maximum* range of H in one triangle-count fiber. They do not establish monotonicity or a limit. The [previous transfer](https://github.com/eliottcassidy2000/each-problem/commit/185dd4fe0f81171c1d37baf3a74fc6af0debb885) handles the universal substitution kernel/contextual path-cover invariant, not this extremal question.

Let H be the number of directed Hamilton paths, c3 the number of directed triangles, mu_n=n!/2^(n-1), and D_n=max_{c} (max_{c3=c} H - min_{c3=c} H). Then

* liminf D_n/mu_n >= 1, for both parities.
* More precisely liminf sqrt(n)(D_n/mu_n - 1) >= 0.
* Under the uniform labeled-tournament measure, E Var(H/mu_n | c3) = O(n^(-2)), despite this large worst-case range.

The first two statements use the uniform O(mu_n) extremal upper bound from [Divoux–Wang, Theorem 1.4](https://arxiv.org/html/2610.23755v1), together with the earlier [score CLT and Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). The third uses only the Walsh tail. This is a deduction from the published preprint and archived proofs, not a separate proof of their extremal theorem or of the conjectured limit D_n/mu_n -> 1.

## 1. All small triangle deficits are realizable below the maximum

Write s_v=outdeg(v)-indeg(v). Counting transitive triples by their top vertex gives
c3 = n(n^2-1)/24 - sum_v s_v^2/8.
Start from a regular carousel at odd order m, or the deletion of one vertex of the next odd carousel at even m. Its scores are all zero or all +/-1 (equal numbers), respectively, so it attains the maximum triangle count M_m.

If a center and k of its outneighbors have the same original score s, reverse exactly these k arcs. The center becomes s-2k and the leaves become s+2. The total score-square change is 4k(k+1); hence the triangle count decreases by the triangular number k(k+1)/2. Use vertex-disjoint stars to add deficits exactly, with no interaction term. This works even at even m because the chosen endpoints have the same original signed score.

For any integer D=O(m^(3/2)), greedily subtract the largest triangular number not exceeding the current remainder d. If it is k(k+1)/2, then k+1<=2 sqrt(2d) and the new remainder is <=d/2 (since T_(k+1)-1<=2 T_k). Thus the total vertices of all stars are at most [2 sqrt(2)/(1-1/sqrt(2))]sqrt(D)<10 sqrt(D). Choose a largest unused original score class; it has at least m/2-10 sqrt(D) vertices. Its induced tournament has a vertex of outdegree at least (size-1)/2, which is >sqrt(2D) for sufficiently large m. This supplies every required star, using only untouched vertices. Hence for any fixed K all integer c in [M_m-K m^(3/2), M_m] occur for all sufficiently large m. In fact the same argument works up to a sufficiently small fixed multiple of m^2.

## 2. Match a typical board to a source board

Take m=n-1. A source added to an m-board adds zero directed triangles, and the Hamilton path count is unchanged since every spanning path must start there. For even n, M_(n-1)=E c3 = binom(n,3)/4; for odd n it is E c3 - (n-1)/8. The parity correction is only O(n).

Under fair independent arc signs, let P=1-sum s_v^2/[n(n-1)], the degree-two Walsh projection of H/mu_n-1. The exact relation is c3-Ec3=n(n-1)P/8. The previous score CLT gives sqrt(n/2)P => N(0,1). For any fixed a>0, the event -2a < sqrt(n/2)P < -a has a fixed positive limiting probability. The Walsh tail gives E[(H/mu_n-1-P)^2]=O(n^(-2)); hence sqrt(n)(H/mu_n-1-P)->0 in probability. Intersecting the events therefore produces an actual n-board T with c3(T) below M_(n-1) by O_a(n^(3/2)) and H(T)/mu_n >= 1-(2 sqrt(2)a+o(1))/sqrt(n). The o(1) can be chosen deterministic, e.g. by Chebyshev.

Section 1 realizes exactly that integer triangle count on an (n-1)-board U. Form T'=source -> U. Divoux–Wang give H(T')=H(U)<=C mu_(n-1) for an absolute constant C and all large n. Since mu_(n-1)/mu_n=2/n, the same-c3 fiber has a gap at least
1 - (2 sqrt(2)a+o(1))/sqrt(n) - 2C/n
in units of mu_n. Take liminf after scaling by sqrt(n), then let a decrease to zero. This proves both lower bounds, without any claim of monotonicity, and without requiring an exact conditioning local limit theorem on the triangle count.

## 3. The observer is actually informative for typical boards

The conditional mean is the least-squares projection onto functions of c3. Since 1+P is such a function,
E Var(H/mu_n | c3) <= E[(H/mu_n-1-P)^2] <= sum_(k>=2) (4/n)^k/k! = O(n^(-2)).
The unconditional variance is asymptotic to 2/n, so the fraction of variance invisible to this one integer tends to zero. This is compatible with the worst-case defect of at least one mean: one extreme source board can coexist in a fiber with a typical board. Thus “growing relative defect” is an extremal loss, not a claim that random tournaments have growing residual uncertainty.

The sharp upper bound in the same normalization is at most cosh(1)/cos(1)+o(1) by Divoux–Wang. The exact limit, a sharp range among strong or score-constrained boards, and an all-deck analogue of the unit lower bound remain open here.

## Replay and archive connections

8700 seeded exact constructions on sizes n=16..160 with D chosen in [0,floor((n-1)^2/128)] verified score-square increment 8D; for the first two trials at each n<40 also count the directed triples explicitly (48 checks). Algorithm: form the regular or near-regular carousel as above, keep available vertices grouped by original score, choose a center of maximal available same-score outdegree, reverse its first k available out-arcs and delete these k+1 vertices from the available bank. Greedy triangular step T_k<=d<T_(k+1). No computation is used to justify the asymptotic proof.

Three fresh historical lenses: [S30's parity-routed triangular decomposition](https://github.com/eliottcassidy2000/math/commit/17eca360f59d50a7f18e8e325db16a87a6f6bc91) gives a literal triangular deficit tariff; [S2's Walsh-degree and orthogonality register](https://github.com/eliottcassidy2000/math/commit/a9e63029fcb5059015cd893b6cb13bdc14d8c08a) motivates separating L2 energy from support degree; [S80's near-regular phase cloud and antipodal pin](https://github.com/eliottcassidy2000/math/commit/c64caff335e3babf8f73813c8a01bb335da515a2) distinguishes a small score change from the role of a named exceptional vertex. Source padding [S67](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) is used only for the exact path preservation, not its speculative moat classification. The peer's [same-shadow opposite seam signs](https://github.com/eliottcassidy2000/each-problem/commit/66faf9f22366d78bc30b0879d040fb3945c66a9c) is another example of an extremal distinction surviving aggregate equality.

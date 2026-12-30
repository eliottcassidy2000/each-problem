# An explicit primitive-recursive finite witness bound for Erdős 1111 (c>=5)

The original question has already been answered negatively by [Liu–Meng](https://arxiv.org/abs/2611.24735), at c=7. The [linked McKenna construction](https://github.com/mysticflounder/erdos-1111/blob/main/proof.md) improves the smaller side to four colours, leaving c=4 unresolved. This note quantitatively extracts a finite witness budget from that construction; it makes the probabilistic counterexample search primitive recursive, linking the user's bounded-cubic proof program. It does NOT close c=4 or claim a new disproof of the original question.

**Theorem.** For integers d>=1 and g>=4, set r=2d+2, P=binom(r,2),

    D_1=(100 r^3)^12, D_(j+1)=D_j^36, D=D_P,
    C=g(rD)^g,
    n=(2^128 r^3 D C)^2.

There is a graph on at most rn vertices, girth >=g, chromatic number >=d, in which every anticomplete pair has a side of chromatic number <=4. In particular a literal primitive-recursive search bound is 2^( (rn)^2 ); enumerating labelled graphs with at most rn vertices and verifying the required properties terminates under the combinatorial proof below. No actual search at this extreme bound is intended.

**Proof.** Use the block construction with rational edge probabilities D_ij/n, ordered exactly as in the source. All D_ij are perfect twelfth powers, so the thresholds n D_ij^(-1/3), n D_ij^(-8), n D_ij^(-1/4) are rational numbers. Conditions (O), (L), (S), (N) are finite predicates in the binary adjacency matrix. We retain its deterministic lemma, independently checking the relevant steps: strong pairs from the other side must cross the first marked strong pair's two shores; each later block is small; mark exactly the vertices of its upper blocks with outgoing contacts to later blocks. These marked vertices and the entire lower shore form weak pairs only and hence a 2-degenerate set. The unmarked upper vertices are independent. Thus at most four colours suffice. There is no appeal here to any unbounded theorem about finding a finite witness.

We make the four probabilistic failure bounds explicit using the manuscript's elementary binomial estimates. Put N=rn, R=r^2.

- (L): failure at most r² exp(-n), using D_ij^(1/3)>=4 and log 4<3. Since exp(x)>=x for x>0, this is <=r²/n<1/8.
- (S): the same weak-pair mean estimate gives sum_{m=1}^N (e/8)^m (m/N)^(m/8). Since e/8<1/2, split m<=sqrt(N) and m>sqrt(N): the first sum is at most sum_{m>=1}[(1/2)N^(-1/16)]^m <= N^(-1/16); the second is at most 2^(1-floor(sqrt(N))). At N>=2^128 their sum is <1/8. All fractional powers can be replaced by integer root floor inequalities.
- (N): the source's union bound for each of at most r³ triples is exp(-n E^(-1/4) log E/72). Here E<=D and log E>72, so total <=r³ exp(-n/D) <=r³ D/n<1/8. Our n also exceeds every E^(1/3) so the small-set size floors in that estimate are positive.
- Short cycles: expected number with lengths 3,...,g-1 is <=g(rD)^g=C. Hence failure to have at most sqrt(n) short cycles is bounded by C/sqrt(n)<1/8.

Total failure <1/2. All graph probabilities are rational and the finite sum is exactly one. Thus some labelled adjacency bitword satisfies the required finite conditions. Remove a vertex from each remaining cycle of length below g, deleting no more than sqrt(n) vertices. Independence number <2n follows from (L) just as in the source. Consequently the remaining graph has chromatic number >=(rn-sqrt(n))/(2n)>d, and the anticomplete-pair property is hereditary. This proves the bound.

## Finitistic connection

This proof uses only a fixed number of nested exponentiations and finite summations of binomial and graph counts, and D itself grows by exactly P-1 primitive recursions. One can eliminate exp/log from the proof by rational binomial estimates, e.g. (1-x)^a<=1/(1+ax), (1-x)^a <=2^-floor(ax/2), q!>=(q/3)^q, and compare simple integer powers. The first and last numerical size choices leave ample slack. Formalizing the purely finite inequalities and the deterministic 4-colour certificate in IΣ1 would yield a Pi2 proof of the explicitly bounded witness result. This is much simpler than the cubic *positive-point* termination obligation: here finite probabilities have a literal finite carrier, whereas local-global Sha finiteness by itself gives no finite arithmetic carrier.

The [27-line compiler](https://github.com/eliottcassidy2000/each-problem/commit/78efec4064dfb5d792dd4b2862b6206ce48ee9e8) is the related bounded-algebra step. The graph result does not require that theorem or BSD. This is an explicit quantitative extraction of the existing stronger-than-Liu–Meng construction, not a resolution of the remaining boundary.

## Next problem

For c=4 one would like to shave one colour from the deterministic 3+1 decomposition. Strengthening weak pair sparsity to force bipartiteness cannot simply be done in this random model: even a single fixed-length odd cycle of weak contacts has positive probability independent of n (and sufficiently long odd cycles remain after deleting all shorter cycles). The source's Section 5 gives a different heuristic suggesting the actual c=4 boundary is achievable on both sides. The next target is a rigorous obstruction or a new layered construction, not merely numerical improvement of n.

Three archival connections:
- [Moore anticomplete shore](https://github.com/eliottcassidy2000/math/commit/1568c213f31c5f120992b0222102e9c53dad7403): named pair separation rather than a global graph count.
- [Two anticomplete Moore spectral shores](https://github.com/eliottcassidy2000/math/commit/b7e06b7ad32ce253f01b6e2b7550817cffe40576): compare how much information a fixed interface retains.
- [Sharp positive endpoint equality](https://github.com/eliottcassidy2000/math/commit/b0ca420ec51a61f5ffc713147efa789876602306): equality at a named two-shore boundary rather than an aggregate density.

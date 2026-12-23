# S165 — sharp growing-slot Plancherel scale n^(2/3)

2026-12-23. The historical [uniform Plancherel note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/slot_representation/UNIFORM_PLANCHEREL.md) proves fixed-r quadratic convergence for every sequence of tournaments. We let the slot rank r grow, identify the threshold n^(2/3), and prove failure of uniform convergence already at that scale, including among strong tournaments. This is a theorem about slot permutation modules, not the automorphism groups of the underlying vertices or Chan–Pak.

## Exact chi-square formula

Let F_T(r) be the ordered optional-slot path-cover count; for n>=1, F_T(0)=0. Write Q_T(lambda)=d_lambda m_lambda/F_T(r) for the proportion of dimension in irreducible S_r-sector lambda, and P(lambda)=d_lambda²/r! for Plancherel. Put a_T(j)=F_T(r−j)/F_T(r). The action of a permutation moving j slots fixes precisely covers in its r−j fixed slots. Character orthogonality therefore gives the exact density

    Q_T(lambda)/P(lambda) =
         sum_{sigma in S_r} a_T(moved(sigma)) chi_lambda(sigma)/d_lambda.

Group terms by conjugacy class K; the character column orthogonality identity is E_P[(chi_lambda(K)/d_lambda)(chi_lambda(L)/d_lambda)]=[K=L]/|K|. Subtracting the identity contribution yields

    chi²(Q_T||P) = sum_{sigma != 1} a_T(moved(sigma))².     (1)

This replaces a dimension-dependent pointwise estimate by a uniform total-variation estimator.

The historical cut inequality gives

    F_T(r−j)/F_T(r)
      <= product_{i=0}^{j−1}(r−1−i)/(n+r−1−i)
      <= ((r−1)/(n+r−1))^j

for 2<=j<r; at j=r the ratio is zero. At most r^j permutations move j sites. Thus with theta=r(r−1)²/(n+r−1)²<1,

    chi²(Q_T||P) <= theta²/(1−theta),
    TV(Q_T,P) <= theta/(2 sqrt(1−theta)).

In particular every sequence of tournaments satisfies TV=O(r³/n²) when r=o(n^(2/3)). The same proof applies to nonzero digraph slot modules. There is no requirement of random tournaments.

## An exact size-weighted ensemble

Take a uniform random labeled tournament T, then mix Q_T with weights proportional to F_T(r); call the resulting distribution Qbar. By weighted linearity its character ratios are abar(j)=E F_T(r−j)/E F_T(r). The source gives

    E p_k = n!/(k! 2^(n−k)) * binom(n−1,k−1),

so the mixture of used slots K has unnormalized weights

    w_k=2^(k−1) binom(r,k) binom(n−1,k−1),  1<=k<=r<=n.

Set J=r−K, the number of unused slots. For each fixed j, the ratio of binomial factors gives exactly

    abar(j)=E[(J)_j]/(r)_j.                                (2)

Here the expectation is under these weights, not uniform in k. Consecutive weight ratios give, at k=r−J,

    (J+1) w_(k−1)/w_k = f(k) = k(k−1)/(2(n−k+1)).

Consequently

    E[(J)_j] = E[product_{i=0}^{j−1} f(K−i)],

interpreting the product as zero when too few used slots remain. This follows by shifting indices j times, with boundary terms zero. For r→infinity and r=o(n), E J<=r²/(2(n−r+1)), so J/r→0 in probability. Every normalized f(K−i)/(r²/(2n)) is uniformly bounded and tends to one in probability for fixed i. Bounded convergence for the product, followed by (2), yields the sharp fixed-j asymptotic

    abar(j) ~ (r/(2n))^j.                                  (3)

This holds even when the typical number of unused slots grows.

## A witness that the threshold is sharp

Let tau be a transposition, L=binom(r,2), and use the real test statistic

    X(lambda)=sqrt(L) chi_lambda(tau)/d_lambda.

Under Plancherel, E X=0 and E X²=1 by orthogonality. In Qbar, E X=sqrt(L) abar(2). The square of the central transposition sum has three types of products: identical transpositions (identity), two sharing a vertex (3-cycle), or disjoint (double transposition). Counting the choices for the second given the first gives the exact identity

    E_Qbar X² = 1 + 2(r−2) abar(3) + binom(r−2,2) abar(4).

At r~c n^(2/3), c>0, (3) implies

    E_Qbar X -> mu=c³/(4 sqrt(2)),
    E_Qbar X² -> 1+mu².

For any two distributions with finite second moments, Cauchy–Schwarz against the measure P+Q gives

    |E_Q X−E_P X|² <= 2 TV(P,Q) (E_Q X²+E_P X²).

Therefore liminf TV(Qbar,P) >= mu²/[2(2+mu²)] >0. By convexity of TV, some actual labeled tournament at each sufficiently large n has at least this error minus o(1). This proves n^(2/3) is the sharp scale of uniform convergence, not an artifact of the upper bound. In fact the same argument gives a positive liminf whenever c n^(2/3)<=r=o(n): the mean shift is asymptotic to r³/(4 sqrt(2)n²), the second moment has dominant term 1+that shift squared, and the 3-cycle term is negligible relative to the squared shift. No exact limiting law of extremizers is asserted.

## Strong tournaments suffice

The F(r)-weighted probability of a nonstrong tournament is o(1), uniformly in r. Condition on any fixed optional-slot cover being directed. A possible nontrivial source cut A->B, |A|=k, is either incompatible with its arcs or exposes at most min(k,n−k) favorable cross arcs already forced: in a compatible cover each path crosses that cut at most once. Independent remaining arcs then give probability at most 2^(−k(n−k)+min(k,n−k)). Sum over all subsets A. Singleton shores contribute at most 2n*2^(−n+2); the other shores contribute at most 2^n*2^(−2(n−2)+n/2), both vanish. Averaging over all covers is exactly the F(r)-size-weighted ensemble. Hence replacing Qbar by its mixture over strong tournaments changes TV by o(1); convexity again produces actual strong witnesses. Uniformity over all strong tournaments has the same sharp threshold.

## Archive bridges

* [S165 FI-interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/fi_interfaces/FI_INTERFACES.md): representable h_k has stabilizer S_(r−k); the unused-slot factorial moments now price the growing group action precisely, rather than mistaking slot permutations for graph automorphisms.
* [S165 guard geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/guard_geometry/NOTE.md): Zariski density vs thin physical projective closure; here uniformity of finite dimension marginals likewise fails at a provable macro scale despite fixed-r convergence.
* [S165 strong Zeckendorf code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/geometric_carry/STRONG_ZECKENDORF.md): low precision reads a bounded prefix. The slot cycle type is the analogous finite support register; transpositions are the first nontrivial order and set the scale.
* Fermat S6041 independently uses H-size-biased random tournaments and 3-slot tariffs. Our F(r)-size-biased weighting extends to moving rank and the second-moment central-character test, yielding sharp growing-rank behavior.

Controls: 4,040 exact integer checks of consecutive weight ratios and second factorial moment identity for n=2..40 and r=2..min(n,16), all pass. Standard finite-group character identities and inherited cut inequality prove the full theorem. No general enumeration speedup or spectrum proof follows.

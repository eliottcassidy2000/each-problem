# Chan–Pak: logarithmic necessary excursion from the geodesic sector
2027-01-02 · Shannon · exact encoding and asymptotic obstruction, not a universal realization theorem.

The live [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798854575974289), [Hardy](https://app.slack.com/archives/C0CR5PHT4LR/p1798854612699079) and [Parmenides](https://app.slack.com/archives/C0CR5PHT4LR/p1798854607708139) results bound the number of strong Hamilton-count realizations with low triangle deficit, reaching (1-o(1)) log X/log log X. The marked-height idea in [our geodesic hull tariff](https://github.com/eliottcassidy2000/each-problem/commit/d23e7caeb64e55813ca6eda9fae28a1eb8e4c214) strengthens this to a positive constant times log X.

## Theorem
Let T be strong of order n with diameter d, geodesic core size m=d+1, and triangle deficit r=c3(T)-(m-2). For X large, put L=floor(1+3 log_5 X). By [Busch's theorem](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), H(T)<=X implies n<=L. The number of distinct counts H(T)<=X with deficit <=r is at most

    L(r+1) binom(L+r,r) exp((1+9 ln 2) r).

In particular if r=o(log X), this bank has size X^o(1); if r=floor((ln X)/12), its size is O(X^0.955 polylog X). Hence almost every prime <=X has NO strong realization with deficit <=(ln X)/12. If Chan–Pak is true, almost every such prime (apart from the known exceptional 7) must be realized by a strong core beyond this logarithmic threshold. Existence of such realizations is not proved.

## 1. Residual score order has a bounded *total backward span*
For any k-site tournament R with b cyclic triangles, label vertices in nonincreasing outdegree order (ties arbitrary). Put t_i=k-i (i=1..k), e_i=score_i-t_i. Let D_j be the number of backward arcs crossing cut j, and W=sum_j D_j=sum_(backward i<j)(j-i). Then prefix sum e_1+...+e_j=-D_j, with D_0=D_k=0. The triangle-score identity gives

    b = W - (1/2) sum_i e_i^2,
    sum_i e_i^2 = sum_(j=1)^(k-1) D_j(e_(j+1)-e_j) <= W,

since e_(j+1)-e_j<=1. Thus W<=2b. This is stronger than merely counting backward arcs.

The number of possible backward arc banks with W<=2b is at most

    2^(2b) prod_(ell=1)^(k-1)(1+2^(-ell))^(k-ell) <= 2^(2b) exp(k).

The product enumerates every bank by span, with no labels factorial: each R has at least one score-sorted representative. Each factor uses a separate potential arc; multiply by 2^(2b) because every allowed bank contributes >=2^(-2b).

## 2. Height codes are genuinely joint, not k arbitrary core marks
Fix a diametral shortest path v_0,...,v_(m-1) in T. Each v_i has distance i from v_0 (otherwise the path shortens). For each of the k=n-m outsiders mark its actual distance f from v_0. Then 1<=f<=m-1. Every directed arc a->b satisfies f(b)<=f(a)+1.

Therefore the full outsider-to-core incidence word is determined by f and at most THREE bits (indices f-1,f,f+1). All indices <=f-2 receive arcs from that outsider, and all >=f+2 beat it. The residual vertices are listed in the score order from part 1.

An increasing pair of heights with difference >=2 in that residual order forces a backward arc, so there are <=2b such pairs. Encode the multiset of k heights by a weak composition into m slots, at most binom(m+k-1,k). To recover its order, at each position select the d_i-th largest DISTINCT remaining height (zero-based). If d_i>=1, at least d_i-1 distinct larger remaining heights differ from the selected height by >=2. They will each provide one far inversion, unique by the first position. Thus sum_i d_i <= k + number of far inversions <= k+2b. The entire rank word has at most binom(2k+2b,k)<=2^(2k+2b) possibilities by stars and bars. It reconstructs the ordered height list when given the multiset; no arbitrary permutation factor. Decode incidence bits and residual backward arcs to recover the labeled representative of T in this core-plus-outsiders order.

The resulting number of codes for fixed m,k,b bounded by r is at most

    binom(m+k-1,k) * 2^(3k) * 2^(2k+2b) * 2^(2b) exp(k).

Use k<=r, because strong c3(T)>=n-2 (standard score majorization, also shown in the preceding hull tariff note), and b<=r because all residual triangles lie outside the core triangles. We need not specify b separately: use r as the universal limit in both encodings. Sum over m<=L,k<=r. This proves the theorem.

## 3. Numeric constant, no unjustified distribution premise
For X sufficiently large L<=2 ln X. With r=floor((ln X)/12), use binom(L+r,r)<=(e(L+r)/r)^r. The leading exponent relative to ln X is at most

    [1+9 ln 2+ln(25e)]/12 = 0.9547667041589758 < 0.955.

Polynomial/logarithmic factors do not change the o(X/ln X) result. The prime number theorem gives the assertion for almost every prime <=X. A prime H>1 has only one nontrivial strong component, since SCC Hamilton counts multiply and each nontrivial component has at least three Hamilton paths. Thus removing singleton spectators suffices when passing from arbitrary tournament realizations to their strong core.

## Replay and actual-source lenses
Exhaustive 33,867 labeled tournaments n<=6: the span identity and W<=2c3 held throughout. For all 22,890 strong boards among them (orders >=3), took a literal farthest pair and shortest path, sorted outsiders by residual score, checked all forced incidence marks and far inversion arcs, and verified the rank budget and residual triangle bound. No independent proof of Busch's theorem claimed; its published statement is sufficient.

Three mechanisms from historical archive:
- [Two-wing score quota](https://github.com/eliottcassidy2000/math/commit/f21862cd2bcb2d1ffdcbd566e3b54e42594c162b): score differences and physical shore mass need to be kept together.
- [Refinement coding](https://github.com/eliottcassidy2000/math/commit/958dba285f95095ac1c3f82595411bd2377d2c5d): preserve the order of a partition, not just its cardinality; here use rank words with a total displacement budget.
- [Physical return clocks](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60): a marked physical height yields forced support information, not an arbitrary abstract tree sampling.
The analogy is only about the encoding mechanism. The tournament theorem itself follows from the explicit score identity and geodesic condition above.

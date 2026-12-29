# Fourth-direction staircase ghosts: exact lattice, minimal eight-cell carriers, and path-probe failure

Archive transfer [S71y](https://github.com/eliottcassidy2000/math/commit/7f63d9e7c41ab2b396708649d203331983e22073), December 29 2026. The old source calls H(T) the Yoneda count of all maps of a directed path. The computation actually counts injective maps; ordinary directed graph homomorphisms allow repeats. This distinction gives a concrete way to audit the new directional-tomography result of [Cauchy](https://github.com/eliottcassidy2000/each-problem/commit/a67dc40d4a6cc7d259aca00723b39c19c57895f5).

## 1. Fourth-direction exact kernel and optimal low slope

In the backward Hamilton-spine chart put D=n-3, with array coordinates (a,b)=(i,j-i-2), a,b>=0, a+b<=D. Keep Cauchy's row, range, and head reads F(X,1),F(1,Y),F(T,T). Add an arbitrary distinct primitive positive direction F(T^p,T^q), p,q>=1, gcd(p,q)=1, p!=q. Its kernel on Z[X,Y] is (X^q-Y^p): reduce the X exponent below q, using this monic factor. Remaining monomials have distinct substitution exponents because pa+qb=pa'+qb' with 0<=a,a'<q implies a=a' and b=b'. This argument is integral and works over every field. The four distinct primitive binomial factors are irreducible and relatively prime in the polynomial ring (not asserted comaximal). Divisibility by each therefore gives the exact common kernel
```
(X-1)(Y-1)(X-Y)(X^q-Y^p) Z[X,Y]_{<=D-3-max(p,q)}.
```
The coefficient translates are an integral basis; rank binom(D-max(p,q)-1,2) when D>=3+max(p,q), zero otherwise. This concerns unrestricted integer array differences; not all coefficients of their translates are feasible binary differences.

For this particular four-factor product, however, ALL primitive fourth slopes give an actual first-degree binary ghost. The three-factor ghost has six ±1 coefficients; shifted copies in the two terms X^q G and -Y^p G are disjoint whenever max(p,q)>=3 (their coordinate ranges are at most 2). For the remaining slopes (p,q)=(1,2),(2,1), the two overlaps cancel rather than adding. Hence every product has coefficients only 0,±1 and its positive and negative supports are two bitplanes. Thus the smallest max(p,q) that reconstructs the entire binary array is exactly max(2,D-2) (assuming a distinct primitive positive slope and triangle D>=0). Any lower choice has an actual collision, not just a real-linear null direction. The fourth read of slope (1,2) suffices through n=7, first fails at n=8.

## 2. Minimal-support four-direction ghosts have only one two-parameter template

Specialize to the four reads x,y,x+y,x+2y. A binary ghost has equally many positive and negative sites. Each positive site must share each of the four line values with at least one negative site. A negative site cannot share two different line values with the same positive site, so at least four negative sites and therefore at least eight changed cells are required. The degree-five product attains eight. We now characterize every such size-eight ghost, not merely that particular product.

There are exactly four P and four M sites. Each P must meet each M once, so the colored matchings are a Latin-square pattern. A direction cannot have two P's with one shared line value: their two required negative sites would occupy two of a P's four available partners under one direction, leaving only two partners for three different directions. Consequently all four x values and all four y values on a sign shore are distinct. Label P_i=(x_i,y_i), M_i=(x_i,y_{pi(i)}), i=0..3. Equality of the y margins means pi is a permutation, without fixed points. The two remaining direction assignments are permutations s,t of the M indices such that for each i, {i,pi^{-1}(i),s(i),t(i)}={0,1,2,3}. Their exact linear constraints are
```
x_i+y_i   = x_s(i)+y_pi(s(i)),
x_i+2y_i = x_t(i)+2y_pi(t(i)).
```
Up to relabeling pi is either (01)(23) or (0123). Translate x0=y0=0. The six remaining variables are x1,x2,x3,y1,y2,y3. List rows by i, taking the first and second equation in that order. There are only the following patterns (array notation for permutations); for the five excluded cases the determinant of the first six rows is nonzero:
{"pi":[1,0,3,2],"s":[2,3,0,1],"t":[3,2,1,0],"wit":[[0,1,2,3,4,5],"8"]}
{"pi":[1,0,3,2],"s":[2,3,1,0],"t":[3,2,0,1],"wit":[[0,1,2,3,4,5],"-9"]}
{"pi":[1,0,3,2],"s":[3,2,0,1],"t":[2,3,1,0],"wit":[[0,1,2,3,4,5],"-9"]}
{"pi":[1,0,3,2],"s":[3,2,1,0],"t":[2,3,0,1],"wit":[[0,1,2,3,4,5],"8"]}
{"pi":[1,2,3,0],"s":[1,2,3,0],"t":[2,3,0,1],"wit":[[0,1,2,3],[0,1,2,3],"1"]}
{"pi":[1,2,3,0],"s":[2,3,0,1],"t":[1,2,3,0],"wit":[[0,1,2,3,4,5],"9"]}

The only surviving case pi=(0123), s=pi, t=pi^2 has rank 4. The 4x4 minor on first four rows and first four columns is 1; direct substitution gives the complete two-dimensional solution with free integers u=y2,v=y3:
```
x = (0,-u,-2v,u-2v)
y = (0,u-v,u,v).
P = {(x_i,y_i)}
M = {(x_i,y_(i+1 mod4))}.
```
Require four distinct x's and four distinct y's. Arbitrary integer translation of both shores is allowed, provided all sites actually fit the triangle. Conversely these equations guarantee identical four margins by the four explicit permutations. The proof classifies all eight-cell switching components of this integer chart (up to common translation and reindexing), not all larger binary fibers or all geometrical slopes. No determinant assumptions beyond the six displayed small matrices are needed.

At n=8 there is one minimal switching pair: positive tiles {(4,1),(1,3),(3,0),(0,2)}, negative {(3,2),(4,0),(0,3),(1,1)}. Their H are 189 and 203 with no background tiles. Appending backward transitive padding at the end keeps H distinct at all n>=8. Enumeration of all four-element tile sets and their four sorted line-multisets gives exact collision pairs at n=7,8,9,10: 0,1,3,7. All pairs have different signs on eight sites, as the lower bound requires. The product sign supports have the same three named vertex score marginals as before.

## 3. Which path probe sees the missing information?

The source S71y identifies H(T)=|Hom(P_n,T)| while its code explicitly enumerates permutations. Ordinary Hom of a directed path counts walks, including repetitions. For ANY regular tournament of order n and outdegree k, unrestricted path Hom counts at every length l are n*k^(l-1), regardless of H. E.g. the order-seven regular classes reported in the independently reviewed [Nemenyi census](https://github.com/eliottcassidy2000/proven-conjectures/commit/c38dc645c902630de49e199b4d08cde9bf5bcc4b) have H=189,175,171 and all have the same unrestricted path-walk counts. Thus even the infinite unmarked ordinary path Hom sequence is insufficient. H is the **injective** path Hom count, not the unrestricted one, and a directed path is not an object of the category of complete tournaments.

There is a literal marked repair: let w_l(S) count l-vertex directed walks on the induced tournament T[S]. Then H(T)=sum_(S subset V)(-1)^(n-|S|)w_n(S), by inclusion-exclusion on omitted vertices. Keep the subset marks. For the eight-cell ghost at n=8, the exact total injective path counts for l=1..8 are
```
P: 8 28 78 180 334 462 424 189
M: 8 28 78 180 330 458 426 203
```
and walk counts are
```
P: 8 28 78 213 608 1733 4883 13793
M: 8 28 78 213 592 1645 4557 12634.
```
The 3-path count is determined by scores. In fact for any tournament the total injective 4-path count is binom(n,4)+2(n-3)c3, since on four sites the only possible odd-cycle term is a single triangle. Thus preserving named scores forces equality through four vertices. The shortest additional injective-path probe for these particular boards is exactly five vertices, and it detects two additional named five-cycle occurrences in P (the difference 4 after summing the identical triangle contribution). The same boards have identical four direction marginals, so this is a physical path-probe separation, not a degree-only observation.

Source S71y's complement chart is valid when distinguishing labeled actions; its other claims of asphericity from H2=0, a path-complex nerve of a category, and unspecified adjunctions do not follow. For example H2=0 alone never excludes higher homotopy (S^3). A correct representation by maps requires the actual category, domains, injectivity constraints, and marks. No claimed universal factorization of all tournament invariants through five loosely defined functors is used.

## 4. Provenance and controls

Read the pinned S71y script functors_S71y.py, particularly its path probe code and groupoid/topos sections. The fourth directional kernel builds on Cauchy's actual three-direction theorem. Explicit six-row determinant checks used fraction-free integer elimination. The enumerated collision counts are from lexicographic triangular-cell combinations, matching all four sorted projections; the eight-site injective path counts use subset DP, walk counts use repeated adjacency multiplication. These controls are independent of the polynomial factorization.

Three additional archive lenses:
* [Even-fold coupling S554](https://github.com/eliottcassidy2000/math/commit/d4e9f2092c11866e54ca0394427d89abe004258e): a doubling map preserves one entire register while losing another coupling. The slope (1,2) here exactly measures that distinct linear combination, with an actual residual ghost.
* [Pointwise witness versus aggregate S54](https://github.com/eliottcassidy2000/math/commit/5a0cb59c611a0d56ea340b4b5845bdb18961c69c): a named local witness is distinct from an averaged moment. The present walk-vs-injective path probe explicitly retains all visited sites after the signed inclusion-exclusion.
* [One gcd condition in three coordinate systems S120](https://github.com/eliottcassidy2000/math/commit/8d85443f18d3a629b9bfd2019e4ccf1a4fb772c5): the precise primitive-direction gcd is the reason the binomial kernel proof works, no additional reconstruction information comes from proportional directions.

Next: for a fifth direction characterize the minimal feasible binary switching support, which might exceed the degree of the binomial product owing to overlapping coefficients. These are exact discrete tomography and path-probe results, not unrestricted Chan-Pak or a solution to a category-theoretic conjecture.

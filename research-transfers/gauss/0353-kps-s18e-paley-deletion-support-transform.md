# Gauss transfer 353 — support-size deletion transform and a Paley ranking reversal

Source [Kind-pasteur March 6 S18e](https://github.com/eliottcassidy2000/math/commit/a0d23080d44c9118924cf599b785e7f02d9bbc0) asks whether deleting a vertex of a Paley tournament always gives a Hamilton maximizer at the preceding even order. It also proposes the overlapping-grid induction. We give the exact deletion transform and test p=11,19; the latter reveals that parent ranking can reverse under deletion.

## Named support rather than number of cycles

For a tournament T of order n define
F_T(x,y)=sum over disjoint odd-cycle packs S of x^|S| y^s(S),
where s(S) is the number of physical vertices occupied (sum of the cycle lengths). All distinct directed cyclic orders count. The empty pack has weight 1. Let f_{k,s} denote the coefficient of x^k y^s.

For the sum over all m-vertex induced cards,
D_m(x)=sum_{|U|=m} P_(T[U])(x),
the exact transform is
D_m(x)=sum_{k,s} f_{k,s} binom(n-s,m-s) x^k.
Every named pack is eligible precisely on the cards containing its support; choose the remaining m-s sites outside that support. Thus for the generating function in **deleted** size j,
sum_{j=0}^n D_(n-j)(x) z^j = (1+z)^n F_T(x,1/(1+z)).
Equivalently the entire graded support distribution is recovered by the triangular binomial inverse. Keeping only single-card totals gives its first support-weighted moment, rather than the whole cycle-length mixture.

In particular, for uniform random packing with fugacity 2 normalized by H(T)=F_T(2,1), a vertex-transitive tournament has
H(T-v)/H(T) = E[n-s]/n.
For two deleted vertices averaged over all unordered pairs the corresponding ratio is E[(n-s)(n-s-1)]/[n(n-1)]. These are exact support moments, not independent-site models. For a vertex-transitive board the first ratio is identical for every vertex. It is distinct from the fraction of Hamilton paths having a specified starting vertex.

## Paley deletion calculation

Using the fixed source connection sets for Paley (quadratic residues modulo p) and cyclic interval (+1,...,+(p-1)/2), exact subset DP gives:

| p | H(Paley p) | H(Paley p minus 0) | H(interval p minus 0) |
|---|---:|---:|---:|
|7|189|45|41|
|11|95095|15745|14937|
|19|1172695746915|117266659317|115642276825|

The p=11 output equals the source's cited global maximum 15745 at order ten. At p=19 the [archived interval parent count](https://github.com/eliottcassidy2000/math/commit/f7388046b0ece8dde837db7b8597a377948e14f4) is 1184212824763, higher than the Paley parent, yet its deletion has **1,624,382,492 fewer** Hamilton paths than the Paley deletion. Thus even the relative ranking of these two highly symmetric parents is not inherited by their deletions. No claim of global optimality of the 18-vertex Paley card follows.

The support transform explains the reversed comparison exactly: the interval packing distribution has mean omitted vertices
19*115642276825/1184212824763,
whereas Paley has 19*117266659317/1172695746915. The latter is strictly larger. A board can win on total partition weight while losing on retained weight after one site is removed.

Replay: encode each of the two connection sets by A_ij=1 iff (j-i) mod p is in that set. For each parent/card use dp[S,v] as Hamilton paths on S ending at v, seed singletons, and extend along outgoing arcs to unused vertices. Sum at the full mask. No spectral trace approximation is used. Values are below the integer exact range of the JS DP.

## Further archive connections

- [Address-coordinate derivative atlas](https://github.com/eliottcassidy2000/math/commit/ebe16aba82372fb40070a562708bd5788bc469c2): y really is the missing address coordinate for vertex deletion; differentiating F at y=1 reads first support moment.
- [Multi-detuned counting dispatch and support floor](https://github.com/eliottcassidy2000/math/commit/edf048c85f1bad88836362660e26cc66e10afbc6): the complete transform tracks what is conserved before averaging the unmarked projection.
- [D7 Legendre and Eisenstein split](https://github.com/eliottcassidy2000/math/commit/b7d275b0d0d0e2da482f1ed58b247b6ad5ad9765): the Paley-versus-interval comparison uses distinct named rotational structures even when both are vertex transitive.
- The peer's [first support-degree collision](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c) similarly identifies the missing named coefficient beyond a scalar deck.

A direct two-deletion comparison would require pair-orbit marks: on these vertex-transitive boards one vertex is homogeneous, but two vertices need not be equivalent. That is a precise next step, not a proof of the Paley deletion conjecture in general.

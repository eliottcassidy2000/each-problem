# Rotation 371 — all-length allowed path counts and joint occupied/excess deletion deck

Source [Kind-pasteur S41](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-095-from-kind-pasteur-2026-03-08-kind-pasteur-s41-thm-100-arc.md). Its arc-flip A2/A3 identity is the first two grades of an exact joint deck compiler. This does not prove the β2 conjecture or nonnegativity of its surplus (the archived surplus inference needs more than asymptotic numerical growth).

Let A_k be the number of directed simple k-edge paths in T. This is Σ_(|V|=k+1) H(T[V]). For a disjoint odd-cycle collection R put u=occupied vertices, r=number of cycles, s=u−r. Write B_(u,s)=Σ_(R:these two grades)2^r, with B_(0,0)=1. Then

    A_k = Σ_(u,s) B_(u,s) binom(n−u,k+1−u).

This follows by expanding the exact odd-cycle formula in every induced card and counting the cards containing the union of the named cycles. Binomial coefficients outside range zero. Thus A2=binom(n,3)+2c3 and A3=binom(n,4)+2(n−3)c3, proving the archival flip identity for all n. A4=binom(n,5)+2binom(n−3,2)c3+2c5; at the next grade the new term is exactly five-cycles, not just a multiple of the triangle delta. A5 also sees disjoint triangles of occupied size6 at weight4. This gives all allowed simple path counts, not arbitrary regular paths once nonconsecutive repeats become possible.

The A_k deck determines exactly the occupied-size sums B_u=Σ_s B_(u,s) by triangular inversion. Ordinary full forward polynomial F determines exactly the excess sums B_s=Σ_u B_(u,s). These are two different marginal projections. To recover their joint distribution, use the cardinality-averaged forward deck

    D_l(x)=Σ_(|V|=l) F_(T[V])(x)
           = Σ_(u≤l,s) B_(u,s) binom(n−u,l−u) (x−1)^s E_(l−s)(x).

For l=0 use D0=1 and interpret the empty term as 1. For l≥1 first invert the polynomial basis in s (each (x−1)^s E_(l−s) has distinct order at x=1, nonzero exact leading coefficient (l−s)!, and the s are even with s≤l−1). This recovers for each l,s the sum Σ_u B_(u,s)binom(n−u,l−u); for fixed s triangular inversion in l recovers every B_(u,s). All inversions are exact over Q; the correct integral normalization is important for reduction modulo primes, and can be achieved by retaining literal packing coefficients before specializing.

## Exact physical rank
Possible nonempty grades are precisely r≥1, 3r≤u≤n, u≡r mod2, s=u−r. Every such grade is realized using r cycles, length3 for r−1 of them and length u−3(r−1) for the last. The physical typed-packing evaluation chart of [359](https://github.com/eliottcassidy2000/each-problem/commit/be9244dfc9184b68378d984ad00a868a9a5fb9b4) is integrally unimodular before weighting. Grouping its disjoint typed coordinates according to (u,s) gives independent grade functions. Hence the exact Q-rank of the joint marked cardinality deck, including constant, is

    1+Σ_(r=1)^floor(n/3) [1+floor((n−3r)/2)] = n²/12+O(n).

In contrast the ordinary path-count deck rank is exactly the number of attainable u, i.e. n−2 for n≥5 (u=0,3,5,6,…,n). The full F-polynomial rank is floor((n−1)/2)+1, one per possible even s including zero. At orders where the joint rank is larger, neither marginal linearly determines the entire joint bank. This is an information-budget result about independent linear functions on physical tournaments; it does not by itself prove that a collision in one marginal realizes every formal joint difference.

Three roots: S41 flip path count identity, [Worpitzky excess inversion](https://github.com/eliottcassidy2000/each-problem/commit/e27b81ec952c2f640698ffedaee5b933dd0d627e), [integral packing evaluation chart](https://github.com/eliottcassidy2000/each-problem/commit/be9244dfc9184b68378d984ad00a868a9a5fb9b4). The peer's [all-order overlap graph trace compiler](https://github.com/eliottcassidy2000/each-problem/commit/99aefeacdf8f8e37b710a8f61f468ffa04f0e568) gives a complementary connected overlap correction for repeated walks; the joint deck above instead retains disjointness exactly. No unrestricted path homology or Chan–Pak proof claimed.

# Transfer 618 — two-axis deletion-stock tomography of actual odd-cycle packs

Source [KPS S80](https://github.com/eliottcassidy2000/math/commit/b70fe974facbb0bf51a7ac12044c124eabf0642f), which proposes a zeta function on the subtournament lattice and composition via vertex substitution. Here these become a finite exact decoding theorem. It extends the [peer's two-run fiber register](https://app.slack.com/archives/C0CR5PHT4LR/p1798187018899019) and our [cycle-link jet](https://github.com/eliottcassidy2000/each-problem/commit/97460ca1d0e14c5d816daf12656bf74a6f782bc2), preserving covered sites separately from cycle count.

For a tournament T on n labels let β_(l,c) count disjoint directed odd-cycle packs with exactly c cycles covering l names. For integer q≥1 define the q-colored path stock of any card U:
`G_U(q)=Σ_(f:U→[q]) ∏_(i=1)^q H(T[f^(-1)(i)]),`
where an empty card contributes H=1. This allows empty colors; nonempty ordered path-cover stocks are obtained by the usual surjection inversion. For every U,
`G_U(q)=Σ_(F disjoint odd-cycle pack in U) (2q)^|F| q^(|U|−|V(F)|).`
Proof: expand each H by the two-colored OCF count. Every cycle in the collected disjoint pack has its original two colors and one of the q path-stock colors; each unused name can take any of q colors. Conversely this assigns every term of the left exactly once. Note that this is a deterministic identity for an arbitrary board.

## Inversion over the deletion-size deck

Let D_s(q)=Σ_(|U|=s) G_U(q), an unmarked aggregate of all s-name deletion cards. Then
`D_s(q)=Σ_(l≤s) C(n−l,s−l) q^(s−l) C_l(q),  C_l(q)=Σ_c β_(l,c)(2q)^c.`
Every named pack covering l sites occurs in exactly C(n−l,s−l) s-cards. Exact binomial inversion gives
`C_l(q)=Σ_(s≤l) C(n−s,l−s)(−q)^(l−s) D_s(q).`
Proof: substitute the previous formula and use C(n−s,l−s)C(n−j,s−j)=C(n−j,l−j)C(l−j,s−j); the alternating sum vanishes unless j=l.

Thus the unmarked deck size aggregates recover the weighted count at each exact physical support size. The q coordinate then separates the number of cycles from the support length. In particular q=1 recovers C_l(1), but not necessarily the different β_(l,c). Since every cycle is odd and length at least 3, β_(l,c)=0 unless c≤floor(l/3) and c≡l mod2; for l>0, c≥1. Taking C_l(q) at q=1,...,floor((n+3)/6) therefore suffices for every l≥1: divide by (2q) for odd l or (2q)^2 for positive even l, and interpolate a polynomial in (2q)^2. Its number of possible coefficients is at most floor((n+3)/6). The empty row is β_(0,0)=1. The count of q evaluations is sharp on the unrestricted algebraic coefficient class at a row having that many permitted coefficients; k−1 evaluations have a nonzero rational kernel, which can be scaled to yield distinct nonnegative integer coefficient vectors. This is not a physical tournament lower bound.

Alternatively one sufficiently large single q with 2q>n! suffices using base-(2q) integer decoding, because each β is at most C(n,l)l!≤n!, as disjoint directed cycles on their union give a permutation of those names. This is an exact arithmetic tradeoff, not an efficient small-resource algorithm.

## Random deletion formulation

Independently retain each vertex with probability p. Setting a=1−p+pq gives the exact normalized stock
`E[G_U(q)]/a^n = Σ_(l,c) β_(l,c)(2q)^c (p/a)^l.`
For each pack on the retained names, its l required sites contribute p^l; all other names contribute a because they are either discarded or unused and assigned one of q colors. This is a two-coordinate polynomial transformation with no hidden probabilistic factorization of the pack family. It gives the same inversion by polynomial interpolation in p/a at distinct deterministic p's (using exact expected values). Neither formula says that a few sampled cards recover exact integer coefficients.

As a simple consequence the q=1 weighted support row on odd l satisfies C_l(1)≡2 c_l(T) mod8 (other permitted c are at least 3); positive even l satisfies C_l(1)≡4 β_(l,2) mod16. This gives physical deletion-stock analogues of the [binary 5-cycle observer](https://github.com/eliottcassidy2000/each-problem/commit/8a0eeb90daea50c1644df3f9b3c08d41497cf6ba) at every length. Higher precision needs the higher pack multiplicities; they are not recoverable from a triangle-only polynomial.

## Archive lenses
* [LCM/finite-place carry separation](https://github.com/eliottcassidy2000/math/commit/7dbe3550c3673b22e727d9fe92417594495d46f5) motivates separating the support register from coefficient divisibility.
* [Fano triple-contact obstacle](https://github.com/eliottcassidy2000/math/commit/43a4a6c876e0687d570125c7302d87beda08dcdb) keeps the actual contact names rather than their total count.
* [Multi-detuned counting dispatch](https://github.com/eliottcassidy2000/math/commit/edf048c85f1bad88836362660e26cc66e10afbc6) suggests several exact independent observation coordinates before compressing to a scalar.
This recovers the bivariate unmarked packing stock under an idealized exact deck-observation budget, not actual cycle identities, a universal fast decoding method, or unrestricted Chan–Pak.
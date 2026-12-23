# S291: exact stopping rules for finite marked context carriers

[Pinned S291 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/SYNTHESIS.md).

Suppose a specified physical construction language has an r-coordinate linear carrier, a terminal row h and fixed letter matrices M_a. The statement concerns a common legal alphabet; for a guarded language include a finite guard in the carrier and an explicit legality read if the guard is independently known to admit that realization. It makes no assertion that an arbitrary physical guard has a finite linear model.

Put L_j equal to the span of hM_(a_k)…M_(a_1) for words of length k≤j. Then L_(j+1) is obtained by adjoining every L_j M_a. A single equality L_(j+1)=L_j proves equality forever. Two packets agree under all continuations iff their difference is annihilated by that terminal module.

* Over a field, if h is nonzero, length at most r−1 suffices for any distinguishable pair. Each strictly increasing layer adds a dimension and the initial rank is one. At most r selected scalar experiments suffice; take a row basis.
* Over ℤ/m for m>1, use prime powers separately. At modulus p^e the module of rows has at most er composition factors, so a nonzero read stabilizes by layer er−1. If the read vanishes, no experiment at that prime power is needed. By CRT a global separating word is found by length at most max_(p^e||m)(er−1), not by summing depth across primes. This bound is for detecting word distinctions, not for resolving unrestricted integral packets.

The field bound is sharp even for nonnegative integer transfer rules: take the one-letter matrix with entries M_(i,i+1)=1 and all others zero, terminal row e₁, and packets whose difference is the last standard basis column. They agree through length r−2 and differ at r−1. This is an abstract linear example, not a claim that these exact shifts are tournament moves.

A row basis over ℚ need not stay a basis after reduction. This is why the S280 chronological chart can read every integer packet exactly but lose a named residue direction; merely copying the rational stopping rule to every prime would omit that distinction. For a concrete tournament application compute the actual generated rows and retain the integral or local annihilator. The result gives a terminating observer test once the carrier is supplied, not an all-order construction of a bounded carrier or an absolute target selector.

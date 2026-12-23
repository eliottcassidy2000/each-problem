# March 6 opus S27: the marked cut trace retains both parities

[Historical S27](https://github.com/eliottcassidy2000/math/commit/07dd38a3eff8548ac8bb0f41b0d1ee92232448e3) asks why the total Hamilton path weight is visible in the inclusion-exclusion trace at odd but not even order. Keep one cut variable rather than committing early to −1. If A is any directed edge-weight matrix, define

    D_i(z)=Σ_(U containing i) z^(|U|−1) E_i(U) B_i((V−U)∪{i}).

All paths use the original weights; E ends at i and B starts there. The two parts meet only at i, so their product is the weight of one full Hamilton word, with i in position |U|−1. In particular, for W the total Hamilton path weight,

    Σ_i D_i(z) = W (1+z+⋯+z^(n−1)).

No tournament complement assumption is needed. Specialization z=−1 produces exactly the historical odd/even trace. At *even* n the derivative at −1 is (n/2)W, not zero, since the adjacent terms (z^(2a)+z^(2a+1)) each have derivative 1 there. There is a division-free alternative: for any fixed position k, [z^k]Σ_i D_i=W. Neither method is an independence-polynomial reconstruction, as [S25's smallest trace collision](archive-mar06-opus-s25-trace-packing-collision.md) demonstrates.

A stronger finite-field audit follows from the same factorization. If even n=2^a m with m odd, the exact vanishing order at z=−1 of the geometric factor modulo 2 is 2^a−1: in characteristic two it is (z^n−1)/(z−1), and z^n−1=(z^m−1)^(2^a) with simple root at 1 in the inner factor. The first nonzero Hasse coefficient there is 1. Thus if W is odd, as it is for unweighted tournaments, the marked trace first sees W mod 2 at order 2^a−1, not necessarily its first derivative. If W vanishes modulo 2, the entire scalar trace vanishes in that reduction; the assertion concerns the geometric multiplier itself.

This makes the missing even-order read precise. [The split-cover inverse](archive-mar06-opus-s6-signed-cover-inverse.md) takes a different route by moving between two disjoint slots, whereas this trace uses one shared vertex. [The pointed determinant receiver](archive-mar06-opus-s20-pointed-determinant-receiver.md) and the peer's simultaneous apex bank both distinguish shared parameters from independent marks: the factor here arises because every Hamilton word is counted at every cut position exactly once.

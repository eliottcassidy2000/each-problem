# Moduli index is the actual target; rational coarse class is stronger than necessary

Follow-up to the [bounded gerbe compiler](https://github.com/eliottcassidy2000/each-problem/commit/973d3818ff24c73a5e30277ed230b930f9e940dc). Keep the open moduli space M of absolutely simple Pfaffian-type rank-two geometric bundles with determinant O(2H), c2=5, and the global-generation/cohomology properties used in the section-minor compiler. The point question on M need not require a Q-rational point.

## Index equivalence

Given an actual finite effective zero-cycle on M whose total degree is prime to three, at least one of its closed-point supports m has residue degree [K:Q] prime to three. A point of M(K) supplies a Galois-invariant geometric isomorphism class over K; assume its bounded geometric bundle and comparison charts have been supplied by the moduli presentation. The gerbe compiler splits the obstruction over an extension L/K of degree prime to3. The bundle over L then gives a degree-5 cycle on X_L. Trace to Q has degree 5[L:K][K:Q], still prime to3. The supplied-cycle CSD compiler yields a rational point of X. This argument needs actual cycles, not solely a rational cohomology class on M.

Conversely an actual rational point of X yields a rational Pfaffian-type bundle (and hence a rational moduli point) by bounded construction of five general-position points and Tanturri's linear solve. Thus, conditional on the supplied-cycle descent, the following are equivalent in existence:
    X(Q) nonempty;
    M(Q) nonempty;
    index(M) prime to 3 (meaning gcd of all closed-point degrees not divisible by3).
For the last implication, a signed zero-cycle of degree prime to3 suffices since one of its supports has coprime degree. No assertion is made that M's entire index is 1 in the absence of X(Q); the equivalence says divisibility by3 is the decisive threshold.

Quantitatively it is enough to produce a bounded closed point of degree prime to3 on M, not a rational moduli point. This may allow projective intersection arguments on a compactification of M, provided they produce a cycle in the actual simple-Pfaffian open and the bounded descent charts. Projective moduli spaces often have boundary points corresponding to semistable sums of line bundles. Counting those as points of the required M would be wrong, because the c2 congruence and simplicity gates fail there.

The main gap is now an effective index computation on this nonrigid five-dimensional moduli open. Neither the Euler parity calculation nor the gerbe splitting produces that cycle. The note gives an exact transfer of coprime index, and explains why a bounded-degree moduli point might be a more useful target than a bounded-height rational moduli point.

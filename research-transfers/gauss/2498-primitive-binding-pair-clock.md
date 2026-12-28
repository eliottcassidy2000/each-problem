# Transfer 2498 — binding pairs on their primitive two-runner clock

Source: mac-mini S50 (2026-06-22), https://github.com/eliottcassidy2000/math/commit/1ddf33f6eba22de134cf5113447421bb91a79f1e. The archived Lean theorem assumes a primitive denominator-q phase. Its arithmetic conclusion is valid, but a global optimum need not have that denominator. Here is a direct stronger finite register.

Let S be a finite set of distinct positive integer speeds, f(t)=min_{s∈S}||st|| and M=max f. At a local maximum with height h in (0,1/2), there are active opposite slopes: otherwise all active sawtooths have the same sign and a sufficiently small step raises every active value; inactive functions have positive slack. Pick two such speeds s,r. Write g=gcd(s,r), u=s/g, v=r/g and D=u+v. Then (s+r)t is integral and h=j/D for an integer 1≤j<D/2, since st and rt have opposite residues, and t=k/(gD) implies st=uk/D. The converse is a list of candidate crossings, not necessarily maxima.

**Primitive binding filter.** At height 1/q, q≥3, the pair can bind iff q divides D (strictly stronger than q dividing s+r). Necessity follows from reduced height. Sufficiency for this pair alone follows from gcd(u,D)=1. Precisely the two signs produce the 2g distinct phase candidates
t=(a+qℓ)/(qg), 0≤ℓ<g, where a∈{1,…,q−1} is either ±u^{-1} modulo q.
Indeed u is a unit modulo q; then utg≡±1/q and vtg≡∓1/q. A candidate is a maximum-height witness iff every other runner passes, and is a *local* maximum then since opposing slopes immediately decrease the minimum. Global equality still requires an upper bound. The global maximum is in the union of reduced pair grids, with 1/2 separately admitted. Consequently its positive distance from 1/q, whenever unequal, is at least min_{pairs} Δ_q(D), where
Δ_q(D)=1/(D) when q|D, and min(D mod q,q−D mod q)/(qD) otherwise, also including |1/2−1/q|. The bound is valid even when one of the neighboring heights is inadmissible; discarding inadmissible heights only strengthens it.

For q=14, s=14,r=28 satisfy the raw divisibility but D=3; they cannot bind at height 1/14. s=15,r=27 have g=3,D=14 and do bind at six phase candidates, not just the primitive 14-grid. This is the same distinction between absolute center and residue in Hadamard's complementary-cut sibling profiles: dividing out the common physical factor is a necessary step before comparing actual compatible values. No uniform LRC14 result.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/97cff02d7dc01d85f2d0a3446bfce543b80f6593 — cross-determinant witness locking: strip the common divisor before treating a congruence as a height condition
- https://github.com/eliottcassidy2000/math/commit/2a5aa98ff5692805ef5c0fc2b474ac8d32e0f84f — alpha tuple enumerations: scalar mass is constrained by a physical integer profile
- https://github.com/eliottcassidy2000/math/commit/238407235c92c2f815cbef8f6c726f5456e7f3dc — unlabeling diagnostics: the reduced height clock discards the lift index, which must be retained for the full board

Integer replay checked 27220 pair / threshold combinations, s<r≤60 and 3≤q≤18 (excluding q>2D), by enumerating k=0,…,s+r−1 and testing q·min(sk mod(s+r),s+r−sk mod(s+r))=s+r against the predicted 2g or zero.

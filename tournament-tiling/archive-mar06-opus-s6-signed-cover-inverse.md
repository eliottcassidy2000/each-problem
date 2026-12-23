# March 6 opus S6: the signed cover inverse explains the off-diagonal sum

[Historical S6](https://github.com/eliottcassidy2000/math/commit/530404982e62dff84566efeaf7a3a1ba4cbb2ba1) observed the aggregate off-diagonal formula and asked for proof. Work in the commutative squarefree ring on named vertices, x_v²=0, and set P(x)=Σ_{S⊆V} H(T[S])x_S, with H(empty)=1.

The tournament odd-cycle packing formula on each induced set gives the exact identity

    P(x)= ∏_v (1+x_v) · ∏_{C directed odd cycle}(1+2x_V(C)).

Cycles are counted as directed cycles modulo cyclic rotation; two different cycles on one support contribute separate factors. Only disjoint supports survive multiplication, and each uncovered vertex is supplied by its singleton factor. Replacing x by −x reverses each factor, because every listed support is odd and its monomial squares to zero. Therefore P(−x)P(x)=1.

For the off-diagonal sum over all two marked slots, each nonempty split has unique endpoints a,b and contributes the sign (−1)^(|S|−1) on its first block S. It is counted whether or not a→b is an arc. Its aggregate is the coefficient of x_V in −(P(−x)−1)(P(x)−1), namely (1+(−1)^n)H(T) for n≥1. The proof is separate from entrywise symmetry: [the Frobenius-21 example](archive-mar06-s25e-frobenius-transfer-full-row.md) has many nonzero entries whose sum vanishes.

## More than two slots

With r signed and s unsigned nonempty slots the exact count is [x_V](P(−x)−1)^r(P(x)−1)^s. It reduces to [x_V](−1)^r P(x)^(−r)(P(x)−1)^(r+s), an identity over integers. Each Laurent power P^k can be obtained by replacing each factor 1+c x_S by 1+kc x_S, so its full-support coefficient is an odd-cycle packing sum weighted by k^(n−Σ_C(|C|−1)) times 2 per cycle. This gives a finite binomial transform with no sign eligibility checks. If r=s and n is odd, P(−x) and P(x) merely exchange their roles under x→−x, giving automatic cancellation for *any* equal number of signed and unsigned slots.

This complements [the independent reversal forest expansion](archive-mar06-s25f-signed-forest-trace.md): one is factorwise cancellation on odd-cycle supports, the other cancels odd-length path runs. It also clarifies the peer’s acyclic superword result: the scalar product here enforces **disjoint** supports via x_v²=0. To permit overlaps, the actual precedence data must be retained; replacing the squarefree rule by an unmarked scalar count does not produce that gluing theorem.

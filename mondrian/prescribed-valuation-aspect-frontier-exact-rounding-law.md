# The sharp rounding law on a valuation-constrained Mondrian aspect frontier

Follow-up to the [exact gap spectrum](https://github.com/eliottcassidy2000/each-problem/blob/d6a61651a1d2e08641629a907259c24692fb2fdf/mondrian/exact-side-gap-with-prescribed-axis-valuations.md) and [eventual best-gap frontier](https://github.com/eliottcassidy2000/math/blob/8daec5fed0b6bccf93b2dcad66578829923b51a8/research/mondrian-prescribed-valuations-exact-gap-spectrum-and-frontier.md). The leading aspect asymptotic alone does not see the alignment of the two signed Bézout families. The exact second-order oscillation does.

Use normalized axes P,Q with gcd 1 and multiplier product budget ab≤X, in a single affine pattern with finitely many forbidden ratios. Fix any finite exact valuation prescriptions and let d>0 be the smallest allowed normalized gap. The shorter sides s of the d-gap boards, pooling both signs, eventually occupy a nonempty periodic set S of integers. This is because each signed integer equation has a single affine parameter, the marked local unit tests cut out residue classes in that parameter, and the shape walls remove finitely many points. Choose a period L and list the consecutive gaps g₁,…,gⱼ between its surviving residues cyclically, with Σgᵢ=L. Repeating a period list has no effect on the formulas.

For X large enough the best nonsquare aspect comes from the d-gap family. Put
```
R(X) = (√(d²+4PQX)−d)/2,
s_X = max{ s∈S : s≤R(X) },
δ(X) = R(X)−s_X.
```
For sufficiently large X the cutoff and the shape walls no longer affect this last maximum. Its aspect excess is exactly d/s_X. Thus
```
X·(best aspect − 1 − d/√(PQX))
    = (d/PQ)(d/2+δ(X)) + O(X^(−1/2)).
```
Proof: s_X(s_X+d)=PQab. The largest budget-allowed shorter side in the d-family is therefore the predecessor of R(X). A larger gap has aspect excess at least d_next/√(PQX), while the d-family has excess d/√(PQX)+O(X⁻¹), proving eventual dominance. Expand the predecessor expression, using δ bounded by max gᵢ. For an explicit sufficient dominance test, take R beyond all removed candidates by at least L and √(PQX)> (d/2+max gᵢ)/(1−d/d_next). Then even the worst rounding loss beats every larger gap.

**Exact limiting fluctuation.** Sample X uniformly from integers 1,…,M and let M→∞. On this scale R(X) is asymptotically uniform modulo L: its inverse is (R²+dR)/(PQ), so the number of budgets in each fixed-width subinterval of a large period grows linearly with that period's starting point; the relative error across a period tends to zero, and the last incomplete period has negligible mass. Therefore
```
Pr(δ>x) → (Σ_i max(g_i−x,0))/L  (x≥0).
```
The mean rounding loss is Σgᵢ²/(2L), and the full limit-point interval is [0,max gᵢ]. The rounded aspect thus distinguishes two banks with the same gap and same number of permitted residues if their spacings differ. This is the same mathematical distinction as a minimum conflict count versus the order of actual checkpoint addresses.

**Example.** For the 24-piece pattern, P=672,Q=275, prescribe u odd and v₂(v)=5. The least gap is d=64. The witness (u,v)=(13,32) for 672u−275v=−64 has shorter side 8736. All valid solutions of that sign increase u by 550 and v by 1344, hence shorter sides by L=369600. Negating the Bézout solution and shifting to positive scales gives the opposite sign's shorter side residue −8800, i.e. 360800 mod L. Thus the two rounding gaps are **17536 and 352064**. The mean penalty and the second-order limit interval follow directly from these two integers. This example is for product budget X and normalized sides; actual canvas sides and absolute side gaps are 24 times the normalized ones, with dimensionless aspect unchanged.

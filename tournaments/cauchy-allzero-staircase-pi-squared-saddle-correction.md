# Next saddle correction for the all-zero staircase: the pi-squared boundary cost

Follow-up to [sharp linear-scale asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/fca183da4e905ab4f7c272af374c6e14d1180cc3) and Ramanujan's sharper gap-composition proof in [the research thread](https://app.slack.com/archives/C0CR5PHT4LR/p1798629488633409), with Parmenides's independent [first sublinear correction](https://github.com/eliottcassidy2000/each-problem/commit/4d59d78521e22d4fc10047a6d621baf07c1107fc). The cheap valid-lane constraint Ramanujan proposes is correct: avoiding a common run for the two occurrences of each unselected label eliminates every forbidden matched forward contact without creating other constraints. We use it to go one further scale.

Write H_k for the two-shore tournament with matched backward arcs as in the parent theorem, and w_a=(a+1)(r−a+1), 0≤a≤r. Let N=k−r and h_N denote the complete homogeneous polynomial of all these r+1 weights. For the count H_(k,r) using exactly r backward arcs,
   r! h_N(w) (1−2/(r+2))^N ≤ H_(k,r) ≤ r! h_N(w)
for r≥1, as follows. For a selected subset and its traversal order, an unselected label in gap a has w_a paired run choices. At most min(a+1,r−a+1) choices assign both to the same run. Removing those choices retains at least the indicated factor, independently for each unselected label; every resulting run has valid seam because the only forbidden forward contact is a matched pair within a run. Summing over all subsets is exactly the homogeneous gap sum. For r∼2k/log k the logarithmic error is O(N/r)=O(log k), negligible even on k/log² k.

**Uniform coefficient theorem.** As r∼2k/log k, W=max w_a,
   log h_N(w) = N log W + 2r − π²r²/(4N) + o(r²/N).
Thus the previously computed +2r term is followed by a negative quadratic saddle cost.

Proof: normalize v_a=w_a/W. Put q=1−ε and Z(q)=∏_a(1−qv_a)^−1. For r even, v_a=1−x_a² where x_a=(2a−r)/(r+2); for r odd divide this expression by 1−1/(r+2)². In the region ε∼(r/N)², the latter change affects log Z by O(1/(rε))=o(1). On either half of the symmetric grid the integrand is monotone, so sum/integral discrepancies in log Z are O(log(1/ε)+1). The integral is explicit:
   ∫₀¹ −log[ε+(1−ε)x²] dx
      = 2−2√(ε/(1−ε)) arctan√((1−ε)/ε)
      = 2−π√ε+O(ε).
The slight r+2 vs r grid normalization costs O(1). Hence
   log Z(q)=2r−πr√ε+O(rε+log(1/ε)+1).
At ε*=(πr/(2N))² the error is o(r²/N). The coefficient upper bound h_N(v)≤q^−N Z(q) gives the stated upper asymptotic.

For a matching lower bound, omit one maximizing weight v=1. Let S be a sum of independent geometric occupancies with parameters qv_a of the remaining sites, and Z_− the product excluding that factor. Filling remaining slots at the omitted maximizing site gives the exact identity
   h_N(v)=Z_−(q) E[q^−S · 1_{S≤N}].
Use ε=ε*(1+δ), with δ=(r/N)^(1/2)→0. The mean is rπ/(2√ε)+O(r+1/ε) by integrating the geometric mean qv/(1−qv) on the same grid and bounding the endpoint error O(1/ε); removing the maximizer changes it by only O(1/ε). The variance similarly is O(r ε^−3/2+ε^−2) by integrating (ε+x²)^−2. Since r/N~2/log k, these estimates imply E S lies strictly between (1−δ)N and N with margins of order δN, and std(S)=o(δN). Chebyshev thus supplies Pr((1−δ)N≤S≤N)=1−o(1). On that event q^−S≥q^−((1−δ)N). Also log Z_− differs from log Z by only O(log(1/ε)). The lower bound is consequently
   log h_N(v) ≥ 2r−πr√ε+Nε+o(r²/N)
              =2r−π²r²/(4N)+o(r²/N),
matching the upper. No local central limit theorem or coefficient-fit extrapolation is used. Parity of r changes at most the stated grid error.

## Optimizing the marked break count

Let U=k/W₀(k/2), where W₀ is the positive Lambert W branch. Stirling and W=(r+2)²/4+O(1) change the log by O(log k+N/r), negligible at k/log² k. The leading saddle for u=r/2, with the +2r term included, maximizes
   f(u)=2k log u−2u log(u/2)+2u,
at u=U since U log(U/2)=k. Its value is f(U)=2k(log k−log W₀(k/2)−1)+2U.

The coarse bound in the parent theorem already forces every maximizing r to satisfy r∼2k/log k: its strictly concave majorant drops by order k at any fixed relative departure from that saddle, whereas the explicit lower construction loses only o(k). Uniformly for maximizing r, r/(2U)→1 and the coefficient theorem holds. Thus the negative correction π²r²/(4(k−r)) differs from its value at r=2U by o(k/log² k). Upper bound by f(U); lower bound by nearest integer r to 2U, whose effect on f is negligible by its displayed second derivative. Summing over r costs at most log(k+1), still negligible. We obtain
   log H_k =
     2k(log k−log W₀(k/2)−1)
     +2k/W₀(k/2)
     −π² k/W₀(k/2)²
     +o(k/log² k).
Replacing the third term by −π²k/[W₀(k/2)(W₀(k/2)−2)] is equivalent at this precision. The π² correction is the actual finite-capacity boundary occupancy penalty, not a fitted numerical echo. The next scale beyond k/log² k is not established.

Three archive lenses: [delayed renewal poles](https://github.com/eliottcassidy2000/math/commit/078ac6b72c7efe8d933c3ee9cbf0f86696bf76e022) motivates omitting a named maximum to fill the remaining slots; [growing run-type Stirling penalties](https://github.com/eliottcassidy2000/math/commit/6bfc2eec030429b81f5575ef438b17dfc91eca8f) price the actual gaps rather than an exponential overcount; [finite bins before limit](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) motivates explicit grid integral control. Euclid's [power-sum saddle](https://github.com/eliottcassidy2000/each-problem/commit/5e17b4558dfe745e02f6bc6930dc5ee7dc8cd6d7) provides a parallel, but here the geometric occupancy law is exactly the selected-break gap polynomial. This is a fixed staircase Hamilton asymptotic, not unrestricted maximization.

# Exact run-type entropy tradeoff for Collatz with a positive density of 00 and 111 defects

Extend [Hadamard's 3.116703... sparse-defect height theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798502558502819) and [Euler's density-zero extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798502582777109) to every nonnegative defect density. No assumption of iid bits or uniform substring law.

For a binary word length L with k ones, let x=k/L, u=#00/L, v=#111/L (overlapping occurrences counted). Set z=1−x, r=z−u, d=2x−1+u−v, b=d+v. Define
F(x,u,v)=z h(r/z)+r h(d/r)+b h(v/b)
with h the binary entropy in nats, on the feasible region r≥0, 0≤d≤r, u,v≥0, 0≤x≤1. A zero perspective term has value zero. This is concave, being a sum of entropy perspectives with affine parameters.

**Exact entropy fence.** For any sequence of injective positive shortcut-orbit prefixes of length n with maximal height M≤n^beta, the limiting empirical densities u,v of 00 and 111 along any subsequence satisfy
beta F(alpha,u,v) ≥ log 2, alpha=log 2/log 3.
In particular if delta bounds the total defect density along that subsequence, the necessary condition is beta max_{u+v≤delta}F(alpha,u,v)≥log2. This is a continuum quantitative restriction; the prior zero-defect-density result is its endpoint.

Proof: a word with zL zeros has rL+O(1) zero runs, since every extra zero in a run contributes one 00. The one-run count differs from the zero-run count by at most one. Let dL+O(1) be the number of one-runs of length≥2. The excess one-bits over the baseline one per run and a second per long run is exactly vL. Therefore the one-run counts satisfy the stated affine d formula. The word is reconstructed by:
1. choosing the positive composition of zL into its zero-run lengths (binomial coefficient),
2. choosing which one-runs are long (binomial coefficient),
3. distributing the vL additional ones among the long runs (weak compositions),
4. choosing beginning and ending run types, at most four cases.
The log of the number of words of this type is at most L F(x,u,v)+o(L), uniform over types by elementary binomial entropy and continuity at boundaries. There are only polynomially many types. Take L=ceil(log2(M+1)), distinct initial values imply distinct length-L words by dyadic pinning. The empirical mean odd density of overlapping words is alpha+o(1), by the exact clock recurrence and [uniform finite reciprocal correction](https://github.com/eliottcassidy2000/each-problem/commit/f49bb385953a2f98d0150c3b5fd488b35626de95). Each interior 00 and 111 occurrence is counted L−1 or L−2 times respectively, with O(L²) boundary loss; hence the mean type tends to the actual prefix defect densities. Entropy conditioning on the three integer type counts, followed by concavity, yields log(n−L+1)≤O(log L)+L F(alpha+o(1),u+o(1),v+o(1))+o(L). Divide by log n. QED.

At u=v=0, F=(1−alpha)h((2alpha−1)/(1−alpha))=0.222397554369..., giving beta≥3.116703250296... exactly as in Hadamard/Euler. At the iid pair u=(1−alpha)^2,v=alpha³, F=h(alpha), giving the ordinary exponent 1.0526808586...; thus the formula naturally joins the two regimes, rather than just a discontinuous stronger bound for no defects.

Some numerical inversions (approximate, from the concave one-dimensional optimization along u+v=delta; the exact inequality above is the theorem):
beta=1.25 requires delta approximately ≥0.15535;
beta=1.5 requires delta approximately ≥0.08532;
beta=2 requires delta approximately ≥0.03163;
beta=2.5 requires delta approximately ≥0.01078;
beta=3 requires delta approximately ≥0.001176.
The observed optimum along these boundary slices has the majority of the defect budget in 111, e.g. beta=2 gives u≈.00441,v≈.02722. This is an entropy-budget statement, not a claim about defect frequencies on an actual integer orbit.

## Closed small-defect expansion
Put B=2alpha−1 and C=2−3alpha. The entropy simplifies to
F=(1−alpha)log(1−alpha)+b log b−u log u−v log v−2d log d−(r−d)log(r−d).
For u,v>0, derivatives are log[b(r−d)^2/(u d²)] and log[d²/(v(r−d))]. The optimal use of a small total budget delta therefore satisfies
u/v=(C/B)^3+O(delta), u/delta→0.06422183926...
and, writing A0=C²/B, A1=B²/C,
max_{u+v≤delta}F = F(alpha,0,0)+delta log(1/delta)+delta(1+log(A0+A1))+O(delta²).
The linear coefficient is 0.61944139116... . This follows by Taylor expansion of the smooth terms plus the exact binary optimization of −u log u−v log v+u log A0+v log A1 on a fixed total. It gives a genuinely quantitative fee for the two distinct bad local patterns.

By uniform reciprocal correction log x_j=log x_0+d_j+O(1), the corresponding height exponent is also a lower bound on the multiplicative-clock range divided by log n for a fixed start. Still missing is any dynamical upper bound on growth or defect density that contradicts this entire feasible region. No ordinary Collatz convergence is claimed.

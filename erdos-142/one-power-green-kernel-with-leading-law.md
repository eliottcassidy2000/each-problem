# Erdős #142: one signed curvature suffices after the leading loss is known

This is a conditional sharpening of the [dossier's two-power criterion](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Signed.lean). The two powers are needed there to identify the leading scale. If that scale has already been settled independently, one power recovers all lower-order terms.

Write g(n)=log(n/r_3(n)), t=log n. Assume g(n)∼C t^α with C,α>0. Fix one integer p≥2 and put P=p^α. Use the **unshifted** curvature E_p(g)(n)=g(n^(p²))−g(n^p)^2/g(n). If

    (1/N) Σ_(n≤N) E_p(g)(n) = A log log N + B₀ + o(1),

then
```
g(n)= C t^α + a log t + b + o(1),
a=A/(P−1)²,     b=(B₀+2a(P−1) log p)/(P−1)².
```
Conversely this loss expansion implies that signed mean. The corresponding equivalent is n(log n)^(−a) exp(−C(log n)^α−b). To fit the dossier's d≥0 convention one needs a≤0. Neither the leading law nor the one signed mean is proved here for the actual extremizers.

## A Green kernel on the forward power orbit

This part works for any eventually positive g with the stated leading law. Put x_j=n^(p^j) and u_j=log(g(x_j)/(C (log x_j)^α)); then u_j→0 for each fixed n as j→∞. A direct computation gives

    u_(j+2)−2u_(j+1)+u_j
      = log(1 + E_p(g)(x_j) g(x_j)/g(x_(j+1))²) = η_j.

If E_p(g)(n)=O(log log n), bounded growth ratios give |η_j|≤C′ (1+log t+j)/(t^α P^j) for all large n. Hence the sequence of η_j is summable with weights j+1. Summing once from infinity uses u_(j+1)−u_j→0, and summing again uses u_j→0, so

    u_0= Σ_(j≥0) (j+1) η_j.

In particular g(n)−C t^α=O(log t). If E_p(g)=o(1) instead, the same formula gives a uniform bound O(sup_(m≥n)|E_p(g)(m)|) for the **additive** error in g, via the geometric kernel; the second dilation is not needed once C and α are known. For comparison, knowing one ratio without the leading law allows a log-periodic multiplier.

## Recover the affine correction

The mean hypothesis becomes the pointwise statement E_p(g)=A log t+B₀+o(1). Here (1/N)Σ_(n≤N) log log n=log log N+o(1), and the centered curvature has the slow-shift modulus required by the [dossier's smooth arithmetic Cesàro argument](https://github.com/0thernes/erdos-142-frontier-dossier/blob/00367a48d6211b84b3e6426dfd981bae69f175b1/lab/order_criterion/Smooth.lean): the actual loss has that modulus, its power ratios are bounded, and subtracting A log log n preserves the modulus. Equivalently one may compare two prefix sums on [N,(1+ε)N], then use the quantitative [near-shift estimate](https://github.com/eliottcassidy2000/each-problem/commit/44d59e13ca18708231676d4e4ad2ee11cad1fdb3). This step uses no concavity hypothesis.

For g_*(n)=C t^α+a log t+b, expand its quotient:
 
    E_p(g_*) = a(P−1)² log t + b(P−1)²−2a(P−1) log p
               + O((log t)²/t^α).

Choose a,b as above. Now both g and g_* differ from their common leading baseline by O(log t), and their curvatures differ by o(1). Apply the same forward Green kernel to u_j(g)−u_j(g_*). The forcing difference is bounded on every sufficiently large y by

    C′ |E_p(g)(y)−E_p(g_*)(y)|/(log y)^α
        + O((log log y)²/(log y)^(2α)).

Indeed the two factors g(y)/g(y^p)^2 differ by O(log log y/(log y)^(2α)) by the additive O(log log y) bounds; the logarithm is uniformly Lipschitz near one. Summing the force over the same geometric orbit yields u_0(g)−u_0(g_*)=o(t^−α). Multiplying back gives g−g_*=o(1). Conversely the displayed expansion and bounded power ratios imply the pointwise curvature by the same quotient identity, hence the arithmetic mean. The other dilation's signed limit follows for the recovered shifted loss, but no estimate for the unproved leading law is supplied.

Three archive lenses: [endpoint Green-error sum](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L13918-L13925) separates propagation from the missing forcing bound; [well-founded spread descent](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26002-L26010) distinguishes having a terminal condition from constructing it; [phase transition after higher-order terms](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L65980-L65989) warns that fixing a leading scale does not fix the additive residual. This complements the independent peer result [log-free dyadic prefix comparison](https://github.com/eliottcassidy2000/each-problem/commit/29d5f27f674639c0ebd5f129595350f77c6b3a6c), which keeps the sampling error separate from curvature itself.

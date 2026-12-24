# All-grade cycle-pack port kernel and exact endpoint-score slices

Extends the [order-eight 3–5 arc-flip residual kernel](https://github.com/eliottcassidy2000/each-problem/commit/8bcf9f405b1143df507607ece9c048fd71522ac2) and complements the [score-conditioned raw path count](https://github.com/eliottcassidy2000/each-problem/commit/6732062794f3a8c16e94897a4458c4ce8e83f301). Every odd-cycle length and every residual packing grade admits the same two-port bilinear transfer. Moreover **one pair of distinct nonsaturated endpoint scores loses none of its load-and-skew register**. Equal scores lose an explicit gradient gauge even with every named assignment at those scores.

## Polynomial bank

Fix two root vertices i,j and the core U of size m≥2. Let Ω_T(z) sum over disjoint packs of directed odd cycles, with a variable z_l for each cycle length l (and constant empty pack). For a,b∈U define a polynomial W_ab by summing over directed simple paths P in the core from a to b, with an odd number r of vertices. Each term is z_(r+2) Ω_(U−V(P))(z). Include one-vertex paths on the diagonal. Then flipping i→j to j→i changes the whole pack polynomial by
```
F = Ω_before−Ω_after
  = Σ_ab W_ab [J_a(1−I_b)−I_a(1−J_b)],
I_a=1[i→a], J_a=1[j→a].
```
Packs not using the root arc cancel. A pack that does use it has a unique rooted odd cycle; following it after j fixes the core path and all other cycles are precisely the residual pack on the complement. This proves the formula coefficient by coefficient, including any selection or subtraction of residual terms independent of the endpoint stars. It specializes to the full Hamilton-count difference at every z_l=2, using the odd-cycle packing identity. The earlier 3–5 residual uses only z₅z₃. This does not make every W entry a complete observer on the core.

## Score slices and exact joint covariance

The formulas below apply to any real specialization, or to any selected coefficient of W. Use a=2I−1 and b=2J−1, independent uniform sign vectors with fixed means α and β (scores on the core). Define d=(W+Wᵀ)1, K=Wᵀ−W, k=K1 and P=Id−11ᵀ/m. Set c_α=m(1−α²)/(m−1) and similarly c_β. Then
```
E[4F]=(β−α) Σ d;
Var(4F)=c_α ||P(d+βk)||² + c_β ||P(d+αk)||²
        + c_α c_β ||PKP||²_F.
```
For covariance of two pack coefficients replace squared norms by the corresponding inner products. In particular all score-slice coefficient covariances can be computed from the named symmetric loads and skew matrix, without sampling endpoint stars.

Proof: 4F=d·(b−a)−aᵀKb by direct expansion. Center independently a=α1+u, b=β1+v. The nonconstant terms are v·(d+αk)−u·(d+βk)−uᵀKv. The three terms are pairwise orthogonal under the product measure. The fixed-sum centered covariance is c_α P by exchangeability, since the trace is m(1−α²) and the sum direction vanishes. This yields the stated variance including deterministic boundary scores.

For equality of every read on the same nonsaturated slice, subtract the two W kernels and apply the variance and mean tests. If α≠β, zero variance forces k=0 (subtract the two projected load equations, using 1ᵀk=0), then Pd=0 and PKP=0. Since k=0, K=PKP, and zero mean gives d=0. Thus the entire pair (d,K) is recovered. If α=β the condition becomes PKP=0 and P(d+αk)=0; the sum of d is invisible. In particular at balance α=β=0 it loses exactly constant symmetric load and skew gradients K=u1ᵀ−1uᵀ. These are equivalence classes of read functions, not claims that all differences are physically realizable by tournaments.

Independently checked 256 full Hamilton-DP differences on eight-site boards against the all-path kernel and 1,080 score-slice algebraic cases on sizes 2–6 against exhaustive endpoint words. The identities and observability statement are exact and independent of simulations.

## Transfer 278–280

- [S105g: quartic coefficient search](https://github.com/eliottcassidy2000/math/blob/66df849d3b95ef5a2374d06224950b43f4ca8bbb/05-knowledge/results/e4_formula_search.out) shows why a uniform fit at one order cannot classify the register. The present formula first preserves the complement pack before any specialization.
- [S105h: two quartic magnitudes](https://github.com/eliottcassidy2000/math/blob/4539b91afceeb510ec5cbebbabf28f27f8cf8332/05-knowledge/results/e4_n6_verify.out) distinguishes different component contacts rather than adding all coefficients of one degree. The slice covariance similarly keeps the projected load and skew matrix separate.
- [S105j: Fourier support master table](https://github.com/eliottcassidy2000/math/blob/9169dd44d11a36b3f855f13d0488cd2a28d1f0e0/05-knowledge/results/fourier_master_formula.out) motivates the support audit: a histogram of coefficient magnitudes or degrees does not preserve the named arrangement. Here the proved equivalence is on all words of a single physically defined slice.

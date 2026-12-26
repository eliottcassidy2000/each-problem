# Complex Gamma tilting closes the relative pinned-heat seventh-moment regime

**Scope.** Formal interval-module Hamilton heat, with bounded complementary internal weights (fixed tournaments or mixed pins). For a real first-return claim, internal weights are deterministic or algebraic mixed-pin weights with uniformly bounded first two derivatives near the return, and the intermodule weights are p=(1+z)/2,q=(1−z)/2. This is not physical backward dynamics or an absolute Chan–Pak theorem.

Use the [exact odd-bundle contraction and quintet coefficient](https://github.com/eliottcassidy2000/each-problem/blob/9a4fecca9604d463280179d78a21a7c599c7cbae/chan-pak/pinned-module-heat-even-cancellation-and-quintet-pole-correction.md). This extends the [fifth-moment relative law](https://github.com/eliottcassidy2000/each-problem/commit/8c22940895d1061b0cf224e47c15c1c2397645fb) and the [peer Gamma approach](https://app.slack.com/archives/C0CR5PHT4LR/p1798326365466699). The new step is to move the Gamma ray to the **complex** rate of the leading linear fluctuation, not to estimate that fluctuation in absolute value.

Let M_s=Σ b_i^s/n^(s−1), J=M_3, K=M_5, and assume M_7=o(1). For a bounded complex pole coordinate w use activities a_S=λ(S)(w/n)^(|S|−1). Let T=Σ_|S|=3 a_S, Q=Σ_|S|=5 a_S, I=Σ_(ordered intersecting triples S,U) a_S a_U, and V=Q−I/2. The intersection sum includes S=U. The exact factorial-corrected multiplier is

    E Z(wn/G) = exp(T + V + 2T²/n) (1+o(1)),    G~Gamma(n+1,1),

where Z(w) is the disjoint-bundle sum before the factorial correction. Uniformity is on bounded w and compact parameter families with bounded weights. Thus the same law holds relatively at each of the two leading poles and at w=1 for the actual mean at z=0. M_7=o(1) allows equal blocks of size o(n^(5/6)), or a single o(n^(6/7)) module among singletons. It can allow J much larger than √n.

## 1. The complex gas, separately by module

For one module of size b, the gas has an analytic log bounded by Cb on |w|≤c n/b, uniformly for a sufficiently small fixed c. Here is a direct deletion-ratio proof. For U an induced set of allowed sites write Z_U/Z_(U−v)=1+Σ_(S∋v) a_S Z_(U−S)/Z_(U−v). The sum of |a_S|e^|S| over bundles incident to v is at most δ, for an arbitrarily small absolute δ when c is small: bound λ by |S|! C^|S| and sum the convergent size series. Induct on |U|. The ratio under the sum is a product of at most |S|−1 inverse one-site deletion ratios; the inductive bound |ratio−1|≤δ implies its modulus ≤e^|S|. Thus each deletion ratio lies within δ of 1 and has a bounded analytic logarithm. Summing over the b deletions gives the claim.

Rescaling w marks the deficit |S|−1, and oddness permits only even deficits. The second and fourth log coefficients are exactly T and V: the first overlap term subtracts the ordered intersecting pairs, including repetitions, by half. Cauchy on each module's disk bounds the remaining degrees at bounded w by O(b(b/n)^6). Summing the log, not the original gas, gives

    log Z(w)=T(w)+V(w)+O(M_7).

Here T is homogeneous of degree two in w and V of degree four. The constants obey |T|=O(J), |V|=O(K); for overlaps in module i just bound a site load by O((b_i/n)^2). These bounds also hold after scaling w by any bounded factor. With probability weights b_i/n and variable X_i=(b_i/n)², the moments are J=n EX, K=n EX², M_7=n EX³. Consequently J³/n²≤M_7 and JK/n≤M_7, the latter by positive covariance of X and X². Also K²/n≤(J/n)M_7 by Cauchy. In particular J=o(n^(2/3)) and K=o(√n).

## 2. Rotate the Gamma ray

The falling-factorial correction is exact because E[(n/G)^d]=n^d(n−d)!/n! for each occurring deficit d≤n−1. Let a=2T, κ=1+a/n, and write g=n s in the original Gamma integral. Its integrand is e^(−g)g^n Z(wn/g). The apparent pole at zero cancels since all deficits are ≤n−1. It is a polynomial times e^(−g), so rotate the ray from the positive real axis to κ⁻¹ times that axis; on the connecting large arc Re g stays a positive multiple of |g|. Substitute g=G/κ on the rotated ray. This gives the exact identity

    E Z(wn/G) = e^a κ^(−n−1) E[ Z(w/s)·exp(a(s−1)) ],
    s=(G/n)/κ.

The expectation on the right again uses a **real positive** Gamma(n+1,1). On Y=G/n∈[1/2,2], s lies in a compact complex annulus and

    log Z(w/s)+a(s−1)−(T+V)
        = O(M_7 + J|s−1|² + K|s−1|).

The linear term of T/s² cancels exactly. Write t=Y−1. The deterministic displacement |s−Y|=O(J/n) contributes O(J³/n²+KJ/n)=o(1). The remaining bound is O(Jt²+K|t|) on the central annulus. The elementary Gamma Chernoff bound gives P(|t|>u)≤C exp(−c n u²) there (with harmless O(1/n) centering). Integrating this bound shows E[(Jt²+K|t|) exp(C(Jt²+K|t|));Y∈[1/2,2]]=O(J/n+K/√n)=o(1), since J=o(n) and K=o(√n). Hence the central expectation is e^(T+V)(1+o(1)) even when e^(T+V) has small modulus.

For completeness the exterior part of the **rotated** expectation is exponentially small relative to that scale. Take the absolute value termwise in the gas polynomial. Multiplying the real Gamma density by |exp(a(s−1))| changes its rate to 1−Re(a/(nκ))=1−O(J/n), and its leading scalar cost by at most exp(O(J)). For d≤n/4, each monomial has the shifted shape n−d+1 at this rate, so the region Y outside [1/2,2] has exp(−Ω(n)) of its mass. The sum of these full absolute integrals is at most exp(O(J)) by (n−d)!/n!≤(e/n)^d and the absolute bundle bound at a fixed tilt. For d>n/4, insert a factor 2^d in the same full absolute majorant and then charge 2^(−n/4). This also gives exp(−Ω(n)+O(J)). The same deficit split bounds the original larger-radius pole remainder exponentially, uniformly relative to the corrected leading envelope. Finally

    log[e^a κ^(−n−1)] = a²/(2n) + O(J/n+J³/n²) = 2T²/n+o(1).

This proves the displayed relative formula. For one real Gamma scale, using only a modulus estimate of the original oscillatory integral would lose an exponential in J²/n at exactly the range handled by the rotated ray.

## 3. Return window and a genuinely nonzero Gaussian correction

At a pole w(z) in the upper half-plane put D(z)=T+V+2T²/n, and write D_0 for the same correction at z=0,w=1. The first real return is within O(1/n) of the unique local envelope center `z_c` solving

    −n log |w(z_c)| + Re D(z_c) − D_0 = 0.

Indeed its derivative is Θ(n), since the correction and its first derivative are O(J+K+J²/n)=o(n), while (log|w|)'<0. Outside a finite neighborhood the full-noise coefficient bound on a strictly larger disk and an exp(O(J)) multiplier give exponential exclusion. Inside it, the envelope bounds the earliest root from below. A bounded 1/n window to the right contains a positive crest because the phase derivative is n(arg w)' plus O(J+K+J²/n), and (arg w)'>0. Increase the fixed offset until the amplitude exceeds the actual mean, then use continuity. Slowly shifting centers avoid throwing away n(z_c−z_*)², which can grow in this regime.

For equal transitive modules of size b∼c n^(3/4) (with a smaller final module), J∼c²√n and T/√n→(z²−1)c² w²/3. Therefore the new factor tends to exp(2(z²−1)²c⁴w⁴/9), not generically 1. It also affects the comparison mean, where it equals exp(2c⁴/9). This Gaussian term is independent of which overlapping triple pairs were removed: their separate tariff is V. Beyond M_7=o(1), the next question is whether a **nonlinear** complex Gamma saddle can retain seventh-order clusters without expanding the centering error in absolute value.

Archive lenses: [the four filtered Mondrian graphs](https://github.com/eliottcassidy2000/math/commit/4c942afd9ed5833f5ced034c7524e7048f5bb862) suggest accounting for each module on its own radius; [adaptive phase mixing](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) is a contrast where absolute averaging pays an information tariff; [the tail shape-completion ledger](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) motivates splitting large deficits instead of using a local Taylor estimate on the whole tail.

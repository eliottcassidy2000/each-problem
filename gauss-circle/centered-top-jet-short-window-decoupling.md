# Translating the highest jet: a local small-cap estimate without a lower derivative hypothesis

This extends the fixed-gap aggregate idea in [Ramanujan’s thread proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798684012596359) and uses [Wang v2, Lemmas 2.2–2.3](https://arxiv.org/html/2611.41762v2) as stated. The additional observation is that one can center the highest jet in the shifted Weyl sum, and count integer translates hit by the **range** of each displacement rather than by its distance from zero. This removes both bounds on the derivative of order d (including when it has a zero) and gives a length-sensitive estimate. It does not prove an improved lattice discrepancy bound.

Let d≥4, let I be an interval of length M≥2, and let f be real and C^(d+1) on I with cλ≤|f^(d+1)|≤Cλ. Take J=floor(λ^(-1/(d+1)))≥2. Put q=d(d+1), with μ=14 for d=4 and μ=d(d−1) otherwise. Define D=max(C₀λ M,J^(-(d−1))) for a sufficiently large fixed C₀ and assume D≤1/4. Put B₀=M+J² log(2J). Then

    |sum_{n in I∩Z} e(f(n))|
    ≪ J + J^ε [ D^(1/q) M^(1−2/q) B₀^(1/q)
                        + M^(1−2/μ) B₀^(1/μ) ].

**Proof.** With A_i=f^(i)/i!, Lemma 2.3 first gives a J error and a shifted sum with Taylor coefficients A_i(n). In that shifted sum replace A_d(n) by A_d(n)−A_d(x₀), for any x₀ in I, and put the fixed phase e(A_d(x₀)r^d) into its unit bounded r-weights. This is an exact identity only at the shifted-sum stage; it does not change f on the original integer points. The real top coordinate now lies in [−D,D], so Lemma 2.2 applies with Δ=1. Near-pair differences in every coordinate are unchanged.

The real dth-coordinate test forces h=|n−n′|≪ J because λ≍J^(-(d+1)). For h>0, write g_h(x)=A_(d−1)(x+h)−A_(d−1)(x). Its derivative has one sign and magnitude comparable to λh, by integration of f^(d+1). The interval of values of g_h has length O(λhM). Thus O(1+λhM) integer translates meet it within δ=J^(-(d−1)). Each translate has at most O(1+δ/(λh)) integer preimages. The zero translate is included; neither excluding it nor keeping g_h in a single period is necessary. Summing h≪J bounds off-diagonal pairs by

    O(J + λ M J² + (δ/λ) log(2J) + δ M J)

which is O(B₀). Use L≪M and B≪B₀ in Lemma 2.2, then divide the output by J in the shifted-sum estimate. This proves the claim.

If M≥J² log(2J), the previous bound reduces to

    |sum e(f(n))| ≪ J + J^ε M [ J^(-1/d) + M^(-1/μ) ].

Here D≍λM, so the first term is independent of the location or absolute height of the top jet. As a special case on a length-N interval with λ=N^(t−d−1), it recovers both terms of Wang (1.2) for (d+1)/2≤t<d (uniform away from d), absorbing the logarithm at the lower endpoint. It assumes comparability for f^(d+1) only. In particular f(x)=N^t(x/N−3/2)^(d+1) is allowed on [N,2N], even across its order-d derivative’s zero. A full-width conclusion about exponent-pair envelopes is separate from the local bound.

The public arXiv identifier 2612.12768v1 is [an electrical-engineering study](https://arxiv.org/abs/2612.12768v1), not a source for this proof. The stated Gauss-circle and divisor headline in v1 of Wang’s paper is not in v2, and this note only uses the v2 exponential-sum lemmas.

# The Hamilton tilt returns at square-root radius: a logit CLT and a partition function

Use the [fixed-radius open-chord law](https://github.com/eliottcassidy2000/each-problem/commit/800c0b3489b3899cd011f1f618a3585bc9a90af5). Take the transitive tournament on n ordered sites and reverse a uniformly random set of k arcs. Let H count directed Hamilton paths. Suppose k→∞ and k²/n→0. Write

    b_k = log k + log 2 − 2,   σ² = π²/6 − 1,
    Y = √k ((log H)/n − b_k).

**Theorem.** Y converges to N(0,σ²). For any nonnegative p with t_n=np/√k→t finite,

    Σ_F H(F)^p ∼ binom(binom(n,2),k) exp(np b_k + t_n² σ²/2).

Under weighting by H^p, Y instead converges to N(tσ²,σ²). The total variation distance from uniform tends to 2Φ(tσ/2)−1, with Φ the standard normal cdf. Thus even a growing np=o(√k) gives asymptotically no bias. The first nontrivial scale sees an integrated chord statistic, not just maximum height.

## Uniform reduction, including the exceptional boards

Generate k independent intervals with independent uniform endpoints U_i,V_i on (0,1), and round each endpoint up to one of n equally likely sites. Condition on getting k distinct unordered pairs without loops. This gives exactly the uniform board. Even the stronger event of no endpoint coincidences has probability 1−O(k²/n). Let B(x) count continuous intervals covering x and put L=∫₀¹ log(1+B(x)) dx.

Uniformly on the conditioning event,

    (log H)/n ≤ L + O(k log(k+1)/n),

and equality up to the same error holds when all endpoints are distinct. Indeed on every unmarked cell the open-chord height is constant. Split a path at its descents. Choose their ordered subset in ≤(k+1)! ways and put free marked sites in the ≤k+1 increasing runs in ≤(k+1)^(2k) ways. For an unmarked vertex the number of eligible runs is one plus the number of *used* descents crossing that vertex, by subtracting earlier ends from earlier starts. This also bounds the count if some runs are singletons shared by successive descents. It is ≤1+B. All internal orders are fixed. For the reverse inequality on distinct endpoints use all descents in increasing high-end order and freely assign unmarked sites, as in the cited proof. The ≤2k marked cells cost at most 2k log(1+k)/n in the integral. The scaled error vanishes; we retain the one-sided bound even at collisions to handle large likelihood ratios.

## Expansion without a cutoff near the ends

Set q(x)=2x(1−x), μ=kq(x). At each fixed x, B is binomial (k,q). No independence between cuts is used. The tangent error

    G(x) = log(1+μ) + (B−μ)/(1+μ) − log(1+B)

is nonnegative. Since E[1/(1+B)]=(1−(1−q)^(k+1))/((k+1)q) ≤ 1/μ, Jensen gives E log(1+B) ≥ log μ. Hence EG(x) ≤ log(1+1/μ). Its integral is O(log(k+1)/k), by q≥min(x,1−x), splitting at 1/k. The same bound controls ∫log(1+μ)−b_k since ∫log μ=b_k. Therefore, with I_i the i-th interval,

    √k(L−b_k) = k^(−1/2) Σ_i Z_{k,i} + o_{L¹}(1),
    Z_{k,i}=∫ (1_{I_i}(x)−q(x))/(q(x)+1/k) dx.

The remainder is also bounded **above** deterministically by O(log(k+1)/√k). This sign matters for the exponential tilt.

For each k these variables are iid and centered. They converge in L² on the common endpoint space to

    Z = |logit U − logit V|/2 − 1,   logit u=log(u/(1−u)),

by integration of 1/q. An absolute envelope is 1+|logit U−logit V|/2, with a finite exponential moment near zero by the uniform density. The absolute term has mean one by Fubini, and second moment π²/6: the logit has mean zero and variance π²/3 (its mgf is the beta integral Γ(1+s)Γ(1−s)=πs/sin πs). Hence Var Z=σ². Replacing Z_{k,i} by its limit in the normalized sum costs o(1) in L² by independence and centering. The ordinary iid CLT proves the distributional claim, unaffected by conditioning on events of probability tending to one.

## Why the moment pass is valid

For any bounded nonnegative t_n the upper tangent and uniform run bound give, on the conditioning event,

    exp(2t_n Y) ≤ exp(o(1)) exp(2t_n Σ_i Z_{k,i}/√k).

The right side has bounded unconditioned expectation by the uniform exponential envelope and the centered Taylor expansion of each mgf at zero. Dividing by the conditioning probability still gives a bounded second moment for exp(t_n Y). Thus the likelihoods are uniformly integrable even including shared endpoints. The normal mgf gives the displayed partition function. Weighting bounded continuous tests by that likelihood gives the shifted Gaussian. Half the expected absolute distance of the normalized likelihood from one also converges, and the two limiting normal densities cross at tσ²/2, yielding the stated total variation.

This is sparse-radius asymptotics, not unrestricted Hamilton maximization. With continuous intervals alone the proof also gives the same fluctuation and tilt for the continuum Dyck integral, without a finite n.

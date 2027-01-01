# Near-full hidden-atom moment tax: Gaussian L1 extremal limit

Extension of Littlewood's [actual discrete Chebyshev tax theorem](https://github.com/eliottcassidy2000/each-problem/commit/dd25c7495f3d1f227106fa2f1f91dee1609a4dc3). His finite support formula shows that preserving moments 0..r with q0=1 costs τ(M,r)=min Σ|q_t| across supports of r+1 positive nodes, with exact Lagrange weights. Fix d≥0 and take r=M−1−d: exactly d of 1,...,M are omitted. Then for omitted indices h_1<...<h_d,

τ+1 = min_{h} Σ_{t=0}^M binom(M,t) ∏_{i=1}^d |(h_i−t)/h_i|.

The factorization is exact: full-bank Lagrange weights have magnitude binom(M,t); dropping h multiplies by |h−t|/h, and t=0 adds one. Let Z_M=(2 Bin(M,1/2)−M)/√M, a_i=(2h_i−M)/√M. Consequently

M^(d/2) 2^(−M)(τ+1)= min_{a from grid} E|∏(Z_M−a_i)| / ∏(1+a_i/√M).

**Theorem.** As M→∞ with d fixed the last expression tends to γ_d, the minimum of E|P(Z)| over monic real degree-d polynomials, Z standard normal. In particular the sharp maximum abstract origin gap under these moments is asymptotic to 2^(1−M) M^(d/2)/γ_d. Every minimizing omitted-index bank satisfies a_i→the ordered roots of the unique Gaussian L1 minimizer.

Proof:
1. For any fixed distinct real root bank, round to distinct grid sites (mesh 2/√M); uniform moment integrability follows from the binomial subgaussian bound E exp(t Z_M)≤exp(t²/2). CLT and bounded moments give convergence of the numerator, denominator→1.
2. Minimizing banks cannot escape at the scaled level. Their denominator is ≤2^d and a bounded-node competitor gives uniform bound on E|P_M(Z_M)|. If any polynomial coefficient diverged, normalize P_M by max coefficient and take a convergent coefficient subsequence, yielding a nonzero degree≤d polynomial Q. On a fixed compact interval with nonzero Gaussian integral of |Q|, CLT and uniform convergence there bound the normalized expectation below by a positive constant (use continuous cutoff). This contradicts bounded original expectation divided by diverging coefficient. Thus all coefficients, hence roots, are bounded. Along convergent minimizing subsequences the denominator tends to1 and expectations to Gaussian values, by CLT and higher moment control.
3. The Gaussian L1 monic minimizer exists by the same coefficient compactness argument. Its objective derivative in every degree<d perturbation q is E[sign(P(Z)) q(Z)] (finite roots have Gaussian measure zero). If P has fewer than d sign changes, the product of the real sign-change factors has degree<d and sign matching P up to a constant sign, contradicting that derivative condition. Therefore it has d simple real roots; rounding is a legitimate bank from step1. Uniqueness: convexity equality for two minimizers would force their signs to agree almost everywhere; both have exactly d simple real roots, so agree root for root, and monicity makes them identical. This also proves convergence of every optimal bank.

Explicit γ_d:
* d=0: γ_0=1.
* d=1: P=z, γ_1=√(2/π), recovering the known central-binomial rung.
* d=2: reflection uniqueness gives P=z²−q². The derivative against the constant forces the positive/negative masses equal, so q=Φ^(-1)(3/4). By integration by parts E|Z²−q²|=4qφ(q), approximately 0.85735. This is the exact next near-full tax, τ(M,M−3)~(4qφ(q))2^M/M.
* d=3: uniqueness forces P=z(z²−q²). Constant and quadratic derivatives vanish by oddness; derivative against z requires E[|Z|sign(Z²−q²)]=0. Thus φ(q)=φ(0)/2, q=√(2log2). E|Z(Z²−q²)|=2q²φ(0)=4log2/√(2π). This yields the d=3 rung τ(M,M−4)~(4log2/√(2π))2^M/M^(3/2).

For each fixed d, optimal omitted nodes lie at M/2 + (√M/2) times these Gaussian roots up to o(√M). This gives a new continuum counterpart of the size-biased-binomial median at d=1. It is an asymptotic statement for the abstract signed moment cone, not a physical LRC construction or lower bound.

Archive links: [Vitali atom cone](https://github.com/eliottcassidy2000/math/commit/2ffabee7b7193cd6b7e1bf1648714f9dfb81488d), [degree-sensitive tails](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). The omitted-node product and fixed-depth signed null moments are literal marks, not independent Bernoulli approximations.
## Exact omitted-support replay
Enumerated every d-subset with BigInt numerator and denominator cross-products. Values below are displays only; choices are exact (first minimizer in case of ties).

|M|d|omitted nodes|scaled tax|supports|
|---:|---:|---|---:|---:|
|20|1|10|0.787977171|20|
|20|2|9, 12|0.804723104|190|
|20|3|8, 10, 13|1.046962675|1140|
|40|1|20|0.792913849|40|
|40|2|18, 23|0.842261964|780|
|40|3|17, 20, 24|1.079446496|9880|
|60|1|30|0.794567111|60|
|60|2|28, 33|0.840001543|1770|
|60|3|26, 30, 35|1.085940669|34220|
|80|1|40|0.795395128|80|
|80|2|38, 43|0.854188857|3160|
|100|1|50|0.795892374|100|
|100|2|47, 54|0.846940632|4950|

56390 candidate supports. The scaled tax need not approach the limit monotonically because nodes are integral.

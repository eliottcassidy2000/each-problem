# Corpus passage 44: exact asymptotic information cost of the fixed Hamiltonian chart

Read user-supplied convo.md lines 21150–21696 in full. It observes that unrestricted order n and path-marked order n+1 have the same cube dimension but different class distributions. The weighting formula H/|Aut| is correct. We now quantify, for a fixed tournament order, the information distortion of a fixed Hamiltonian chart relative to the full labeled experiment, and relative to uniform classes.

Let P be the induced ordinary-class distribution of a uniform labeled n-tournament, Q the ordinary-class distribution of a uniformly chosen tournament with canonical Hamiltonian spine, and R uniform over ordinary isomorphism classes. Let X=H/E_P H, μ=E_P H=n!/2^(n−1). Then
```
dQ/dP = X.
```
Indeed each class has n!/|Aut| labeled boards and H/|Aut| distinct fixed-spine chart boards, by counting a tournament with an ordered Hamilton path and forgetting the marks. Normalizing gives the density. Both distributions can also be pushed to converse-merged classes, with the same density X on those classes.

**Theorem.** As n→∞,
```
TV(Q,P) ∼ 1/√(π n),
χ²(Q||P) = Var(H)/μ² ∼ 2/n,
KL(Q||P) ∼ 1/n       (natural logarithms),
Hellinger²(Q,P) ∼ 1/(4n)
```
where Hellinger²=1−Σ√(Q P). The same TV, forward KL, and squared Hellinger asymptotics hold replacing P by R, for ordinary classes or converse-merged classes. These are same-order sampling comparisons; no assertion that the n versus n+1 incidence cube bijection preserves individual H values.

## Proof

The established [controlled Walsh-tail score limit](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) gives
```
Z_n = sqrt(n/2)(X−1) ⇒ normal(0,1),    E Z_n²→1.
```
Hence |Z_n| uniformly integrable (bounded second moments), and Z_n² uniformly integrable by distributional convergence and convergence of their expectations. The TV identity is exactly ½ E|X−1|; limit E|normal|=√(2/π) proves the constant. The chi-square identity follows directly from the density.

Let g(x)=x log x−x+1 (x>0). It satisfies 0≤g(x)≤(x−1)² from log x≤x−1, and g(x)/(x−1)²→1/2 as x→1. Since X→1 in probability and Z_n² uniformly integrable, n E g(X)=2E[Z_n² g(X)/(X−1)²]→1, with the quotient defined by continuity at1. E X=1 makes E g(X)=KL(Q||P). This is a FORWARD information asymptotic, no reverse KL bound claimed.

Similarly Hellinger²=½ E(√X−1)², and (√x−1)²/(x−1)²=(1+√x)^{-2}→1/4, bounded by1. Uniform integrability proves Hellinger²∼1/(4n). All these formulas are unchanged by converse-merging, because the likelihood ratio H/μ is constant on the merged fibers.

For the uniform-class comparison let G=S_n (ordinary) or S_n×C₂ (merged), and a(T)=|Stab_G(T)|. Then dR/dP=a/E_P a. The [support-tail Burnside bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/e14f4b6bf550a19c99cbac20146eaf294ad0936d) and [signed displacement union bound](https://github.com/eliottcassidy2000/proven-conjectures/commit/a5fc50f7757c4156acb30bd96ca7d78cf63fda57) give E_P(a−1)=O(n²2^−n) and Pr_P(a>1) no larger than that. Thus TV(P,R)=O(n²2^−n). Triangle inequality proves the TV asymptotic for Q,R, and the Hellinger metric triangle inequality plus Hellinger²(P,R)≤TV(P,R) gives the Hellinger asymptotic. For KL,
```
KL(Q||R) = KL(Q||P) + log E_P a − E_Q log a.
```
Since log a≤log(2n!) and E_Q 1_{a>1}=E_P[X 1_{a>1}]≤(E_P X²)^{1/2} Pr_P(a>1)^{1/2}, the difference is exponentially small. The displayed leading forward KL holds unchanged.

This establishes that the chart's selection bias is genuinely present at the labeled/class likelihood level but decays at a sharp polynomial rate for typical large random tournaments. It does not imply classwise equivalence on rare fibers, does not control Hamilton extremality, and does not prove Chan–Pak coverage. The asymptotic uses the referenced independent Walsh proof; its uniform tail and variance convergence are essential, not only an informal Gaussian fit.

Three archive lenses: [fixed-spine tilings and Hamilton path observer](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [score moments](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [first-return coalescence criterion](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). The [S273 common-spine weighting](https://github.com/eliottcassidy2000/proven-conjectures/commit/d6987b7be64d32b5e21e454a83a8e418aa5fbcbe) tracks literal edge transitions; this theorem quantifies the coarser distributional cost of forgetting the mark.

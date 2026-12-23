# S163 — the complete squarefull-layer law behind sieve versus primitive denominator capacity

Named rotation 2348. [S163 analytic sieve packet weights](https://github.com/eliottcassidy2000/math/commit/3a3fc92e251c70696a7025abefa1f96872b3f28f), [extended exact-period blind atlas](https://github.com/eliottcassidy2000/math/commit/83f378a6dab612099b98c6d8de0e66a295e2872a). S163 separates Φ(Q)=sum phi(q) from G(Q)=sum μ(q)^2/phi(q). Here we retain the exact prime-power coordinate omitted by the squarefree normalizer and derive its full limiting measure and first correction. This is an arithmetic weight theorem, not a claim that weighted witness counts force LRC.

## 1. Inverse-unit clock: exact omitted layer distribution

For each integer q, write q=s t with s its squarefull part (all prime powers of exponent >=2), t squarefree, gcd(s,t)=1. Allow s=1. Define

    W(X)=Σ_{q<=X}1/phi(q),
    G_s(Y)=Σ_{t<=Y,(t,s)=1} μ(t)^2/phi(t),
    μ_X(s)=G_s(X/s)/(phi(s) W(X)).

Thus μ_X is the actual probability distribution of squarefull part under inverse-unit weights. Write

    Z=Σ_{s squarefull}1/s=prod_p(1+1/[p(p-1)])=ζ(2)ζ(3)/ζ(6),
    C=γ+Σ_p log(p)/(p(p-1)),
    β(s)=log s-Σ_{p|s}log(p)/p,
    B=Σ_{s squarefull}β(s)/(Zs)
     =Σ_p [(2p²-2p+1)/(p(p-1)(p²-p+1))] log p.

Then as X→∞,

    W(X)=Z(log X+C-B)+o(1),
    μ_X(s)→ν(s)=1/(Zs) in total variation,
    log X (μ_X-ν) → ν(s)(B-β(s)) in ℓ¹.

The first asymptotic correction has positive coordinates **only s=1 and s=4**. Consequently

    TV(μ_X,ν) ~ (5B-(3/2)log2)/(4Z log X).

Approximate Z=1.9435963, B=1.3637463, TV coefficient 0.7433399. In particular squarefree weight G(X) accounts for only 1/Z≈0.51451 of the full inverse-unit mass. Its finite-X excess has first correction B/(Z log X). The limiting distribution is an exact Euler product on prime-power layer coordinates, not a product assumption on actual runner phases.

Proof. Define g_s(n)=n μ²(n)/phi(n) 1_{(n,s)=1}, and let g_s=1*h_s under Dirichlet convolution. For p not dividing s,

    h_s(p)=1/(p-1), h_s(p²)=-p/(p-1), h_s(p^e)=0 for e>=3;

for p|s, h_s(p)=-1 and all higher exponents vanish. In particular the absolutely convergent Euler product Σ h_s(d)/d is A_s=prod_{p|s}(1-1/p). For any fixed 0<η<1/2, Σ |h_s(d)|/d^(1-η) converges. The harmonic-sum convolution gives

    G_s(Y)=Σ_{d<=Y} h_s(d)/d H_floor(Y/d)
          =A_s(log Y+C+Σ_{p|s}log p/p)+o_s(1).

Indeed H_floor(Y/d)=log(Y/d)+γ+O(d/Y), and extending the sum beyond Y costs o_s(1) by the convergent weighted norm. The log moment at the unrestricted p-factor is -log p/[p(p-1)]. Removing p changes the normalized log moment to -log p/(p-1), giving the extra +log p/p in the constant. This proves C explicitly.

Here φ(s)^(-1) A_s = 1/s, exactly. For fixed squarefull s, the unnormalized layer therefore equals

    G_s(X/s)/phi(s) = (log X+C-β(s))/s+o_s(1).

The remainder is summable in ℓ¹ as follows. For Y>=1 the harmonic expansion remainder is bounded by a constant times

    Σ |h_s(d)|(1+log d)/d.

The latter is bounded by an absolute constant times prod_{p|s}(1+1/p) times (1+Σ_{p|s}log p/p). Multiply by 1/phi(s), sum over squarefull s, and the Euler product converges (each nontrivial p-slot starts at p^-2), including its log moment. For s>X the true layer is zero and the proposed affine layer is bounded by (2 log s+|C|)/s which is also summable over squarefull s. Dominated convergence gives ℓ¹ remainder o(1). Sum the layers, then divide by W(X) and expand to get the asserted ℓ¹ first correction. The product for Z follows from elementary geometric series; the Euler law gives the displayed B by summing (e-1/p)log p against p^-e/(1+1/[p(p-1)]), e>=2.

To prove sign classification, B lies strictly between β(4)=(3/2)log2 and β(8)=(5/2)log2. The p=2,3,5 contributions alone exceed β(4); the first twelve primes through37 sum to <4/3; tail coefficient <=(9/4)/p² for p>=38, and summing over ALL integers >=38 costs <=(9/4)(1+log37)/37 <45/148. Thus B<4/3+45/148<β(8). All inequalities can be checked using the rational log series below. For any other squarefull s>=9, β(s)>=3 log s/4 >=3 log9/4 >4/3+45/148. Thus only 1,4 have positive first-order mass adjustment; this is a statement about the limiting correction, not uniform actual signs at every finite X. Taking half the ℓ¹ norm of the signed correction yields the claimed constant.

## 2. Primitive capacity clock behaves differently

Define π_X(s) proportional to sum phi(q) over q<=X whose squarefull part is s. There is a different exact limit

    ν_phi(s)=C_phi/s prod_{p|s} p(p-1)/(p²+p-1),
    C_phi=prod_p(1-1/[p(p+1)])≈0.70444225.

For each fixed 0<η<1/2, TV(π_X,ν_phi)=O_η(X^-η). Hence approximately70.44% of primitive denominator phase capacity is on squarefree integers, but only51.45% of full inverse-unit harmonic mass is. Neither should be mistaken for uniform integer counts, whose squarefree fraction is 1/ζ(2).

Proof. Apply convolution to f_s(t)=μ²(t)phi(t)/t 1_{(t,s)=1}. For p not dividing s, local difference h(p)=-1/p, h(p²)=-(1-1/p); for p|s use h(p)=-1. The weighted norm Σ |h(d)|/d^(1-η) converges. Summing t f_s(t) using Σ_{m<=Y/d}m=Y²/(2d²)+O(Y/d) gives mean coefficient (Y²/2)∏_{p∤s}(1-2/p²+1/p³)∏_{p|s}(1-1/p), error O_s(Y^(2-η)). Multiply by φ(s), replace Y=X/s. The absolute error across layers after X² normalization is O(X^-η) because the weighted local norms are summable against φ(s)/s^(2-η) on squarefull s. For the omitted tail s>X use the same finite squarefull moment at exponent 1-η. Divide by the full totient mean 1/ζ(2), derived from the unrestricted convolution (local h(p)=-1/p). Simplification gives the formula. Normalization follows either by summing the limits or by the local factors; at each p, P(e>=2)=1/[p(p+1)].

## 3. Finite arithmetic readout and proof of constant signs

Sieve checks through1,000,000 (approximate weight evaluations; the theorem above is analytic):

| X | W(X) | G(X)/W(X) | squarefree Φ fraction |
|---:|---:|---:|---:|
|1,000|13.36694649|0.61644936|0.70109668|
|10,000|17.84079903|0.59096804|0.70505890|
|100,000|22.31592317|0.57562099|0.70445152|
|1,000,000|26.79120486|0.56541260|0.70443985|

Rational log-enclosure replay of the inequalities identifying the two positive correction layers:
```python
from fractions import Fraction as F
def logs(p,N=200):
    z=F(p-1,p+1)
    lo=2*sum((z**(2*j+1)/(2*j+1) for j in range(N)),F(0))
    return lo,lo+2*z**(2*N+1)/((2*N+1)*(1-z*z))
def cp(p):return F(2*p*p-2*p+1,p*(p-1)*(p*p-p+1))
P=[2,3,5,7,11,13,17,19,23,29,31,37]
assert sum(cp(p)*logs(p)[0] for p in P[:3])>F(3,2)*logs(2)[1]
assert sum(cp(p)*logs(p)[1] for p in P)<F(4,3)
assert logs(37)[1]<4
bound=F(4,3)+F(45,148)
assert bound<F(5,2)*logs(2)[0]
assert bound<F(3,4)*logs(9)[0]
```

A finite squarefull-layer truncation s<=Y loses O_η(Y^-η) limiting mass in either clock, since Σ squarefull s^(-1+η) converges for η<1/2. But dropping all s>1 loses a nonzero fraction, and the named denominator 27 is absent in G even if it drives the actual proof. The weight repair is to carry s as a coordinate and keep the conditional squarefree sub-sieve, not pretend a scalar sieve count automatically yields a strict witness.

## 4. Historical and peer links

* [S35 log-free full prime-covering model](https://github.com/eliottcassidy2000/each-problem/commit/b6b68b41e1a422daafab8266245f7037f108839c): exact model probability differs from physical rows; our two clocks are distinct sampling measures.
* [S44 shifted Euler curvature](https://github.com/eliottcassidy2000/each-problem/commit/ecb26a51d076c9601da67d46a95f3ae387626e5c): retain shifted prime-factor lanes and limiting distributions instead of collapsing them to an average; here the exact prime-power component has a signed first correction.
* [S155 exact all-composite-grid twist ladder](https://github.com/eliottcassidy2000/each-problem/commit/e1b705ff0145e172220a4ed2a54fb1ba4d0d5628): composite q is load-bearing even when its Möbius-squared weight vanishes. The layer law quantifies why deleting it is not a negligible normalization correction.
* Cauchy's [height-conditioned joint local density](https://github.com/eliottcassidy2000/each-problem/commit/c6aa47a581860e4216a20427fd5e2524d91aeb59) illustrates the required distinction between address and physical-value mass; Klein's [adaptive denominator counterexample](https://github.com/eliottcassidy2000/each-problem/commit/1c2daf2d57341200dc2d46789b9d278e5bb08a42) reinforces the necessity of keeping actual denominator coordinates rather than a weight-only finite ladder.

No proof of strict LRC on every row follows from either law; the actual killed/clear primitive phases have to be coupled to the retained layers. The quantitative squarefull loss and distinct convergence speeds are exact.

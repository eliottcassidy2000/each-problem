# Uniform multinacci unit-norm denominator exclusion beyond the first convergent

Transfer 498/5415, index 5143, archived S127 (2026-10-31), frozen source [GSMA norm collapse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session127_gsma_norm_collapse_20261031/README.md).

For k>=4 let alpha be the real multinacci root in (1,2), F_k(p,q)=p^k-sum_{j=1}^k p^(k-j)q^j, with p,q positive integers. Inherited S127 proves that |F_k|=1 implies p/q a continued-fraction convergent and |alpha-p/q|<2/p^k if p/q<2. We strengthen this by an unconditional all-degree height exclusion:

Apart from (p,q)=(2,1), every unit-norm pair satisfies, writing r=2q-p,

    q >= (7/4)(2^k-k)^2/[k(k+1)] - 1/16,
    r >= (7/4)(2^k-k)/[k(k+1)].

If k is even or r is even, replace 7/4 by 15/4. In fact as k grows the coefficients 7/4 and 15/4 can be replaced respectively by 4-o(1) and 8-o(1). Thus a denominator merely of order 2^k cannot carry a new unit-norm solution for large k.

## Proof: exact early continued fraction and rational seam

Let X=alpha^k=1/(2-alpha). The equality alpha+alpha^(-k)=2 follows from the multinacci polynomial. Since (1-2^(-k))^k>=1-k/2^k>1/2, the number 2-2^(1-k) lies below alpha: its value t^k(2-t)>1, equivalently f_k(t)<0. Therefore X>2^(k-1). From X=2^k(1-1/(2X))^k and Bernoulli, 2^k-X <= k 2^(k-1)/X < k. Put Y=2^k-k/2 and epsilon=Y-X. An exact, convergent positive binomial expansion gives

    2^k-X = X[(1-1/(2X))^(-k)-1]
           = k/2 + k(k+1)/(8X) + ....

Taylor's theorem bounds the remainder after the linear term by k(k+1)/(8X)*(1-1/(2X))^(-k-2). The multiplier is less than 2 for k>=4: its logarithm is <=(k+2)/(2^k-1)<=0.4. Consequently

    k(k+1)/(8*2^k) < epsilon < k(k+1)/(4*(2^k-k)) < 1/2.

The final inequality follows from k(k+1)<2(2^k-k), true at 4 and thereafter by induction. Thus floor X=2^k-floor(k/2)-1. The first three CF entries of alpha are 1,1,floor X-1: reciprocating alpha-1 gives 1+1/(X-1). The nontrivial convergent following 2/1 has denominator floor X>=2^(k-1). Every later denominator is larger. The inherited unit-norm criterion therefore gives q>=2^(k-1) for every nontrivial unit pair, and 1<p/q<2.

Write r=2q-p>0. Since alpha=2-1/X,

    |q-rX| = Xq|alpha-p/q| < 2Xq/p^k
          < E_k=2^(k+1-(k-1)^2) <= 1/16.

This is a literal near-integer observation with named numerator r. The rational Y is a half-integer (integer when k even). If q=rY, then |q-rX|=r epsilon>k(k+1)/(8*2^k)>E_k, contradiction. The last inequality holds at k=4 and its ratio increases: (k+2)/k times 2^(2k-3). Otherwise |q-rY|>=1/2, or >=1 when k even or r even. The triangle inequality forces

    r epsilon > d-E_k,
    d=1/2 generally, d=1 when k or r is even.

Inserting the explicit upper bound on epsilon, and q>rX-E_k>r(2^k-k)-1/16, yields the stated results. The same positive binomial series shows epsilon=(1+O(k/2^k))*k(k+1)/(8*2^k); hence the sharp leading constants in this *necessary bound* are 4 and 8 up to o(1). This is not a claim that any solutions attain those bounds.

S127's sparse inverse-power gate lies inside the unit-norm problem, so any new p-q*alpha in that gate with positive p,q must meet the same height threshold (or the trivial 2-alpha, with sign permitted). No complete quartic/quintic Thue classification follows.

## Exact finite replay

For k=4..300, checked the two signs at the claimed floor X and successor using x^(k+1)-(2x-1)^k; monotonicity on x>=2^(k-1) identifies the root. 594 checks. Additionally literal BigInt F_k evaluations for all k=4..12, 1<=q<=300, q<p<=2q (406350 tests) found only (2,1) in each degree. Reproducible Python:
```python
for k in range(4,301):
    Q=2**k-k//2-1
    g=lambda x:x**(k+1)-(2*x-1)**k
    assert g(Q)<0<g(Q+1)
for k in range(4,13):
    for q in range(1,301):
        for p in range(q+1,2*q+1):
            f=p**k-sum(p**(k-j)*q**j for j in range(1,k+1))
            if abs(f)==1: assert (p,q)==(2,1)
```
Three older lenses: [corrected source-perspective slice](https://github.com/eliottcassidy2000/math/blob/8d7e425689ea32750a64d6c2aa4737169bc9db28/05-knowledge/hypotheses/HYP-2120-lrc-perspectives-source-slice.md) preserves the reciprocal clock; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) motivates half-integer separation; [witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) keeps the denominator as a resource. The peer's [golden no-carry phase clock](https://github.com/eliottcassidy2000/each-problem/commit/3d5d1e37b7c5a750cbadb1fe0daacd7351e30817) similarly keeps the physical residue/phase pair rather than the norm alone. Here the half-integral clock Y imposes an additional height charge beyond Legendre's convergent criterion.
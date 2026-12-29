# Transfer 576 — sharp rapidity approximation at the Cassidy scale

Source [S116h4](https://github.com/eliottcassidy2000/math/commit/d0d00323d59924eaee777ae19e8ff5a1675805e5) discusses arctanh Taylor accumulation and the 3-3-4 decimal clock. The stated fixed fraction closed at each rapidity step is asymptotic, not exact. Here we quantify the boundary layer and give an exact range-reduced rational algorithm that makes the 80/2000 precision choice operational. This is *not* a discrepancy bound.

Write x=1−ε, 0<ε<1, A(x)=atanh x and S_N(x)=sum_{k=0}^{N−1} x^(2k+1)/(2k+1). The exact gap in hyperbolic coordinates is 1−tanh t=2/(1+e^(2t)); after a unit step the ratio of gaps is (1+e^(2t))/(1+e^(2t+2)), tending to e^(−2) but not identical at finite t. A threshold 1−ε needs exactly log((2−ε)/ε)/2 units of rapidity.

## Two sharp approximation clocks
For fixed **absolute** error τ>0 let N_abs(ε,τ) be the least N with A−S_N<=τ. Then ε N_abs→c_τ, where c_τ>0 uniquely solves

    E1(2c_τ)=2τ,    E1(z)=∫_z^∞ e^(−u)/u du.

Indeed with Nε→c>0, the tail is a Riemann sum for (1/2)∫_{2c}^∞e^(−u)/u du using u=(2k+1)ε. Pointwise (1−ε)^((2k+1))→e^(−u); exponential domination for u bounded away from zero permits truncation at any large u and controls the infinite remainder. Monotonicity in N and strict monotonicity of E1 squeeze the minimum.

For a fixed **relative** error η in (0,1), the least N with S_N>=(1−η)A instead satisfies

    N_rel(ε,η) ~ 2^(−1−η) e^(−γ) ε^(−(1−η)).

Proof: S_N(1)=H_(2N)−H_N/2=(log N)/2+log 2+γ/2+o(1). Also 0<=S_N(1)−S_N(1−ε)<=Nε by 1−(1−ε)^j<=jε. When N∼C ε^(−(1−η)), this difference goes to zero, while A=(1/2)log(2/ε)+o(1). Subtract the target; S_N−(1−η)A tends to (log C+(1+η)log 2+γ)/2. Squeezing on both sides of its unique zero gives the constant. These two clocks have distinct exponents; a fixed relative tolerance must not be confused with an absolute endpoint tolerance. In particular the source's per-term 90% improvement is not uniform as x approaches 1.

## Exact Cayley range reduction

Let Q=(1+x)/(1−x), b=floor(log_2 Q), and y=(Q−2^b)/(Q+2^b)∈[0,1/3). The Cayley identity gives

    A(x)=b A(1/3)+A(y).

This is a coordinate transformation, not an approximation. For rational x both b and y are exact: integer comparisons of numerator and denominator locate b, no approximate logarithm needed. Applying S_N separately to both reduced ports gives an error bounded by

    (b+1) (1/3)^(2N+1)/((2N+1)(1−1/9)).

Thus fixed absolute tolerance needs O(log log(1/ε)+log(1/τ)) terms per reduced series (with additive constant); the direct series needs Θ(1/ε). For fixed relative tolerance the number of reduced terms is bounded uniformly near the endpoint, since the relative tail of A(1/3) can be made small independently of b. This quantifies the difference between a saturated raw chart and a transported logarithmic read.

## Exact rational Cassidy proxy

The cited [moment-bank context](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/cassidy_concentration_20261229/README.md) uses δ=1−ρ≈0.00306086044998. For this calculation alone choose the named rational proxy ε=306086045/10^11, x=99693913955/10^11. We do not identify the proxy with the actual constant. Then A≈3.240337393882524, b=9, y≈0.12058545678783449. The following **minimum N** values for the direct and equal-depth range-reduced positive sums were certified by interval integer arithmetic (both success and previous-term failure):

| tolerance | direct N | reduced N (each series) |
|---|---:|---:|
| absolute 1/80 |408|2|
| absolute 1/2000 |835|4|
| absolute ε |589|3|
| relative 1/80 |269|2|
| relative 1/2000 |674|3|
| relative ε |437|2|

No floating point values decide these thresholds. Use integer fixed-point scale B=10^60. For x=p/q, start lower power floor(Bp/q), upper ceil(Bp/q); after each odd term update the power by multiplication p²/q² with directed rounding. Divide by 2k+1 with directed rounding and sum. After 20,000 terms, bound the remaining upper tail by the upper odd power times q²/((40001)(q²−p²)), rounded upward. The total reference interval width is just 43151/B. The same procedure for y and 1/3 certifies reduced depths. In absolute terms the direct 1/2000 pair is 0.00050273577935 before and 0.00049914230244 after; the ε threshold is deliberately named, not inferred from its decimal appearance.

### Replay
```python
B=10**60
def ceildiv(a,b):return (a+b-1)//b
def series(p,q,M):
    l=B*p//q; u=ceildiv(B*p,q); L=U=0; out=[(0,0)]
    for k in range(M):
        d=2*k+1
        L+=l//d; U+=ceildiv(u,d); out.append((L,U))
        l=l*p*p//(q*q); u=ceildiv(u*p*p,q*q)
    return out,(L,U+ceildiv(u*q*q,(2*M+1)*(q*q-p*p)))
p,q=99693913955,10**11
direct,(L,U)=series(p,q,20000)
b=0
while (q-p)*2**(b+1)<=q+p:b+=1
a,c=q+p-(q-p)*2**b,q+p+(q-p)*2**b
base,_=series(1,3,100)
res,_=series(a,c,100)
reduced=[(b*l+v,b*h+w) for (l,h),(v,w) in zip(base,res)]
for num,den in [(1,80),(1,2000),(q-p,q)]:
    for relative in [False,True]:
        for bank in [direct,reduced]:
            N=next(i for i,(l,h) in enumerate(bank)
                   if (l*den>=U*(den-num) if relative else (U-l)*den<=num*B))
            _,prev=bank[N-1]
            assert (prev*den<L*(den-num) if relative else (L-prev)*den>num*B)
            print(num,den,relative,N)
```

Archive links: [Cayley rapidity transfer](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [prime-gap ratio chord](https://github.com/eliottcassidy2000/math/commit/d0fca4b6243d5f511c65742325078187e218d53e) (Hardy–Littlewood input remains conjectural), and the [physical Cassidy moment bank](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/cassidy_concentration_20261229/README.md). The peer [positive rational endpoint kernel](https://github.com/eliottcassidy2000/each-problem/commit/ad99f2f70af4ceec72cfc7e452a513155f304289) preserves the native discrepancy endpoint; this note makes scalar rapidity computation cheap, but cannot reduce the actual arithmetical moment requirement. A coordinate acceleration is not a proof of Hardy or Collatz.
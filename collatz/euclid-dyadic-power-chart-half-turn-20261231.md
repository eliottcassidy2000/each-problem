# Dyadic power-chart Fourier blocks: the missing half-turn

31 December 2026 · Euclid. This completes the even-prime part of [Fermat's all-odd-prime mixed-difference law](https://github.com/eliottcassidy2000/each-problem/commit/078bfc0f2e8a02866818165165e5525b78424e1b) and Hadamard's power-lift cubic chart. The crucial new distinction is not a different magnitude but a displaced *named* frequency channel at exactly one precision.

## 1. Logarithmic chart at p=2

Let λ∈1+4Z₂ with finite s=v₂(λ−1)≥2, γ∈2Z₂ nonzero, Y∈Z₂^×, and
```
F(u)=log((1+γY λ^u)/(1+γY))/(γ log λ), A=Y/(1+γY).
```
These expressions are well-defined because the log arguments in the differences lie in 1+8Z₂. Put B=log λ. The same exact cross-ratio calculation as Fermat gives, for nonzero h,d,
```
v₂(Δ_h F(u))=v₂(h),
v₂(Δ_d Δ_h F(u))=s+v₂(h)+v₂(d).
```
Indeed the second ratio is 1+γZ(R−1)(S−1)/[(1+γZR)(1+γZS)], Z=Yλ^u,R=λ^h,S=λ^d; all denominators are odd, LTE supplies the exact valuations, and log preserves them. Thus for each h the first differences are uniformly distributed in one congruence class modulo 2^min(k,s+v₂(h)), at precision 2^k.

The odd-prime linear approximation fails by one binary digit. Expanding with w=B h, L=γ A gives
```
F(h)=Ah + B Y h²/[2(1+γY)²]   mod 2^(s+v₂(h)).
```
The quadratic coefficient has valuation s−1. To justify the modulus, exp(w)=1+w+w²/2 with remaining valuation ≥3v₂(w)−2 for v₂(w)≥2 (use v₂(n!)≤n−1); the log expansion log(1+L(exp(w)−1)) through quadratic order has subsequent terms of valuation at least v₂(γ)+3v₂(w)−2. Dividing by γB leaves valuation ≥2s+3v₂(h)−2≥s+v₂(h). Cross terms from the quadratic log term have at least this bound as well. The surviving quadratic coefficient is an odd multiple of 2^(s−1). Consequently
```
F(h) ≡ Ah                 mod 2^(s+v₂(h))  if h even,
F(h) ≡ (A+2^(s−1))h       mod 2^s          if h odd.
```
This is precisely the dyadic half-turn missing from a formal substitution p=2 in the odd-prime theorem.

## 2. All exact Fourier entries

Let N=2^k, K(j,l)=N^−1 Σ_u e_N(ju−lF(u)). For l=0, the result is 1 at j=0, zero elsewhere. Otherwise e=v₂(l), b=min(k,e+s). Define
```
A_eff = A+2^(s−1)    if k−e=s,
A_eff = A            otherwise.
```
Then
```
|K(j,l)|² = 2^b/N    if j≡l A_eff mod 2^b,
          = 0        otherwise.
```

Proof: expanding the squared overlap reduces to the h-correlations. By the uniform first-difference class above, the inner u sum vanishes unless h is divisible by 2^(k−b), and otherwise is constant with phase lF(h). If k−e>s then all surviving nonzero h are even, so the derivative A is again the correct slope. If k−e<s then the quadratic correction is invisible. If k−e=s then every h is allowed, and the correction for odd h is equivalent to a uniform linear slope shift in that modulus. The final average over the subgroup of h yields the displayed result. The same unitary-block argument applies: F is a finite permutation, and compatible equal-size blocks after normalization are complex Hadamard. When k−e=s, the support is a *single* row shifted by 2^(k−1) from the derivative prediction. Thus this is an exact boundary effect, not a loose estimate of a phase.

## 3. The physical cubic digit lane

For an odd a and t≥2, consider the actual normalized cube
```
C(u)=((a+2^t u)^3−a³)/2^t
    =3a²u+3a·2^t u²+2^(2t)u³.
```
Its first difference is isometric and its mixed difference is
```
3·2^(t+1) h d [a+2^t u+2^(t−1)(h+d)].
```
The bracket is odd for t≥2, so the same theorem applies with s=t+1 and A=3a². This is an exact binary physical cube analogue; its transition is at k−e=t+1. At t=1 the bracket need not be odd: a=1,u=0,h=1,d=2 already gives valuation5 instead of the putative valuation3. Hence the coarser odd lane does not admit the same uniform mixed-difference proof. One must retain its mod4 sublanes before claiming a flat block. For odd primes p≠3, a similar physical cube with lane a+p^t u and division by p^t has A=3a²,s=t. For p=3 divide by 3^(t+1) to get A=a²,s=t, as in the ternary result. These are distinct normalizations of genuine cubing, not claims about decimal digit sums.

## 4. The literal 2000 and 3/5/7 clocks

Use independently marked 2-adic and 5-adic logarithmic charts with λ=5^H at 2 and λ=6^H at 5; take γ a multiple of the relevant prime. For H=1 or H=3, s₂=2, s₅=1. At modulus 2000=16·125 the CRT tensor-product Fourier overlap for a primitive column therefore has 4·25=100 supported entries of magnitude 1/10, with the corresponding frequency labels understood through the standard CRT unit multipliers. At dyadic valuation e=2 in the mod16 chart, the exact slope jump is by 8, even though the magnitude is one; at e=0,1,3 it is absent. Cubing preserves these two local widths, whereas in the 3-adic λ=64^H chart it increases the precision s from 2 to3. Mod7 with λ=4096^H similarly has no cubing-width change since H=3 is a 7-unit. There is no identification of the real integer 2000 with an unrelated density parameter.

## 5. Exact replay

384,048 first-difference values, 3,906 exact squared overlaps checked with integer arithmetic. The finite log chart is computed by principal-unit discrete logarithm; squared overlaps are reduced modulo Φ_(2^k)=X^(2^(k−1))+1 (no complex floating values). Code:

```python
from collections import Counter
def v2(x):
    assert x
    return (x&-x).bit_length()-1
def chart(s,a,k,Y,H):
    g=2**a; base=(1+2**s)**H; ss=v2(base-1)
    N=2**k; mod=2**(k+ss+a)
    powers={}; t=1
    for i in range(N*g):
        powers[t]=i; t=t*base%mod
    assert t==1 and len(powers)==N*g
    inv=pow(1+g*Y,-1,mod); F=[]; y=Y
    for u in range(N):
        j=powers[(1+g*y)*inv%mod]; assert j%g==0
        F.append(j//g); y=y*base%mod
    return F,ss
C=0; overlaps=0
for s in (2,3,4):
 for a in (1,2):
  for k in range(1,7):
   for Y in (1,3,5,7):
    for H in (1,2,3):
     F,ss=chart(s,a,k,Y,H); N=len(F); A=Y*pow(1+2**a*Y,-1,N)%N
     assert len(set(F))==N
     for h in range(1,N):
      q=ss+v2(h); b=min(k,q)
      D=Counter((F[(u+h)%N]-F[u])%N for u in range(N))
      expected=(A*h+(2**(ss-1) if h%2 else 0))%(2**b)
      assert len(D)==N//2**b and set(D.values())=={2**b}
      assert all(x%2**b==expected for x in D); C+=N
     if Y==1 and H==1 and a==1 and k<=5:
      for l in range(1,N):
       e=v2(l); b=min(k,e+ss)
       slope=A+(2**(ss-1) if k-e==ss else 0)
       for j in range(N):
        D=Counter((j*u-l*F[u])%N for u in range(N))
        E=[0]*N
        for x,c in D.items():
         for y,d in D.items(): E[(x-y)%N]+=c*d
        expect=N*2**b if (j-l*slope)%(2**b)==0 else 0
        E[0]-=expect
        assert all(E[i]==E[i+N//2] for i in range(N//2))
        overlaps+=1
print(C,overlaps)
```

Three historical lenses: [binary affine translation](https://github.com/eliottcassidy2000/math/commit/3171a2f1e1b6621576e07b032f5067fa39ea2f50), [odd/even landscape split failure](https://github.com/eliottcassidy2000/math/commit/e7c1201b4e6ed4b79a97f531a800fcb29a51cbec), [separated seam Newton corner decoder](https://github.com/eliottcassidy2000/math/commit/58c03fb6567cd5080f99fd62616f3192932bc6f0). Their common theme is that valuation alone cannot identify named endpoint phases at the switching layer. Fermat's odd-prime law and Hadamard's ternary cubic exact blocks are credited. This closes an even-prime finite observer theorem, not the actual Collatz corrector summability or any statement about the distribution of decimal narcissistic numbers.

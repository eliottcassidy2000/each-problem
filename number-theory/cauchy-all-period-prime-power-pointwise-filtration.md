# All prime-power pointwise filtration, independent of the section

Extends the historical [Dec22 all-period prime-square filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_all_period_prime_square_filtration/README.md) from p² to **every p^s**. The result concerns a pointwise section alphabet, not an arbitrary digit subset or a full decimal approximation theorem.

Let p be prime, s≥2, A any section F_p→Z/p^s taking zero to zero. Count f:Z→A, anchored f(0)=0, with Δ^(d+1)f=0 mod p^s. For a power P=p^k≥p define
```
D_s(P)=(s−1)P−(s−2)P/p.
```
If there is no P≥p with D_s(P)≤d, the count is one. Otherwise let T be the largest such power. Then the exact number is
```
p^[min(T, d+1−D_s(T)+T/p)−1].
```
Every function counted has period dividing T. Fresh exact period T first appears at degree D_s(T), saturating T-period words at degree sT−(s−1)T/p−1. This includes the historical p² result. No dependence on the representative choices survives.

## Weighted binomial reduction

Fix a p-power cycle P=p^k, write N=P/p and L=P−N. There Δ satisfies
```
Δ^P=−Σ_{j=1}^{P−1} binom(P,j) Δ^j.
```
As in the archived proof, v_p(binomial(P,j))=k−v_p(j) for 0<j<P (use j·binom(P,j)=P·binom(P−1,j−1), and the latter binomial is a unit by Lucas). Let v be that valuation. Then
```
P−j ≤ v L,
with equality iff j=N and v=1.
```
For v=1, j≥N and equality is clear; for v≥2, P−j<P≤2L≤vL. This is the entire needed filtration geometry.

Set m0=(s−1)L+N=D_s(P). Repeatedly reduce Δ^m0 by the displayed monic relation whenever an exponent is ≥P, discarding every term already divisible by p^s. Each replacement decreases exponent by at most vL and adds at least v to the coefficient valuation. Since exponents strictly decrease, the reduction terminates. A surviving term reduced to degree <P cannot have accumulated valuation≤s−2, since its exponent would be at least m0−(s−2)L=P. Therefore every surviving term has accumulated valuation exactly s−1 and exponent at least N. The unique sequence of replacements achieving exponent N uses j=N, v=1, exactly s−1 times; its coefficient divided by p^(s−1) is a unit. All other terms have higher exponents. Thus modulo p^s in the cycle ring,
```
Δ^D_s(P) = p^(s−1) Δ^N V(Δ)
```
where V has unit constant coefficient modp. No cancellation of that lowest exponent is possible because the leading replacement sequence was unique. This is the higher-power analogue of the archived square relation, with the full weighted valuation rather than just its first layer.

Over F_p on the P-cycle, Δ is nilpotent (Δ^P=0) and V invertible. Consequently for every m≥D_s(P),
```
Δ^m f=0 mod p^s  iff  Δ^(m−D_s(P)+N) f_bar=0 modp.
```
This proves exact linearity of the entire final band, for arbitrary lifts, not just canonical digits. In particular if Δ^(d+1)f=0 with d<D_s(P), also Δ^D_s(P)f=0 and Δ^N f_bar=0; in characteristic p, Δ^N=shift^N−1. The reduction has period N and the pointwise section forces the original word to have period N. Thus we can descend each overlarge period exactly, irrespective of s.

## All-period count and fresh/saturation thresholds

Even if periodicity is not assumed initially, Δ^(d+1)f=0 gives a Newton polynomial with coefficients in Z/p^s (by finite differences and integer binomial functions, extending to negative inputs by the recurrence). For d≥1 a p-power period p^(s+floor(log_p d)) exists: all binom(P,j),1≤j≤d, are divisible by p^s, so translation by P preserves every basis function. For d=0 the anchored constant is zero. Starting at this period, repeat the preceding descent while d<D_s(P). Stop at the largest permitted T or constant period1.

For that T we have m=d+1≥D_s(T)+1. The linear kernel over F_p on its cycle has dimension min(T,m−D_s(T)+T/p): the cyclic shift minus identity is one nilpotent Jordan block (regular representation of Z/T over F_p). Constant words belong to the kernel, giving one independent anchor condition. Each reduced anchored word has exactly one pointwise lift to A, and the weighted reduction proves that lift qualifies. This gives the formula.

At degree D_s(T)−1 the dimension on the T-cycle is T/p, exactly the old period. At degree D_s(T) it increases to T/p+1, giving the first T-period words. At all later degrees in the band, subtract p^(T/p−1) from the anchored count to isolate exact period T. Full saturation occurs when d+1=D_s(T)+T−T/p = sT−(s−1)T/p. Accordingly no periods enter merely because the denominator is larger; the first degree shifts affinely with s. This is an all-depth law for each prime and precision.

## Exact finite controls

The direct circular finite-difference replay checked s=2,3,4,5, p=2 at period8 and p=3 at period9, two distinct pointwise sections each; all least-degree histograms agree with the formula (53,512 anchored words in total). For p=3,s=3 the first fresh degrees are5 and15, final period-nine saturation at20; for s=5 they are9 and27 and saturation32. For p=2,s=5 they are5,10,20 with saturation23 at period8.

```javascript
function check(p,s,P,A){
 const q=p**s,t=p**(P-1),hist=Array(s*P+1).fill(0);
 for(let i=0;i<t;i++){
  let v=[0],x=i;
  for(let j=1;j<P;j++){v.push(A[x%p]);x=Math.floor(x/p)}
  let m=0;while(v.some(Boolean)){v=v.map((x,j)=>(v[(j+1)%P]-x+q)%q);m++}
  hist[Math.max(0,m-1)]++;
 }
 let cum=0;
 for(let d=0;d<hist.length;d++){
  cum+=hist[d];let T=1;
  while(T*p<=P&&(s-1)*T*p-(s-2)*T<=d)T*=p;
  let expect=T===1?1:p**(Math.min(T,d+1-((s-1)*T-(s-2)*T/p)+T/p)-1);
  if(cum!==expect)throw Error("filtration");
 }
}
for(let s=2;s<=5;s++){
 check(2,s,8,[0,1]);check(2,s,8,[0,2**s-1]);
 check(3,s,9,[0,1,2]);check(3,s,9,[0,1+3*(s-1),3**s-1]);
}
```

Three archive roots: Lucas/Kummer exact divisibility, S294 factorial interpolation bands, S332 Hensel depth and critical registers. Gauss's binary coherent all-depth theorem supplied the motivation but is a different pointwise subset restriction; the present full section theorem does not cover it automatically. S330's marked polynomial detection provides a complementary integer-valued filtration. The unrestricted question about π digits or stable multivariate T_d is still open.

# S29 transfer: identical moving facility geometry, unbounded rooted payoff ratio

2026-12-30. Source [opus S29, HYP-3821](https://github.com/eliottcassidy2000/math/commit/2496fe1dc9e545e562bd6be0017ede04a1e06c81) proposes facility-location discrepancy as the covering-min potential and connects sum of two squares to the narrow class of Q(sqrt21). The marked-roots issue has an exact infinite family.

## 1. Entire time-dependent circular deck is insufficient

Given distinct integer velocities U={u_0,...,u_(n-1)}, the marked runner clearance for root i is
 M_i(U)=max_t min_(j != i) ||(u_j-u_i)t||.
The entire unrooted circular point arrangement of the transformed velocities U-u_i at every t is a common rotation of the original arrangement. This preserves every circular gap, cyclic gap word up to cyclic shift, pair distance multiset, diameter, rotation-invariant discrepancy, and the absolute Fourier coefficients of the empirical phase measure. It need not preserve the rooted minimum.

Theorem. Let n>=7, a positive odd integer, and q positive even. Take
 U={0} union {a+qj: 0<=j<=n-2}.
Then the root at 0 has M_0=1/2 and the root at a+qj has
 M_(a+qj)=1/(1+max(j,n-2-j)).
In particular two roots with **distinct absolute relative speeds** have maxima 1/2 and 1/(n-1), an unbounded ratio (n-1)/2 despite identical unrooted geometry at all times. The endpoint root a has speed bank {a,q,2q,...,(n-2)q}; the zero root's bank consists only of odds. There are no duplicated absolute speeds in these two banks. Interior roots may have repeated absolute differences, which do not affect their clearance.

Proof. At t=1/2 all odd speeds are at the opposite point from 0. For root a+qj, put L=max(j,n-2-j). Its signed differences to the other odd sites have absolute value set {q,2q,...,Lq}, plus the odd speed a+qj to 0. The first L multiples alone bound the minimum by 1/(L+1): among 0,qt,...,Lqt two adjacent points are at distance <=1/(L+1), whose difference is one of those L multiples. At t_0=1/[q(L+1)], every one of those multiples is at distance at least 1/(L+1); the same is true at t_1=t_0+1/2 because q is even. The remaining odd speed has distances at t_0 and t_1 summing to 1/2. One is therefore >=1/4>=1/(L+1) since n>=7 gives L>=3. That choice realizes the bound. In the simple q=2,a=1 family, root a already realizes the formula for n>=4, and all roots for n>=5 (the few smaller cases can be checked directly).

Thus the discrepancy/maximum-gap analogy in S29 needs a named zero; the LRC maximum is not the unrooted largest gap, even if the entire time-dependent gap word is supplied. Star discrepancy with fixed origin is not rotation-invariant; using such a discrepancy does retain some root information and is not refuted here. Koksma-Hlawka for the empirical one-dimensional points alone cannot replace integration along the joint phase curve against the target product box.

## 2. Exact root average and a positive-measure separation

At a noncollision time label the ordered circle gaps g_i cyclically (sum_i g_i=1). The rooted nearest neighbor distances are min(g_(i-1),g_i), so
 sum_i d_i(t)=1 - (1/2) sum_i |g_i-g_(i-1)|.
The timewise average across named roots is therefore <=1/n, with equality exactly for equally spaced points. This is an upper bound on average fixed-time payoff, not a lower bound for every fixed root's best response. At collision times use zero-length gaps with multiplicities and the same identity. For an alternating pattern of small and large gaps every root sees a small gap, even though the unrooted largest gap is large.

For the zero root in the odd arithmetic family let V=a+q(n-2). At threshold r=1/2-e with 0<e<1/(2V), the interval |t-1/2|<=e/V lies in its safe set. Hence its safe measure is at least 2e/V, while for the endpoint root a the safe set is empty whenever r>1/(n-1). This strict discrepancy persists for an interval of r since n>=7. If additionally a=1, the interval is the entire safe set: the speed 1 first imposes |t-1/2|<=e, and all odd speeds then lie within V e<1/2 of 1/2, so the largest speed imposes |t-1/2|<=e/V exactly.

## 3. Arithmetic correction

At 21 the two-squares obstruction and absence of negative norm occur together. They are not a general equivalent obstruction. For an odd squarefree example, 305=5*61=16²+7², both prime factors are 1 mod 4, and sqrt305=[17;overline(2,6,2,34)]. The even period rules out x²-305y²=-1. Since 305=1 mod8, an algebraic integer of half-integral form (x+y sqrt305)/2 with odd x,y cannot have norm -1: x²-305y² ≡0 mod8, not -4. Therefore there is no norm -1 unit and the narrow class group has twice the ordinary class number; the positive/negative generator quotient is C2. Having a sum-of-two-squares representation does not remove this narrow obstruction. This does not contradict the exact separate arithmetic at Q(sqrt21).

## 4. Exact replay

All 4,758,586 rational candidate evaluations for n=4..45, a=1,q=2 passed (check all root profiles for n>=8, endpoint pair for all n>=4). A maximum of the minimum triangular-wave function occurs at a peak or two opposite-slope affine branches meeting. Its reduced denominator is at most twice the largest speed. Also 2,700 named root witnesses tested for n=7..15, q=2,4,...,12, a=1,3,...,9.

```js
let checks=0;
for(let n=4;n<=45;n++){
 const U=[0,...Array.from({length:n-1},(_,j)=>2*j+1)];
 for(let i=0;i<n;i++){
  const S=[...new Set(U.filter((_,k)=>k!==i).map(u=>Math.abs(u-U[i])))];
  let maxv=Math.max(...S),bestA=0,bestB=1;
  for(let d=1;d<=2*maxv;d++)for(let a=0;a<d;a++){
   let v=Math.min(...S.map(s=>{let r=a*s%d;return Math.min(r,d-r)}));
   if(v*bestB>bestA*d){bestA=v;bestB=d}checks++;
  }
  const L=i===0?0:Math.max(i-1,n-1-i);
  if(i===0&&bestA*2!==bestB||i===1&&bestA*(n-1)!==bestB||i>0&&n>=8&&bestA*(L+1)!==bestB)
   throw Error("root profile");
 }
}
let witness=0;
for(let n=7;n<=15;n++)for(let q=2;q<=12;q+=2)for(let a=1;a<=9;a+=2){
 const U=[0,...Array.from({length:n-1},(_,j)=>a+q*j)];
 for(let i=1;i<n;i++){
  const L=Math.max(i-1,n-1-i),d=2*q*(L+1),T=[2,2+q*(L+1)];
  let S=U.filter((_,k)=>k!==i).map(x=>Math.abs(x-U[i]));
  let max=Math.max(...T.map(t=>Math.min(...S.map(s=>{let r=s*t%d;return Math.min(r,d-r)}))));
  if(max*(L+1)!==d)throw Error("two phase witness");witness++;
 }
}
console.log(checks,witness);
```

## Source and peer lenses

- [Optimal quaternionic rooted triangle gap](https://github.com/eliottcassidy2000/math/commit/a7066bdefaebf8a59e923658c583d97caaaa45f2): marked root directions eliminate a harmonic loss; genuinely different root coordinates cannot be replaced by an unmarked determinant.
- [Moving near-half observer puncturing](https://github.com/eliottcassidy2000/math/commit/a74f03e5e2eb8953cb5e3428b470c252dd6d1bc7): a scalar output count alone does not preserve the adversarial observer guarantee.
- [THM-4510 sum graphs as reflection orbits](https://github.com/eliottcassidy2000/math/commit/e34a31e05585719a17565c1ab8acc35c44db7054): two reflections compose to a translation; preserving translation-invariant orbit shape does not preserve the marked endpoint.
- Lagrange's [98/27 exact restricted-lane clock](https://github.com/eliottcassidy2000/each-problem/commit/2645a40390d1542e123830c6bbe0cfa49448cad9) prices actual odd/even lane contacts rather than their unmarked count. Our two-lift proof similarly uses an even AP and odd anchor independently; that is the actual transfer, not an identification of the two games.

This is a root-information obstruction and a fully solved two-lane family, not the unrestricted Lonely Runner, a proof of the covering-min, or an arithmetic cohomology comparison.

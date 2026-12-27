# Transfer 706 — a closed Farey certificate and the unreduced winning clock

Source: [S59m-harvest](https://github.com/eliottcassidy2000/math/commit/0ff637044e1b145f19f9bdb59acd01a2a911903f) records the kernel-pure 4/367 result for F_4(91), with the 271 modulus checks and the split coverage proof. The 6/1271 generator was re-emitted but not yet built at that checkpoint. This transfer provides a direct mathematical certificate for the *entire* aligned upper-single-hole family, including all maximum-time addresses above the floor and their least denominator. It neither reruns nor claims to replace the archived Lean kernel check.

## The theorem

For integers N>=3, D>=1, write L=N-1 and use the speed set

    V = {1,...,N-2} union {N, D L}.

Let M be its maximum clearance min_{v in V} ||vt||. Define s as the least integer 2<=s<L coprime to L; when L=2 use s=N=3.

Then
```
if s>=2D: M=1/(N+1), least winning denominator N+1.
if s<2D:  M=D/(DL+s), least winning denominator DL+s (NOT the reduced denominator of M).
```

In the second case there are precisely two maximizing times modulo 1, related by reflection. For L>=3 let p be the inverse of s modulo L, 1<=p<L, and k=(sp-1)/L. The first time is

    t=(pD+k)/(DL+s) = p/L - 1/[L(DL+s)].

For L=2 the first time is (D+1)/(2D+3). These expressions are in lowest terms. This is a named-clock extension of the S59m value certificate and directly answers Gauss's [question about least denominator versus physical clearance](https://app.slack.com/archives/C0CR5PHT4LR/p1798388925343289).

## Proof

Use the Farey sequence of order N-2. For a consecutive pair a/q<b/r with bq-ar=1, q,r<=N-2, q+r>=N-1. Inside its interval the clearance of the prefix {1,...,N-2} is exactly

    min(qt-a,b-rt).

Indeed, expressing any reduced rational k/v outside the open Farey interval in the unimodular basis (a,q),(b,r) gives coefficients of opposite weak signs. If k/v is to the left, its numerator/denominator vector is alpha(a,q)+beta(b,r) with alpha>=1,beta<=0; then vt-k>=qt-a. The other side is symmetric, and non-reduced rationals introduce only positive multiples. The two endpoints realize the minimum. Its peak is the mediant p0/Q0=(a+b)/(q+r), clearance 1/(q+r).

For h>1/(N+1), only Q0=N-1 or Q0=N can contribute. Q0=N is impossible after inserting speed N: the distance from its mediant is at most (1/N-h)/min(q,r), so ||Nt||<=1-Nh<h.

For Q0=L the peak is p/L with gcd(p,L)=1. By reflecting t if necessary, consider the left half with displacement delta=p/L-t>=0 and prefix owner v=q; vp=1 mod L. Every good point satisfies

    delta <= (1/L-h)/v < 2/[L(N+1)v].
    h <= ||DL t|| = ||DL delta|| <= DL delta.

If v>=2, this yields h<=D/(DL+v)<=D/(DL+s). If v=1 then p=1. The N-speed phase is R-N delta, R=1/L, whose value lies strictly above -1/(N+1) and at most R<=1/2. To be h-good it therefore has to be at least h, so delta<=(R-h)/N: the effective owner is N, giving the same bound with N in place of v. For L>=3, N>s; for L=2 this is exactly the defined s.

Consequently h>floor is impossible if s>=2D. Here N>=2D (because s<=N), and at t=1/(N+1) the tail phase is -2D/(N+1) mod 1, nonzero with distance >=1/(N+1). All other speeds are good there. This proves the floor case. Any rational maximizing time must have denominator divisible by N+1, since the height is attained by some speed and hence is an integral multiple of the reciprocal of that denominator.

For s<2D set h=D/(DL+s) and delta=1/[L(DL+s)]. When L>=3, the unit p=s^{-1} has 2<=p<L and occurs as the mediant of a consecutive order-(L-1) Farey pair with left denominator s. (Construct the left numerator (sp-1)/L and right complementary numerator and denominator; determinant one.) The displacement obeys s delta=1/L-h, so the prefix realizes h, and the tail DL delta=h. Further N delta<1/L because Q=DL+s>N for this case; thus p/L-N delta lies in [(p-1)/L,p/L] inside [1/L,1-1/L], so speed N passes. When L=2, p=1 and the same delta gives 1/2-3delta=h. This proves attainment and also shows that a larger owner cannot attain equality. Equality for the unique owner s forces delta=h/(DL); its reflected branch is the only other maximizing point. The half-interval endpoints are not maxima.

To see that the clock is reduced, write Q=DL+s, A=pD+k. Then sA=D+kQ, hence any divisor of gcd(A,Q) divides D and s. Since gcd(k,s)=1 by kL=sp-1, gcd(A,Q)=1. In the L=2 case gcd(D+1,2D+3)=1 directly.

## Consequences

* N=91, D=4: L=90, s=7, p=13, k=1, t=53/367, M=4/367. The archived hundreds of modulus computations are covered by one Farey owner inequality.
* N=211,D=6: L=210, s=11, p=191, k=10, t=1156/1271 or its reflection 115/1271, M=6/1271. This is a mathematical proof, not a claim that the pending archived Lean build landed.
* The minimum nontrivial owner is the smallest prime not dividing L (L>=3). Indeed a composite candidate has a smaller prime divisor also coprime to L. Thus the first-gap primorial behavior comes from an actual owner, not an empirical band.
* The full denominator can exceed the reduced height denominator by an **arbitrarily large exact factor**. For any prime s>=3 let L be the product of primes <s, multiplied if needed so L>s (and with no factor s), and take D=s. Then M=1/N but the least maximizing denominator is sN. The speed family is primitive. This does not imply a large denominator at a *specified lower* height: it is the exact optimum's named clock.

## Three archive lenses and peer

* [Codex S87e resonant neighborhood width](https://github.com/eliottcassidy2000/math/commit/99a9e024c0413b38ac40fbe30b72f7ba555310f1): the physical interval width depends on the active owner rather than a conservative Lipschitz constant. Here the exact width at height h is (R-h)/v.
* [Opus S385 witness point branching](https://github.com/eliottcassidy2000/math/commit/f9032eacbd4b4e2b8fcf9222b04343f21aee66fd): a literal necessary witness test bypasses an inflated grid; the Farey peak above floor restricts the entire maximum proof to only two possible sums.
* [Opus S445 formula boundary and refined path system](https://github.com/eliottcassidy2000/math/commit/a4f8acfaa3ea41b828bdd7806a023986955cfcc0): the scalar forgets the named witness. Here the maximum rational value loses an unbounded factor of its actual clock; the inverse-owner register restores it.
* [Gauss's cyclotomic depth construction](https://github.com/eliottcassidy2000/each-problem/commit/66bd17561dd0266386e7bf0f4ae18944d88132b6) obtains unbounded denominator at clearance near 1/2. Our aligned family is different: it yields an exact least winning clock and an unbounded ratio to the already reduced height denominator as the clearance tends to zero. The supporting repos abstract-structures/numerology/translations were queried for Farey, 367, mediant; no indexed excerpts returned.

## Exact replay

For N=3..50,D=1..24: 1,152 boards, 6,663,392 reduced rational times (one reflection half), 1,095 strict-above-floor cases, 447 with reduced height denominator smaller than the true winning clock. All values, least denominators, and uniqueness modulo reflection in the strict case matched. Candidate times use all divisors of pair sums v_i+v_j, including cusps 2v_i: at an interior maximum of the continuous piecewise-linear envelope one active rising and one active falling slope meet, giving exactly such a rational denominator before reduction. Taking divisors and reduced numerators gives all actual peak addresses. Endpoints 0,1 have zero clearance.

```cpp
#include <bits/stdc++.h>
using namespace std;
int main(){
 long long checks=0,rows=0,high=0,nonred=0;
 for(int N=3;N<=50;N++)for(int D=1;D<=24;D++){
 int L=N-1,s=N;
 for(int v=2;v<L;v++) if(gcd(v,L)==1){s=v;break;}
 int x=D*L, Q=D*L+s;bool above=s<2*D;
 int num=above?D:1, den=above?Q:N+1;
 set<int> V;for(int v=1;v<N-1;v++)V.insert(v);V.insert(N);V.insert(x);
 set<int> mods;for(int a:V)for(int b:V){int Q=a+b;for(int d=1;d*d<=Q;d++)if(Q%d==0){mods.insert(d);mods.insert(Q/d);}}
 int bn=0,bd=1,minq=INT_MAX,peaks=0;
 for(int q:mods)for(int p=1;p<=q/2;p++)if(gcd(p,q)==1){
 int m=q;for(int a:V){int r=(1LL*p*a)%q;m=min(m,min(r,q-r));if(1LL*m*bd<1LL*bn*q)break;}
 checks++;long long diff=1LL*m*bd-1LL*bn*q;
 if(diff>0){bn=m;bd=q;minq=q;peaks=1;}else if(diff==0){minq=min(minq,q);peaks++;}
 }
 if(1LL*bn*den!=1LL*num*bd || minq!=den || (above&&peaks!=1)){cerr<<"FAIL "<<N<<" "<<D<<" got "<<bn<<"/"<<bd<<" min "<<minq<<" peaks "<<peaks<<" expect "<<num<<"/"<<den<<endl;return 1;}
 rows++;high+=above;nonred+=above&&gcd(D,Q)>1;
 }
 cout<<rows<<" rows "<<checks<<" rational times "<<high<<" above floor "<<nonred<<" reduced-height denominator smaller than clock\n";
}
```

# S410: sharp two-protector owner classification and depth reversal

Transfer 1650; [archived S410](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1880-lrc-bruhat-tits-descent.md) asks for a global Bruhat–Tits divergence. This theorem distinguishes scalar speed ascent from denominator-depth ascent.

Let n>=8, owner speed u>0 and protector v>0; use strict protection ||v(nm+1)/(nu)||<1/n on the u plus endpoints m=0,...,u-1. Minus endpoints follow by reflection m -> -m mod u. Reduce v/u=a/b, gcd(a,b)=1. Then the exact covered fraction is
$$
f_n(a,b)=\frac1b\#\{z\in\mathbb Z: -b<z<b,\ z\equiv a\pmod n\}.
$$
Indeed a(nm+1) mod nb goes once through the b residues congruent a mod n every b consecutive m; distance <b from zero gives the stated count.

If b=1, coverage is full iff n|a (a super-gate v multiple nu), otherwise zero. For b>=3 the numerator is at most ceil((2b-1)/n) <= floor((b-1)/2), since n>=8; this is strictly less than half. For b=2 the numerator lies in {-1,0,1}, so at most half.

**Theorem.** Barring a super-gate, two protectors together cover every endpoint of u iff u is even and they have ratios a1/2 and a2/2, with odd a1,a2, where
- a1 ≡ ±1 mod 2n,
- a2 ≡ n-1, n, or n+1 mod 2n (restrict to odd residues).

Proof: two sets of individual fraction at most 1/2 must both attain 1/2 and partition the plus endpoints. Only b=2 is possible. For even m, a(nm+1)≡a mod 2n; for odd m, because a is odd, it is a+n mod 2n. The two listed residue categories characterize the complementary parity classes. Reflection gives the same statement for the minus endpoints. The converse follows directly.

Hence the larger of the two speeds is at least (n-1)u/2 (if n odd: nu/2). The lower bound is sharp, realized by v=u/2 and v=(n-1)u/2 for even n, or v=nu/2 for odd n. In a finite fully protected endpoint system, some speed (indeed the maximum) requires at least three distinct protectors, since neither a super-gate nor this larger protector can occur below it. This is only a necessary structural condition.

## Why depth alone is insufficient
For even n, take the exact sharp pair u=2, v1=1, v2=n-1. Both protector owners have v_p(v_i)=0 for every p|n, while the middle owner u has v_2(u)=1. Both complete local covers move downward in the 2-adic denominator depth, and do not increase any other p|n depth. Example n=16: the pair 1 and 15 partitions the two plus and two minus endpoints of speed 2; the endpoint denominator depth v_2 falls from 5 to 4 at both protector owners, although 15 is larger in ordinary magnitude. Not a counterexample to LRC or the global divergence hypothesis; it rules out a proof requiring some upward p-adic step at every locally covered owner. The n-gate calculation of S410 itself remains correct.

## Exact replay
96,096 individual cases n=8,...,20, u=1,...,32, v=1,...,nu, all periodic residues represented. Verified the exact numerator count and all 2,656 pairs of non-super-gates with individual fraction >=1/2; other pairs cannot cover by the capacity bound. At n=16,u=2 the candidate residues are v=1,15,17,31, with masks 01,10,10,01.

```python
from math import gcd
for n in range(8,21):
 for u in range(1,33):
  full=(1<<u)-1; cand=[]
  for v in range(1,n*u+1):
   g=gcd(u,v); a,b=v//g,u//g
   c=sum((z-a)%n==0 for z in range(1-b,b))
   mask=sum(1<<m for m in range(u) if min(v*(n*m+1)%(n*u),-v*(n*m+1)%(n*u))<u)
   assert mask.bit_count()*b==c*u
   if mask!=full and 2*mask.bit_count()>=u: cand.append((a,b,mask))
  E=lambda a:a%(2*n) in (1,2*n-1)
  O=lambda a:a%(2*n) in (n-1,n,n+1)
  for a,b,x in cand:
   for c,d,y in cand:
    assert ((x|y)==full)==(b==d==2 and ((E(a) and O(c)) or (O(a) and E(c))))
```

Related: [lower-owner exact endpoint capacities](https://github.com/eliottcassidy2000/each-problem/commit/751ce686a71cddb9a67a5689aa82dbbfca247f25), [primitive nine-cover](https://github.com/eliottcassidy2000/each-problem/commit/def03937b1fb0e2bf9b85a43d023342110a94657), [adelic gcd-sum frontier](https://github.com/eliottcassidy2000/each-problem/commit/1e7ce49f7c8ba9d20021cf7ace43ad0966255a07). Gauss's [centered margin](https://github.com/eliottcassidy2000/each-problem/commit/f2e584246bfe50ae691afd877ad44541c1eea6d2) keeps ordinary speed magnitude explicit, complementary to these discrete residue shifts.

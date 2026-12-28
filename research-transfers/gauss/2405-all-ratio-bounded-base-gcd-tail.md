# Transfer 2405 — base-arc discrepancy closes all ratios on a large common-divisor branch

Source: https://github.com/eliottcassidy2000/math/commit/c7913abd0a966defd7f69119c847e34a212d7329 (KPS S28). Instead of assuming the finite-M Mordell-Tornheim asymptotic bound is uniformly transferable, use exact old missing-set arcs and the physical common fast clock. Let B include zero and k-3 distinct nonzero offsets in [1,14], k=8,9,10. Add ga,gb with coprime distinct positive integers a,b. No primitive-base condition.

**Theorem.** Every physical row on this branch satisfies p0<cap_k for g>=82,91,101 respectively (caps 2243/5880,1979/4004,55/91). This resolves all reduced ratios, including small resonances, for all 8,437 bounded bases with these gcd cutoffs. Small common divisors remain outside this proof.

Proof. On any old base interval where the missing set is fixed, success with two added labels depends only on the shared fast coordinate y={gx}. For t=1 missing sector its mean mu<=2/7 (union bound); for t=2 mean<=1/7 (each of the two disjoint ordered sector pairs has mass <=1/14, by Transfer 2386's h-point grid argument). For t=0 success constant, t>2 impossible. For any periodic indicator f of mean mu and any interval I, the difference of int_I f(gx) and mu|I| is in absolute value <=mu(1-mu)/g: remove whole periods, leaving one circular interval of length theta<=1, whose centered mass lies between -min(mu*theta,(1-mu)(1-theta)) and min((1-mu)*theta,mu*(1-theta)). Both maximum absolute bounds are mu(1-mu). Thus total full cover is bounded by p0(B)+(2p1(B)+p2(B))/7 + (10c1+6c2)/(49g), where c_t counts contiguous old missing-set intervals of size t. This is an exact uniform physical bound sharper than counting every base wall for every event. 

Exact finite atlas: maxima of the plateau majorant over all B are 25/196,803/2940,289/686 respectively. The largest per-base sufficient g cutoffs are 82/91/101 (strict inequality), with the most costly bases being the top shifted consecutive blocks starting at 10,9,8. The following replay uses integer interval counts with no integration over fast walls.
```python
from itertools import combinations
from fractions import Fraction as F
from math import lcm
L=7*lcm(*range(1,15))
for k,cap,cut in [(8,F(2243,5880),82),(9,F(1979,4004),91),(10,F(55,91),101)]:
 best=F(0)
 for es in combinations(range(1,15),k-3):
  bs=sorted({0,L}|{j*(L//(7*e)) for e in es for j in range(7*e+1)})
  p=[0]*3;c=[0]*3;prev=None
  for a,b in zip(bs,bs[1:]):
   hit=frozenset({0}|{7*((e*(a+b))%(2*L))//(2*L) for e in es})
   t=7-len(hit)
   if t<=2:
    p[t]+=b-a
    if hit!=prev:c[t]+=1
   prev=hit
  u=F(7*p[0]+2*p[1]+p[2],7*L);best=max(best,u)
  assert u+F(10*c[1]+6*c[2],49*cut)<cap
 print(k,best)
```
The peer's new Euclidean floor compiler (https://github.com/eliottcassidy2000/each-problem/commit/d3bb5a25623d764ac4b8f7008217a3c191e4fd3e) makes the remaining physical queries cheap; the proof above removes an infinite large-gcd branch before invoking it.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/632a839d2dae8d1042111eee0fbddc12cd47cc1e — codex-2026-06-04-S623: repair unit-distance impairment atlas namespace
- https://github.com/eliottcassidy2000/math/commit/82195bf9ea49fdb2b7d25e7d817bca653d851b19 — opus-2026-03-21-S94: session close — Adelic Cartan Bridge, Ghost 13, TournamentProbe v2, rapidity lattice = Hurwitz lattice
- https://github.com/eliottcassidy2000/math/commit/66b090e575f2dc414bd1999bb01fa9d3eabe5ec2 — codex-2026-06-26-S170: add LRC14 lacunary automaton carrier
Unit-distance coimage, the adelic bridge and the half-tiling symmetry all suggest a named interval rather than an absolute Fourier sum.
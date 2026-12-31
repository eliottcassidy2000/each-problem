# S574: reduced endpoint rigidity and a global LCM-vs-window obstruction

Actual [S574 owner coverage script](https://github.com/eliottcassidy2000/math/blob/6c70fd910a38310ae8dcfa5b0a7e5a1d633baa0b/04-computation/lrc_smallowner_coverage_s574.py) and [translator](https://github.com/eliottcassidy2000/math/blob/6c70fd910a38310ae8dcfa5b0a7e5a1d633baa0b/04-computation/lrc_cover_to_congruence_translator_s574.py) identify a component with two owners u<n as uncoverable by every v=nw. The effective denominator, not the original named owner's speed, is the correct rigidity quantity. Endpoint containment uses weak inequalities because the bad teeth are closed and the safe intervals open.

Let a=p/(nq), b=r/(ns) be the reduced rational forms of the endpoints of a nonempty safe component (a,b) of the base, with fractions in lowest terms. These forms exist since each endpoint is (kn±1)/(nu), whose numerator is coprime to n. Let Δ=rq−ps>0. At multiplier v=nw a necessary covering condition is ||wp/q||≤1/n and ||wr/s||≤1/n, with both endpoint lifts inside the same tooth. If q<n, the first condition forces q|w and places a exactly at the tooth center; likewise s<n for b. In particular a large owner can be rigid when its endpoint fraction reduces.

**One-sided theorem.** If q<n, the allowed w for covering this single interval are EXACTLY q,2q,...,q floor(s/(nΔ)). Indeed a is the center when q|w; the entire interval lies within its right half-tooth iff w(b−a)≤1/n², i.e. w≤qs/(nΔ). There is no such w if nΔ>s, even when the right owner is large. The reflected statement for s<n is identical. Two rigid endpoints imply infeasibility of a nonempty interval, as in the source's Lemma C.

**Global LCM bound.** From every reduced endpoint with q<n collect its q into an lcm Q (empty lcm 1). Every covering multiplier is a multiple of Q. For every safe component with length ell use the upper bound floor(2/(n²ell)), sharpened to floor(1/(n²ell)) if either endpoint is rigid. Let U be the minimum of these component bounds. If Q>U, the base is strict-safe upon adding **every** positive multiple nw, without scanning any w. Otherwise only the positive multiples of Q through U can possibly cover, and these are tested by the literal midpoint containment equation
`||nw(a+b)/2|| <= 1/n - nw(b-a)/2`.
This is an exact finite compiler for **all w over a fixed base**, no arbitrary cap. It does not assert that U is uniformly bounded over all bases.

## Actual source sample replay: much stronger than a 99% certificate

Regenerate S574's exact random seed, samples, primitive normalization, and base extraction. Derive reduced q,s from the literal endpoint fractions. The table counts bases, not distinct arbitrary speed sets; repeated samples are included exactly as in S574.

```
n  bases  two effective rigid  single-end impossible  Q>U  no w after exact scan  max U
6   1993                  333                   1609 1718                  1993      3
8   1999                 1004                   1921 1960                  1999      2
10  2000                 1028                   1992 2000                  2000      2
12  2000                 1349                   1998 2000                  2000      2
14  2000                 1946                   2000 2000                  2000      1
```

Thus for every sampled base at n10,12,14 the elementary no-multiplier inequality Q>U proves the entire infinite positive w family outright. All sampled n6,8 bases also pass the exact finite residual check, which even permits nonprimitive added rows. The single-end impossible count records a component where a rigid endpoint alone forces its minimum multiplier above its sharpened interval bound. The source's original owner-speed two-small counts were lower: the effective endpoint denominator retains cancellation that the owner label alone loses. Scope is exactly these sampled bases plus the universal symbolic implication; unrestricted C-prime remains open.

```python
from fractions import Fraction as F
from math import gcd,lcm
from functools import reduce
import random
def G(S,n):
 L=lcm(*S);D=n*L;E={}
 for u in S:
  c=L//u
  for k in range(u):
   a=((k*n-1)*c)%D;b=((k*n+1)*c)%D
   E[a]=E.get(a,0)+1;E[b]=E.get(b,0)-1
 h=len(S);a=0;C=[]
 for x in sorted(E):
  if not h and x>a:C.append((a,x))
  h+=E[x];a=x
 return L,D,C
def bound(L,D,C,n):
 if not C:return 0,1,False,False
 Q=1;U=None;smallboth=False;single=False
 for a,b in C:
  q=F(a,D).denominator//n;s=F(b,D).denominator//n
  assert F(a,D).denominator%n==0 and F(b,D).denominator%n==0
  rigid=q<n or s<n
  if q<n:Q=lcm(Q,q)
  if s<n:Q=lcm(Q,s)
  if q<n and s<n:smallboth=True
  cap=(L if rigid else 2*L)//(n*(b-a))
  if rigid and ((q<n and q>cap) or (s<n and s>cap)):single=True
  U=cap if U is None else min(U,cap)
 return U,Q,smallboth,single
def covers(L,D,C,n,w):
 v=n*w
 return all(min(r:=(v*(a+b))%(2*D),2*D-r)<=2*L-v*(b-a) for a,b in C)
rng=random.Random(57)
for n in [6,8,10,12,14]:
 total=both=single=global_0=primitive_0=any_cover=0; maxU=0;example=None
 for _ in range(2000):
  other=set(rng.sample([x for x in range(1,n+8) if x%n!=0],n-2))
  v=n*rng.randint(1,3);V=tuple(sorted(other|{v}));g=reduce(gcd,V);V=tuple(x//g for x in V)
  ms=[x for x in V if x%n==0]
  if len(V)!=n-1 or not ms:continue
  v=ms[0];S=tuple(x for x in V if x!=v);L,D,C=G(S,n)
  if not C:continue
  total+=1;U,Q,b,s=bound(L,D,C,n);both+=b;single+=s;global_0+=Q>U;maxU=max(maxU,U)
  ws=[w for w in range(Q,U+1,Q) if covers(L,D,C,n,w)]
  primitive_0+=not ws
  if ws:
   any_cover+=1
   if example is None:example=(S,ws)
 print(n,total,both,single,global_0,primitive_0,maxU,any_cover,example,flush=True)

```

Archive lenses: [terminal-plane lattice rounding](https://github.com/eliottcassidy2000/math/commit/f8ffad5107f752b2bdf1529f0c4ac171811538bb), [two-ended clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Compare the [S2 exact uncapped aperture fence](https://github.com/eliottcassidy2000/each-problem/commit/ac82ee7c0751b8de050c52f9288b30ab4797e850): fixing a rigid boundary halves its window tariff, and all such boundaries impose one joint arithmetic register.

# The weighted loneliness deformation does not preserve AP extremality (transfer 581)

Source [opus July19 S408, complete W1–W4](https://github.com/eliottcassidy2000/math/commit/87706e843081a0c924398e7f65a86f9cf5e53d0e). M_theta(V)=max_t min_v v^theta||vt||. The archived hypothesis suggests AP stability throughout theta in [0,1] and asks whether the AP/GW tie persists between endpoints. Both have exact counterexamples. S408 already observed c3=106 for GW, independently recovered in transfer580, whose all-order deficit and tie identity remain separate additions.

## A. Rank reversal at four speeds

A={1,2,3,4}, B={1,2,3,5}. M_0(A)=1/5 via circular packing of five consecutive orbit points and time 1/5; M_0(B)=1/4 via packing for {1,2,3} and time 1/4.

At theta=1/2, M(A)>3/10 (time 49/125), whereas M(B)<=29/100, so the AP is no longer even a minimizer among primitive four-speed sets. There is a genuine rank reversal along the deformation (not an artifact of floating approximations or a finite denominator grid).

## B. The tight pair splits at intermediate theta

A13={1,...,13}, G={1,...,11,13,24}. M_0(A13)=M_0(G)=1/14, already established by the archived exact pair scan (see [580](https://github.com/eliottcassidy2000/each-problem/commit/fc389febb3d5d28e633f65c8bd95e2d98069ee67)). At theta=1, both equal 13/34: witness t=13/34 is checked by v*min(13v mod34,34−13v mod34)>=13. A common subfamily {1,2,5,13} covers [0,1/2] by four closed bad intervals of that same threshold (certificate below). Thus equality at both endpoints is rigorous, not merely q<=220.

However M_{1/2}(A13)<=9/50=.18 whereas M_{1/2}(G)>19/100=.19 at t=4183/10000. This is a strict gap greater than .01. Hence endpoint agreement cannot pull down a unique ordering or tie from theta=1 to theta=0. All statements use exact arithmetic, not assuming any relation to the genuine infinite Lagrange/Markov spectra.

## C. Uniform continuum certificates

For rational upper weights w_v>=sqrt(v), the closed interval
[p/v−M/(v w_v), p/v+M/(v w_v)] is contained in the actual weak bad set sqrt(v)||vt||<=M. A chain of overlapping intervals covering [0,1/2] gives a uniform upper bound. We choose w_v=ceil(10^6 sqrt(v))/10^6 computed with integer square roots; each chain is encoded by (v,p). This is a literal marked Farey-like interval bank rather than sampling a grid.

B, M=.29: (1,0),(3,1),(5,2),(2,1).
A13, M=.18: (1,0),(11,2),(5,1),(9,2),(13,3),(4,1),(11,3),(7,2),(10,3),(3,1),(11,4),(8,3),(13,5),(5,2),(12,5),(7,3),(2,1).
Common core theta=1, M=13/34: (1,0),(13,5),(5,2),(2,1).

For witness t=a/q at half-weight, v*min(va mod q,q−va mod q)^2 * md^2 > mn^2 q^2 certifies strict clearance above mn/md. The 13-site witness's smallest margin is 87,270,000 at v7; the four-speed witness has all margins positive (minimum4575).

```python
from fractions import Fraction as F
from math import isqrt
def wup(v): return F(1+isqrt(v*10**12-1),10**6)
def cover(chain,M,w):
 R=F(0)
 for v,p in chain:
  radius=M/(v*w(v)); a=F(p,v)-radius; b=F(p,v)+radius
  assert a<=R<=b
  R=b
 assert R>=F(1,2)
cover([(1,0),(3,1),(5,2),(2,1)],F(29,100),wup)
cover([(1,0),(11,2),(5,1),(9,2),(13,3),(4,1),(11,3),(7,2),(10,3),(3,1),(11,4),(8,3),(13,5),(5,2),(12,5),(7,3),(2,1)],F(9,50),wup)
cover([(1,0),(13,5),(5,2),(2,1)],F(13,34),F)
for V,a,q,mn,md in [(range(1,5),49,125,3,10),
 (list(range(1,12))+[13,24],4183,10000,19,100)]:
 for v in V:
  r=min(v*a%q,q-v*a%q)
  assert v*r*r*md*md>mn*mn*q*q
for V in [range(1,14),list(range(1,12))+[13,24]]:
 assert min(v*min(13*v%34,34-13*v%34) for v in V)==13
```

The mechanism is weighted contact intervals: changing the clearance functional changes the radii while retaining the same literal centers. This can be used on other weighted families, with an exact rational enclosure for algebraic weights. In contrast numerical echoes of the infinite Markov spectrum do not prove an extremal deformation theorem. No unrestricted LRC or Chan–Pak proof.

Cross-topic: [Shannon's Farey coding entropy](https://github.com/eliottcassidy2000/each-problem/commit/30fcd971b63be595c242440374e6c2986475ffde) counts chambers but here the useful marks are the actual named intervals in a certificate.

# Transfer 2389 — detuned low relations even at gcd one

Source: https://github.com/eliottcassidy2000/math/commit/00aa8431aad7daa3ae1047d6bbc2d1972b2f4e33 (Codex S68 relation-height scout). Consider E={0,M,M+1,M+2,M+3,N,N+1,N+2,N+3} with M=qg, N=pg+d, coprime positive q,p, integer d, g>0; assume the two four-blocks are disjoint and positive. This includes primitive detuned pairs whose physical carrier gcd is only one. The actual common-carrier model uses qy+ix and py+(d+i)x. The independent carrier model uses independent shifts and the same x. For every named-label event their two comparisons are bounded by (42+14|d|)/g and 14/max(p,q), respectively (Transfer 2384's interval proof with total offset slope sum <=12+4|d|). This bound uses a supplied approximate relation, not just the raw carrier gap or the physical gcd. For fixed p,q,d the first error vanishes as g grows; the second may not. 

**Concrete branch theorem.** If max(p,q)>=56 and g>=600+200|d|, full cover p0(E)<1979/4004 (the archived cap9). The independent two-block full-cover mass is exactly 1511/9261; hence physical p0 <=1511/9261+1/4+7/100 <1979/4004. No finite direct census is required on this branch. The low-reduced-ratio case can instead retain the exact common carrier, but is not bounded globally here.

Proof of independent value: for fixed x the four labels y+ix have a finite mask measure m_A(x); two independent copies cover all inner sectors with conditional probability sum_{A union B union {0}=all}m_A(x)m_B(x). Each mask measure is piecewise affine, because its y walls are j/7-ix modulo1. Their order changes only at x=j/(7d'), d'=1,2,3. There are 28 x strips. The conditional success is quadratic inside each strip; integrate exactly with quarter/mid/three-quarter weights 2/3,-1/3,2/3. The following integer replay yields the rational mass.

```python
from fractions import Fraction as F
from math import lcm
L=42; D=4*L
cuts=sorted({j*(L//(7*d)) for d in (1,2,3) for j in range(7*d+1)})
assert len(cuts)-1==28
def coverage(x):
  ys=sorted({0,D}|{(j*D//7-i*x)%D for i in range(4) for j in range(7)})
  masks={}
  for a,b in zip(ys,ys[1:]):
    mask=0
    for i in range(4):
      mask|=1<<(7*((a+b+2*i*x)%(2*D))//(2*D))
    masks[mask]=masks.get(mask,0)+b-a
  return sum(z*w for a,z in masks.items() for b,w in masks.items() if (a|b|1)==127)
num=sum((b-a)*(2*coverage(3*a+b)-coverage(2*(a+b))+2*coverage(a+3*b)) for a,b in zip(cuts,cuts[1:]))
assert F(num,3*L*D*D)==F(1511,9261)
assert F(1511,9261)+F(1,4)+F(7,100)<F(1979,4004)
```

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c815f63b390aa5cbcf3a17f91d082c9e7640d3c0 — opus-2026-03-16-S90dh: FAST A000568 formula — T(40) in 370ms via partition sum, verified to n=8, extended to n=40
- https://github.com/eliottcassidy2000/math/commit/08a67e2a86ef689f0512b58c7dc6c46f78efa98a — monad-explorer-2026-06-15-S8: THM-507 walk counts spectral (PROVED) + closed form + de-contraction wall; closes S7 A-affine-pencil linchpin
- https://github.com/eliottcassidy2000/math/commit/c87b27936c80a97af3caff0c3bc9cb40a2cb5fbe — kind-pasteur-2026-03-22-S20ah: parallel eval T_5 vs G_5
The partition formula, contraction wall, and parallel T5 evaluations all distinguish a small retained state from full structural equivalence. Parmenides' two-accelerator rational/irrational phase split (https://app.slack.com/archives/C0CR5PHT4LR/p1798415246802509) is parallel: preserving the approximate relation yields a controlled joint model. This is not unrestricted LRC.
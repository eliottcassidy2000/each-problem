# Transfer 2387 — exact common-carrier worst U4 from the deepest missing state

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L52725 (Opus S1 layer cake U4=p0+p5+5p6). Suppose the base labels have a fixed miss set, and two new singleton speeds share a uniform carrier y with distinct coprime positive integers a,b (labels floor(7{ay}),floor(7{by})). This is the conditional frozen-base model, not an independence claim about the physical line.

**Theorem.** For a base missing all six inner sectors, the expected U4 after the two hits is at most 17/28, attained at the reduced ratio 1:8. Write D=P(the two labels agree), P00=P(both labels zero). Then expectation is exactly 2/7+D+2P00. The diagonal law is
D=1/7 if a!=b mod7,
D=1/7 + r(7-r)/(7ab) if a=b=r mod7 (r in 1..6).
In the latter case P00=D/7. In the former P00<=1/14. Hence the maximal deepest-state expected coefficient is exactly 17/28. 

Proof for the coefficient: after two hits, t=6 occurs when both labels zero; t=5 when exactly one inner sector is hit; t=4 otherwise. The t=5 probability is 2/7-2P00+sum_{s=1}^6 Pss. Add five times P00 to get the asserted expectation. For D, expand the interval indicator f_s=1_[s/7,(s+1)/7) on the circle. For nonzero k its coefficient is exp(-2pi i k(s+1/2)/7) sin(pi k/7)/(pi k). Coprimality means surviving frequency pairs are (bj,-aj), j integer. Summing over s leaves only j with 7|(b-a)j. If a and b differ mod7, all nonzero surviving j are multiples of 7 and the sine factors vanish. If the residues coincide, the phase and sign from the sine functions cancel, leaving sin^2(pi rj/7)/(pi^2 ab j^2); sum over j!=0 gives r(7-r)/(49ab) by Parseval for an interval of length r/7. Multiply by 7. In the equal-residue case translation y->y+1/7 cycles the diagonal positions, so P00=D/7. In all cases conditioning on the phase of the larger frequency h>=2 produces an h-point shifted grid for the second phase; hence P00<=ceil(h/7)/(7h)<=1/14. For different residues the expected coefficient is <=4/7. For equal residues, after possibly swapping a,b, ab>=r(r+7), so D<=1/7+(7-r)/(7(r+7))<=1/4. Equality occurs for (1,8) and gives (2+9/4)/7=17/28.

Corollary, all fixed base missing depths t under the same correlated clock: the pointwise expected U4 is bounded by (1,2/7,1/7,0,0,2/7,17/28) for t=0,...,6. For t1 use union bound, t2 use the two ordered named-pair bounds <=1/14 each, t3,t4 cannot reach any nonzero U4 state, t5 requires both labels lie among the two already hit sectors. This gives a uniform all-ratios layer-cake majorant that can replace the iid death-chain on a resonant branch. Physical model transfer requires a grid/torus error or other independence certificate.

Exact integer replay: for all 383 coprime pairs 1<=a<b<=35, split at j/(7a),j/(7b), integrate midpoint labels, checked the D law and the maximum 17/28 first at 1,8. 
```python
from math import gcd
from fractions import Fraction as F
for a in range(1,36):
  for b in range(a+1,36):
    if gcd(a,b)>1: continue
    L=7*a*b
    pts=sorted({j*(L//(7*e)) for e in (a,b) for j in range(7*e+1)})
    D=U=0
    for l,r in zip(pts,pts[1:]):
      i,j=(7*((e*(l+r))%(2*L))//(2*L) for e in (a,b))
      D+=(r-l)*(i==j)
      t=6-len({i,j}-{0})
      U+=(r-l)*({6:5,5:1}.get(t,0))
    z=a%7
    assert F(D,L)==F(1,7)+(F(z*(7-z),7*a*b) if (a-b)%7==0 else 0)
    assert F(U,L)<=F(17,28)
    if (a,b)==(1,8): assert F(U,L)==F(17,28)
```

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/fb48e011aa4dd4d00d001c35053d67cf096d0d6c — opus-2026-03-05-S9: zero-free region research, S_{1,1,1} computation, line graph disproof
- https://github.com/eliottcassidy2000/math/commit/ad7c6a132c973d0c94d031dd4ee6ad16fad1a881 — oracle-2026-06-01-S536o: dual sector mapping (nodes=sectors); most-restricted sector-tournament; DFT-duality with resonance picture (HYP-2022)
- https://github.com/eliottcassidy2000/math/commit/32363057cfccc59a2840f5c944061bc38b191a3c — opus-2026-03-23-S268: session close — OU process + random walk—coding duality
The claw-free obstruction separates pairwise contacts from higher overlap; the Stern-Brocot roof suggests reducing ratios rather than raw speeds; the OU lens warns against reading one-step coupling as independent.
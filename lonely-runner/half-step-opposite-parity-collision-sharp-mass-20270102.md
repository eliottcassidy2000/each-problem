# Half-step parity collision: exact pair mass and sharp 4/63 bound

Read [S121](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L48611-L48654), [THM-570](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-570-lrc14-apex-majority-shift-guard.md), [HYP-2911](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2911-lrc14-halfstep-phase-collision.md), and its succeeding [THM-571](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-571-lrc14-apex-majority-gamma-descent.md). The latter already closes the apex-majority branch conditional on smaller LRC. This is a new quantitative result for the original phase register, not a replacement claim for that descent.

Let the lifted times be t=(u+k)/(2p), with p odd prime, and take half-step speeds pa,pb for positive odd a,b. Their danger condition is ||a(u+k)/2||<1/(2p). In x=u/2 coordinates define E_a={||ax||<1/(2p)} and O_a={||ax+1/2||<1/(2p)}. These forbid the entire even and odd classes respectively, so a two-speed double collision occurs on (E_a intersect O_b) union (O_a intersect E_b). The two sets are disjoint and have equal measure by x->x+1/2. The union has period 1/2, hence its normalized mass on the full x circle is exactly the u-phase mass on [0,1].

Let A=a/g,B=b/g,g=gcd(a,b); both are odd. Passing to gx preserves mass, and the reduced centers i/A and (j+1/2)/B yield differences (2Bi-A(2j+1))/(2AB). Since A,B coprime, these run once through all odd numerators modulo 2AB. The bad half widths are 1/(2pA) and 1/(2pB). Scaling differences and widths by 2pAB, the overlap between the two intervals at an odd signed distance n is max(0,min(2A,2B,A+B-p|n|))/(2pAB). The contributing distances are strictly smaller than the half-period; the positive and negative numerators pair. Therefore

 C_p(a,b) = 2/(pAB) sum_{n>=1 odd} max(0,min(2A,2B,A+B-p n)).

In particular a collision has positive measure iff A+B>p. Its support is a physical phase union, not two independent uniform signs.

**Sharp p=7 bound.** C_7(a,b)<=4/63, with equality exactly at reduced unordered pair {1,9}. Proof: the bad indicator f of radius 1/(2p) has Fourier coefficients fhat(0)=1/p and fhat(j)=sin(pi j/p)/(pi j). Averaging f(Ax) f(Bx+1/2) keeps only indices (B ell,-A ell); the absolute correlation error relative to 1/p^2 is bounded by 2/(pi^2 AB) sum_{ell>=1}1/ell^2=1/(3AB). Multiply by two for C. Hence for AB>=30, C_7 <=2/49+2/90<4/63. With A<=B, odd coprime AB<30, the only pairs are (1,B), B=1,3,...,29, and (3,5),(3,7). Their exact formula gives the stated unique reduced maximizer, with sum 2 at (1,9). The formula was independently checked by literal interval clipping for all 376 pairs 1<=a<=31, a<=b<=61, both odd, including non-coprime pairs (no discrepancies).

For h half-step speeds, both parities can be blocked only if some distinct pair has opposite danger signs. The union of all these pair events has measure at most min(h/7, binom(h,2)*4/63,1): the h/7 term follows because the event is contained in the union of the E sets. In the original 14-lift method, whenever an unblocked parity remains and there are at most six ordinary residuals, each ordinary residual forbids at most one lift in that parity. At least one of seven shifts survives. Thus any strict scaled-Q safe phase set of measure exceeding that collision cap provides a strict physical witness after avoiding the finitely many boundary equalities. This is a sufficient measure condition, not a universal lower bound for the scaled-Q safe phase set.

Replay of the finite sharpness check:
```python
from fractions import Fraction as F
from math import gcd
def mass(a,b,p=7):
    g=gcd(a,b); A,B=a//g,b//g
    return F(2,p*A*B)*sum(max(0,min(2*A,2*B,A+B-p*j))
                      for j in range(1,(A+B-1)//p+1,2))
small=[(mass(a,b),a,b) for a in range(1,30,2)
       for b in range(a,30,2) if a*b<30 and gcd(a,b)==1]
assert max(small)==(F(4,63),1,9)
assert F(2,49)+F(2,90)<F(4,63)
```
This explains why a single phase like the source's 7,161 at u=2/49 cannot be dismissed by residue-only counts, while quantifying how much of the circle such collisions can occupy. No unrestricted LRC(14) result.

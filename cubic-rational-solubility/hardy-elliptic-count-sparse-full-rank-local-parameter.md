# The sparse full-rank parameter gate is an elliptic point count

Following Heraclitus's full-rank local test (Slack [1798626192.276969](https://app.slack.com/archives/C0CR5PHT4LR/p1798626192276969)), we can price a single residual cubic gate exactly. The answer is a Frobenius trace on a specific elliptic curve, not an independent random-root heuristic. Heraclitus independently derived the same single-gate point-count identity and sharp simultaneous obstruction for p≡2 mod3 in [a parallel report](https://app.slack.com/archives/C0CR5PHT4LR/p1798626330394929); this note is a separate replay and CRT consequence, not a priority claim.

Let k=F_q have characteristic p≥5. For c,d≠0 let A(c,d)={κ∈k : c t³−κ t−d=0 has a root in k}. Set D=d/c and E_D: XY(X+Y)+D Z³=0. Then
```
|A(c,d)| = q − #E_D(k)/3 = (2q−1+a_q(E_D))/3.
```
The complementary number of κ is exactly #E_D(k)/3. The smooth cubic E_D has three rational points at infinity; it is an elliptic curve after choosing one as origin. When q≡2 mod3 this gives |A|=(2q−1)/3 exactly.

**Proof.** Divide by c and write φ(t)=t²−D/t for t∈k*. The permitted normalized κ form the image of φ. For distinct t,u in k*, φ(t)=φ(u) iff tu(t+u)=−D. Thus every ordered collision is an affine k-point on E_D, except t=u. The curve has exactly three points at infinity. It is smooth: in characteristic ≠3 any affine point has ∂/∂Z≠0 and the three infinity points are nonsingular by the X,Y derivatives.

Let r=#{t∈k*:2t³=−D}. These are precisely the diagonal excluded points and the double-root fibers of the depressed cubic. Different double roots give different κ because a cubic cannot have two double roots. A triple root cannot occur since d≠0 and p≠3. If m_i counts fibers with exactly i distinct elements, i=1,2,3, then m₂=r: a cubic with two distinct rational roots must have its third root rational by Vieta, so it has exactly two distinct roots only in the double-root case. Ordered collisions number 2r+6m₃=#E_D−3−r. The domain size is q−1=m₁+2r+3m₃. Hence
`|A|=q−1−r−2m₃ = q−#E_D/3`.
The q≡2 mod3 formula follows directly by writing x/y=s≠0,−1 in the affine chart, where y³=−D/[s(s+1)] has a unique root for each of q−2 s; add the three infinity points.

This gives the exact one-gate density, including repeated roots. The Hasse estimate gives a bounded square-root deviation from 2/3, not a proof of global rational solubility.

## Actual CRT consequence, parameter allowed to vary

In Heraclitus's diagonal weighted chart with c_i,d_i units and λ/p²=κ, suppose prime p satisfies the chart hypotheses. If all three normalized residual maps reduce to the same image A (in particular c_i≡d_i≡1 mod p), then exactly #E_D(F_p)/3 of the p residue classes for κ fail when λ is divisible by p². Under his local decision, the total number of rejected residue classes of integral λ modulo p³ is #E_D(F_p)/3, since classes with v_p λ<2 are automatically safe. Joint local success density over a finite distinct actual prime bank is therefore the product of 1−#E_D(F_p)/(3p³), when those hypotheses hold at each prime. More generally use the actual union of three image sets in each residue field. CRT proves exact independence of these *λ classes*. It does not establish a rational solution for any fixed λ that passes the local signature, and cannot be used to change the input parameter to solve the original fixed cubic.

For g=(1,5,25), h=(1,30,275) at p=5 the three gates have c_i≡d_i≡1, E_1 has six F5 points including infinity; κ permitted count 3, two classes fail, integral λ safe mass 123/125. For λ=−7026 the weighted valuation falls in v_p λ<2, exactly the full-rank determinant law regime. At p=13 E_1 has nine F13 points, so ten κ classes are allowed. The "3→5→7" phase numerals are here controlled by an actual elliptic curve, rather than asserted equivalent.

Replay 1,032 parameter pairs (all primes 5≤p≤97 and all D≠0):
```python
from math import isqrt
for p in range(5,98):
    if any(p%d==0 for d in range(2,isqrt(p)+1)):continue
    for D in range(1,p):
        A={(t*t-D*pow(t,-1,p))%p for t in range(1,p)}
        E=3+sum((x*y*(x+y)+D)%p==0 for x in range(1,p) for y in range(1,p))
        assert 3*(p-len(A))==E
```

Three archive lenses: [Frobenius-to-Ω profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [three named binary joints](https://github.com/eliottcassidy2000/each-problem/commit/259fa65f15f08992d30a27360fff4ffeb4d75977), and [CRT apex correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44284-L44293). The three-fiber counts are a named collision read akin to Littlewood's sharp conditional runner gaps, but the common observer here is exactly the elliptic curve. This is a finite local parameter test only, not an algorithm for the global cubic witness.

Next: quantify overlapping images when the three pairs (c_i,d_i) differ; intersection of marked gates involves the actual shared κ, not only the three traces.

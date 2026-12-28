# Transfer 257/5415 — canonical unit-slope audit and exact first curvature split

Pinned index4902 Opus July24 S424 [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/kind-pasteur/inbox/MSG-2351-from-opus-2026-07-24-s424-is-thm-593-retain-only-c.md). This archive receipt correctly points to the earlier [THM-593](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-593-unit-residue-lemma-tight-slope.md). It has the standing no-multiple-q hypothesis and the primitive no-multiple conjecture explicitly open, agreeing with our branch correction. Thus the unit lemma itself is not new; our new contribution is its exact completion-screen arithmetic and the following full slope correction.

For V, let m_V(r)=Lebesgue measure of phases with all ||vt||>r. Set A=[1,13], G=[1,11]∪{13,24}. Independently enumerate their lower-envelope breakpoints over [0,1]. Between candidate phases with denominator 2v or v±w, every distance function is affine and their relative order is fixed. Evaluate the envelope exactly at every candidate phase, then on each linear segment [a,b] with endpoint envelope values L≤H its contribution to m_V(r) is:
- b−a for r≤L;
- (b−a)(H−r)/(H−L) for L<r<H;
- 0 for r≥H.
The derivative jumps at L and H are respectively −(b−a)/(H−L), +(b−a)/(H−L). Combine equal rational breakpoint heights before discarding zero jumps.

Both boards have max clearance1/14 and exactly six maximizing phases:
    1/14,3/14,5/14,9/14,11/14,13/14.
Both first slope jumps are 23324/6435 (equivalent to THM-593 coefficient 1666/6435 times 14). But the next nonzero jump for G is at 2/29, **above** 1/15. The exact first jump bank is:
```
A: 1/14:23324/6435, 1/15:9495/4004, 1/16:86048/45045, 1/17:485333/180180
G: 1/14:23324/6435, 2/29:29/60, 1/15:9495/4004, 2/31:31/84, 1/16:86048/45045
```
It follows that
    m_G(r)=m_A(r) for 2/29≤r≤1/14,
    m_G(r)−m_A(r)=(29/60)(2/29−r) for 2/31≤r≤2/29.

In particular the *first* curved-envelope distinction is at 2/29, not 1/15. The canonical addendum lists the correct extra breakpoint and numerical values but also claims the tie lasts throughout [1/15,1/14], which is inconsistent with its own table. Here is the corrected exact interval. At r=1/15 the excess is 1/900; exact values are m_A=1666/96525, m_G=7093/386100. At r=1/16 they are 11071/262080 and 2417/52416. At the first split r=2/29 both equal 1666/186615.

Our earlier [defect-five exact classification](https://github.com/eliottcassidy2000/each-problem/commit/d86a7c03387117c3b8e710f3041435ae75ba7c6f) removes the earlier finite-height caveat **within the defined consecutive-core family** (at most five strangers above13). Thus every tight member of that family has the same first slope, and AP is the strict smaller safe-measure carrier just below 2/29. This does not prove the same floor over unrestricted 13-speed sets, nor global AP/GW measure ordering at all thresholds merely from the first jump.

This is an audit of exact precedence and a new first-break calculation, not a new unit lemma or LRC solution.

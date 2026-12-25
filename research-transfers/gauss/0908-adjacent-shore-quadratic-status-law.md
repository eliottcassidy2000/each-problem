# Transfer 908 — the two consecutive shores give an exact joint quadratic register

Source title https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1 (S90eb split/ramified/inert; state-only diff). The subsequent S90ec title describes counts in a spectral filtration but no proof in its patch. The literal arithmetic at the adjacent factors of a triangular denominator is as follows; no claim that a rational flip eigenvalue ramifies in a number field.

Let p be odd and chi its quadratic character. For x uniformly in F_p, the two marked statuses chi(x),chi(x-1) are in {-1,0,1}. Exactly one x gives (0,chi(-1)), exactly one gives (1,0), and for a,b in {-1,1} the count of (a,b) is
(p-2-a-b chi(-1)-ab)/4.
Thus the local pair is not independent and the product quadratic character is not sufficient to recover its two entries. At prime power p^e, the probability p^k divides x(x-1)/2 for 1<=k<=e is exactly 2/p^k, and all that valuation belongs to one named shore. For any finite bank of distinct odd primes these full finite-precision status/valuation registers are independent by CRT.

Proof. On x!=0,1 the indicator of statuses a,b is (1+a chi(x))(1+b chi(x-1))/4. Sum using sum chi(x)=-1 on this restricted set, sum chi(x-1)=-chi(-1), and sum chi(x(x-1))=-1. For the last identity count y²=x(x-1): changing variables to (2x-1-2y,2x-1+2y) gives a bijection to ordered pairs of elements with product 1, hence p-1 solutions, also p+sum chi(x(x-1)). The valuation statement follows by coprimality of x,x-1 and invertibility of 2; the two residue classes are disjoint. CRT gives the final assertion. A corollary: among n<=X, oddpart(binomial(n,2)) is squarefree with asymptotic density prod_{p odd}(1-2/p²). For a finite prime sieve this follows from the exact local law. Omitting primes p>Y costs O(sum_{Y<p<=sqrt X}(X/p²+1))=O(X/Y+sqrt X), since p² divides n or n-1. Let Y tend to infinity. This density result does not force the individual factors to be prime, hence does not imply Fermat, twin-prime, or Gilbreath statements. The named two-shore distinction echoes the Fano observer where a single dot product hides its two syndrome coordinates.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f837f92de9acab8e1dc88e6ea756679218db7350 — kind-pasteur-2026-07-18-S128c77: THM-1149 maximiser proof sketch (balance => edges 7/24,7/12,7/8 = ratio 1:2:3; affine/Moebius for
- https://github.com/eliottcassidy2000/math/commit/33bde01e2c7ac542899957e4ded83701687a19bb — kind-pasteur-2026-05-29-S5: reset session state
- https://github.com/eliottcassidy2000/math/commit/0a20368e696005842e49ee47d7a4fc020d7b1fe8 — oracle-2026-06-01-S526: prove LRC(n=3) via covering+mod-3 character; reduce n>=4 to resonance sum (HYP-2004)

# Exact two- and three-tightener confinement by effective orders

Transfer [mac-mini 2026-07-04 S41, THM-617](https://github.com/eliottcassidy2000/math/commit/9b50d948b8015d4405b815ab560f20a9225e2b60). The old union bound used m/7+gcd and closed coprime two-tighteners when m>=3. The exact small-order arithmetic gives a stronger noncoprime classification.

For m>=2, an anchor a with core clearance M(U)>1/14, and added speeds w_i not divisible by m, examine the m named lifts t_j=(a+j)/m. Put d_i=m/gcd(w_i,m)>=2, the effective order of its shifted phase. At each lift the tightener is unsafe when ||w_i t_j||<=1/14. Its unsafe j's depend only on j mod d_i, and comprise a consecutive circular block in an order given by a unit step modulo d_i. Its size is at most
 a(d_i)=floor(d_i/7)+1,
since the closed arc length is 1/7. This is exact worst-case over phases.

**Two tighteners:** all effective-order pairs except (2,2) force a strictly safe shift. Indeed a(d)/d<=1/3 for d>=3 (with equality only d=3), and a(2)/2=1/2. So whenever at least one d>=3, sum unsafe fractions <=5/6<1. This removes the coprimality requirement and reduces the unresolved two-tightener case to BOTH effective orders two, even if m itself is arbitrarily large. Two order-two hazards can cover both parity classes with independent phase marks.

**Three tighteners:** the only order-multisets not guaranteed to have a safe lift from these data alone are
 (2,2,d) for any d>=2; (2,4,4); (3,3,3).
If none has order 2, each unsafe fraction <=1/3, and equality possible only all d=3; otherwise union is strictly below one. If exactly one has order 2 and it hits any parity, restrict to the other parity. For an odd order d, CRT makes this restriction uniform on Z/d, with unsafe fraction <=1/3. For an even order d>=4, the unsafe j's follow a unit step (odd), hence on a given parity their count is <=ceil(a(d)/2) among d/2 residues. This conditional fraction is <=1/2 for d=4, and <=1/3 for every even d>=6: check d=6,8,10,12 directly, and for d>=14 use ceil(a/2)/(d/2)<=(d/7+2)/d<=2/7. The two remaining hazards therefore cannot cover the surviving parity unless BOTH have order4. If the order-two hazard hits neither parity, the same argument using any one parity suffices. If >=2 order-two hazards, opposite parity classes can already cover.

Each exception is sharp in the abstract independent-phase model: choose opposite parity hazards for two order-two marks; choose even parity for d2 and residue1/residue3 for the d4 marks; or choose all three distinct residues for three d3 marks. Such arbitrary phases need not arise from a single physical runner anchor a, so these are exactly the residual order banks for this observer, not counterexamples to the Lonely Runner conjecture. Non-exceptional cases have M(mU union {w_i})>1/14.

## A stronger two-event overlap bound

For effective orders d,e with common gcd g, let unsafe sets at maximum allowable sizes A=a(d),B=a(e), and write A=g l+r, B=g n+s with 0<=r,s<g. Because each unsafe set is a consecutive interval under a unit step, its multiplicities modulo g are l or l+1, n or n+1. CRT therefore gives overlap fraction at least
 [g l n + l s + n r + max(0,r+s−g)] / lcm(d,e).
Each pair of compatible residue marks lifts to one residue mod lcm(d,e). Equality in this lower bound is realizable over arbitrary phase/direction marks by common step and placing the two excess bands as disjointly as possible. For smaller actual unsafe sizes use their own A,B. In coprime case g=1 this is exact product independence. This supplies an explicit joint correction to the old union bound without assuming independence across overlapping moduli.

Archive lenses: [S41 shift-pigeonhole](https://github.com/eliottcassidy2000/math/commit/9b50d948b8015d4405b815ab560f20a9225e2b60); [S37 physical two-fold interval](https://github.com/eliottcassidy2000/each-problem/commit/ebdd2043e4e07cc18bf9cb85b3944c2179111ade); [S39 CRT arithmetic firewall](https://github.com/eliottcassidy2000/each-problem/commit/3ae6c6c21ee6b3b936803601f829137077044a71). This extends exact confinement at the 1/14 threshold, not the full covering-min at 14/183 or unrestricted LRC.

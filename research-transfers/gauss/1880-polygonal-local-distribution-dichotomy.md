# Transfer 1880 — the polygonal ladder has an exact local permutation/quadratic dichotomy

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59190 (S501b). The additive-basis trichotomy becomes an exact finite local distribution for polygonal atoms P_k(x)=x+ (k−2)x(x−1)/2, k>=3. This explains a genuine difference between triangular and square bases without claiming a proof of the global polygonal theorem.

**Local classification for every prime power.**
- Odd p dividing k−2: P_k is a permutation of Z/p^a for every a>=1. Mod p it is x, and the derivative is 1 mod p; lifting one digit at a time gives a unique solution.
- Odd p not dividing k−2: complete the square. With A=(k−2)/2,B=−(k−4)/2 in the ring, P_k(x)=A(x+B/(2A))²−B²/(4A). Thus the distribution is exactly an affine unit scaling of the square distribution, not a free uniform atom.
- At 2, odd k: P_k is periodic modulo 2^a on x mod2^(a+1), and each residue occurs exactly twice, once for each parity of x. Indeed P_k(x)−P_k(y)=(x−y)[(k−2)(x+y)−(k−4)]/2; for x,y of the same parity the bracket is odd, so the map on each parity class is bijective onto Z/2^a. In particular this gives the sharp triangular uniformity.
- k≡2 mod4: write k=2m with m odd. P_k=(m−1)x²−(m−2)x has odd linear coefficient and even quadratic coefficient; the difference factor is odd for every pair, and it permutes every Z/2^a.
- k≡0 mod4: m even, A=m−1 odd and B=−(m−2) even, so choose c=(m−2)/(2A) modulo2^a; P_k=A(x−c)²−Ac². This is a translated unit multiple of a square. Consequently **exactly the k divisible by4 belong to the square-like 2-adic class**; all other polygonal bases have uniform atoms with the proper period.

For r named independent atoms, every uniform case gives exactly M^r/M solutions per target for period M (or (2M)^r/M in the odd-k dyadic case with period2M). In the quadratic case reduce to r squares by translation and scaling of the target. For odd p an explicit all-depth recurrence gives the full count B_a(T) of Σ x_i²=T mod p^a from the small prime field table B_1:
`B_a(T)=p^((a−1)(r−1)) [B_1(T mod p)−1[p|T]] + 1[p²|T] p^r B_(a−2)(T/p²), a>=2,`
where B_0=1. Each nonsingular vector modulo p lifts with r−1 freely chosen digits at each step by the nonzero derivative of a nonzero coordinate. The unique singular vector is all zero, and x=p y reduces the modulus by two; unused upper digit in each coordinate gives p^r lifts. This is an exact local distribution for any arity, including branches with repeated prime-power singularities. The global restriction to nonnegative atoms and the bounded representation theorem remain separate.

Replay: 216 complete local polygonal atom tables for k3..20,p=2,3,5,7,a1..3, checking uniform cases and dyadic affine-square cases. Also 6,090 exact square-sum recurrence entries for odd p3,5,7,11 and arities2..4 mod p²,p³. This is a concrete local-density bridge from the Hardy-Littlewood viewpoint to polygonal arity; prime representations and global additive number theory are not inferred from local density.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/371387b7beb25a9946cae4cf06f49b65e4b2b7dc — opus-2026-06-01-S528: polygon inside/outside — cascade threshold is observer richness >= 2
- https://github.com/eliottcassidy2000/math/commit/7f8fee999b278950d836f69e532986a3f76dbdba — klein-2026-07-12-S268: unify kps's t=1/14-blocked mechanism with covering-min 14/183 -- mechanism RIGHT, value 1/12 BACKWARDS (band-edge ceil(q/14)/q decreases in q => covering-min = most-blocked DC pushed to largest argq=183=Phi6(14), giving 14/183 not the small-q 2-block 1/12); resolve HYP-6180 collision (S267->6195, cont.52 keeps 6180); HYP-6200
- https://github.com/eliottcassidy2000/math/commit/0501e1800d24ea1af10a1f601dd04ae524fd8a54 — opus-2026-07-17-S355: close-out -- LRCSharpWallBound kernel-pure (THM-1012 wired into the Hunter assembly; second bridge discharged) + THM-964 note + picture row + HYP-7380 + session log
The observer-richness source distinguishes a local certificate from a global cascade; the covering-min and pair-independence discussions sharpen the same kind of exact local arithmetic rather than extrapolating empirical ranks.

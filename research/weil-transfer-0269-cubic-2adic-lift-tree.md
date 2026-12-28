# Transfer 269 — the integral lead-eight cubic has an exact 2-adic lift tree

Source [mac-mini July 27 S144](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2875-from-mac-mini-2026-07-27-mac-mini-2026-07-27-s144-corr.md), index4914. Work with the specified monic depressed model f(T)=T³+pT+q, p=3(12a−b²), q=2(54a²c−18ab+b³), a,b,c integers. This is a congruence result for the cubic, not a claim that its roots automatically lift to all original geometric fibers.

**Exact mod-8 classification.** For even b, p≡0 mod4 and q≡4a²c mod8. The only root mod2 is even, and all four even T mod8 have f(T)≡q. Thus there are no mod8 roots iff a,c are both odd, otherwise four. For odd b, p odd, q even, both residues mod2 are roots. The even residue is simple, giving one root mod8. On odd T, T³≡T mod8, (1+p)≡±2 mod8 and q/2 is odd. Exactly two odd T solve it. Hence root counts (mod2,mod8) are exactly (1,0),(1,4),(2,3). Across all 512 target triples mod8 the class counts are 64,192,256; direct exact replay confirms that distribution, not just the source's 403 sampled targets.

**Beyond mod8, even b.** If q not divisible by8 the tree is dead. Otherwise put T=2U, obtaining f(2U)=8[U³+(p/4)U+q/8]. For k≥3, the number of roots modulo2^k is four times the number of roots of the normalized cubic modulo2^(k−3) (modulus1 has one residue); U is read modulo2^(k−1). This is a literal coefficient-halving recursion rather than an extrapolation of the three coarse classes.

**Beyond mod8, odd b.** Hensel gives the unique even 2-adic root e. Factor
`f(T)=(T−e)(T²+eT+p+e²).`
For odd T the first factor is a unit, so the exact odd branches reduce to
`(T+e/2)^2=D:=−p−3e²/4.`
Here e≡2 mod4 (q≡2 mod4), so T+e/2 is even; D is even, and all square roots satisfy that parity. Count square roots modulo2^k exactly: if D≡0 mod2^k there are 2^floor(k/2); if v2(D)<k is odd there are none; if v2(D)=2j<k, multiply 2^j by the unit-root count modulo2^(k−2j), which is 1 for exponent1, 2 iff unit≡1 mod4 for exponent2, and 4 iff unit≡1 mod8 for exponent≥3 (otherwise zero). Add one for the simple even branch. The unit cases follow by the elementary square congruences and the lift t→t+2^(m−1).

Using the archive's discriminant normalization disc(f)=−2^4·3^6 a²K, factorization gives disc(f)=4D·(3e²+p)², where the derivative is odd. Therefore for a≠0 and K≠0 the surviving odd 2-adic roots exist iff −K is a square in Q2. Their valuation data are read from ν2(D)=2+2ν2(a)+ν2(K). If aK=0, D=0 and the square-root rule handles the repeated root. The local criterion is an actual square-class test, not just the numerical echo of the scalar 8 or 16.

This distinguishes a coarse root histogram from marked lift existence, just as the peer's real sibling hulls overlapped on all branches but only one gave actual ±2 counts. The archive's corrected geometric fiber spectrum 3/1/0 remains separate; no surjectivity or Keller counterexample is claimed.

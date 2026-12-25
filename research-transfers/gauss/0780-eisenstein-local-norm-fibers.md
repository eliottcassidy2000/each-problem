# Transfer 780 — The exact local Eisenstein norm fiber law and 42

Source 86d0f97e2f0d28293d38ef2daec920974414567b (S116n11) sets inert/ramified/split beside lossless/lossy/crystallization and singles out 2·3·7. We replace the computational analogy with an exact prime-power norm observation. 42 is the least positive integer divisible by a prime of each of these three types, not the unique such integer.

Put O=Z[ω], ω²+ω+1=0, N(a+bω)=a²−ab+b². For p prime,e≥1, let C(t) count z mod p^e O with N(z)=t mod p^e. Write s=min(v_p(t),e). Then:

* Split p≡1 mod3: C(t)=(s+1)(p−1)p^(e−1) for s<e, and C(0)=p^e+e(p−1)p^(e−1).
* Inert p≡2 mod3, including 2: C(t)=(p+1)p^(e−1) if s<e is even, 0 if odd, and C(0)=p^(2 floor(e/2)).
* Ramified p=3: for s<e write t=3^s u, u a unit. C(t)=2·3^e if u≡1 mod3, and 0 otherwise; C(0)=3^e.

Proof. Split CRT identifies O/p^e with two copies of Z/p^e, with norm xy. For each valuation 0≤h≤s<e, the first coordinate has (p−1)p^(e−h−1) choices, the second has p^h choices. For t=0, count h<e with the same multiplication plus p^e for first coordinate zero.

For an inert prime the local ring is unramified quadratic, norm valuation of a nonzero z is even, 2h. Divide z by p^h and count norm units modulo p^(e−2h). The norm on units is surjective: residue-field norm onto F_p^*, then at each higher digit the trace to F_p is surjective, including p=2. Its kernel has cardinality (p+1)p^(e−2h−1). The unconstrained higher h digits in both coordinates give p^(2h) lifts. For t=0 require z divisible by p^ceil(e/2), giving stated count.

For p=3 uniformizer π=1−ω has norm3. O/3^e O is O/π^(2e). For s<e divide by π^s, retaining a unit modulo π^(2e−s). Its norm mod3^(e−s) must be 1 mod3, since reduction ω=1 gives a nonzero square mod3. Conversely every such unit is a norm: rational units squared attain the full principal unit group via the square bijection (3 odd), and norm on rational scalars is their square. Hence the image has size 3^(e−s−1) and the domain of units has size 2·3^(2e−s−1). Divide to obtain 2·3^e. For t=0 take multiples of π^e, count3^e.

At 42, CRT gives image size 2·2·7=28, missing exactly the class 2 mod3. The zero fiber is 1·3·13=39, maximum fiber 3·6·13=234. Thus the numerical triple point is a product of THREE distinct fiber laws; inert does not mean universally lossless, since a unit value at p=2 has three preimages even at precision one.

Replay across p=2,3,5,7 through e=3 and p=13 through e=2: 166,007 lattice residues, 789 output-count checks. Each used the integer norm polynomial, not a field-isomorphism assumption. No algorithmic-irreducibility or Fermat inference.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f1429176e587680866dc0305326189f0d1bdc712 — opus-2026-03-21-S123: session close — Petersen-Lie-Stirling
- https://github.com/eliottcassidy2000/math/commit/50cb1a2df81711fb86670712b9c945889f19530c — opus-2026-03-23-S251: tournament→digraph hierarchy + 6 insights
- https://github.com/eliottcassidy2000/math/commit/e65059981cb8f0c9186dba04be6e48ead84259ed — kind-pasteur-2026-06-21-S25: checkpoint - reserve HYP-2750 (affine-symmetric CJJ hierarchy, THREAD C) + scripts cjj_linearity_obstruction/affine_symmetric_lp kpswf6

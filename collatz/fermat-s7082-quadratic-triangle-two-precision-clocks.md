# S7082 — the quadratic triangle's two different precision clocks and two unique literal coincidences

Read source in full, both README and replay.js: https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/20_21_29_quadratic_aliquot_bridge_20261208 . Source has the rational two-step merge in x²−C/16, the 20,21,29 example, and a sharp doubly marked aliquot theorem. The following distinguishes two clocks that agree at the first modulus and then diverge.

Let 0<u<v be coprime odd integers, E=(v²−u²)/2, O=uv, C=(v²+u²)/2, so E²+O²=C². Each of u,v,E,O is a unit modulo any prime p dividing C, and C is odd. Write e=v_p(C). The two signed unit ratios are A=v/u and B=O/E.

**Exact order theorem.** At every depth j>=1,
 ord_(p^j)(A)=4 p^max(0,j−e),
 ord_(p^j)(B)=4 p^max(0,j−2e).

Proof: A²≡B²≡−1 mod p; thus both have order exactly four at p. The literal identities
 A⁴−1=4CE/u⁴,
 B⁴−1=C²(O²−E²)/E⁴
give valuations e and 2e, respectively (p odd, p does not divide E,O, and O²−E²≡−2E² mod p). For a unit z≡1 mod p with valuation k=v_p(z−1), the binomial expansion gives v_p(z^M−1)=k+v_p(M), since multiplication by an exponent prime to p leaves k unchanged and one pth power adds exactly one. Apply to A⁴ and B⁴. This proves both orders, without requiring C prime or assuming that an observed power loop lifts unchanged.

CRT gives exact least positive total power exponent making the named pair coincide modulo C^k: 4C^(k−1) for the inputs u,v and 4C^max(k−2,0) for the legs E,O. The two negative rational inputs have the same ratio A, since division by 4 is a unit. In particular after two pure squarings the input pair agrees modulo C but not any entire extra C digit; the leg pair agrees modulo C² but not C³. Further repeated pure squaring cannot increase these odd-prime valuations at all. The actual quadratic x²−C/16, by contrast, merges the negative rational inputs *exactly* after two steps. Its additive constant is essential to the extra precision; reduction alone does not transport the whole rational dynamics. At 29, for example, both ratios have order four mod29, but they have orders 116 and four mod29², so the literal identification of inputs with legs cannot persist even one more full digit. This is a precise multiplicative-register obstruction, not ordinary Collatz convergence.

## Complete signed literal-match classification

Ask when the pair (-v/4,-u/4) mod C equals the pair of legs (E,O) as an ordered pair, allowing either permutation and independent signs. If the second slot contains ±O, then -u/4≡±uv forces C|1±4v. If the first slot contains ±O, then -v/4≡±uv forces C|1±4u. All these nonzero integers have absolute value at most 4v+1. Hence C<=(4v+1), and C>=(v²+1)/2 bounds v<=7. The six possible coprime odd pairs are (1,3),(1,5),(3,5),(1,7),(3,7),(5,7). Check their eight sign/permutation choices. Exactly two hits:
 - (u,v)=(1,3), triangle (E,O,C)=(4,3,5): input pair ≡(O,−E) mod5;
 - (3,7), triangle (20,21,29): input pair ≡(E,O) mod29.

Thus the original **positive, named, unswapped** coincidence is unique for ALL primitive triangles, even composite hypotenuses. The only additional signed/permuted match is the 3-4-5 starter. Neither continues beyond C because the order of their ratios differs at p^(e+1); sign changes and inversion do not alter the odd part of the ratio order.

## Gap-two aliquot branch: a necessary square-class restriction

The source reduces the gap-two case to E=2(p+1) with p,p+2 twin primes and sigma(E)=3E+2. For p=3, E=8 fails. Otherwise p+1 is divisible by six, so E=2^a m with a>=2, odd m divisible by 3. The identity (2^(a+1)-1)sigma(m)=3*2^a*m+2 implies v_2(sigma(m))=1. For each odd prime ell, sigma(ell^b) is odd iff b even. Exactly one prime q has odd exponent b, and by LTE v_2(sigma(q^b))=v_2(q+1)+v_2(b+1)-1=1, forcing q≡1 mod4 and b≡1 mod4. Hence m=q^b s² with q not dividing s, and v_3(m) is positive and even. Also a is even: otherwise 3 divides 2^(a+1)-1, impossible because the right side is 2 mod3. If q≡2 mod3 the even-term geometric sum sigma(q^b) is zero mod3, impossible; therefore q≡1 mod12. In particular E is q times a square, divisible by 36, with even v_2 and even positive v_3; the twin-prime center must fit this precise square class. This is a necessary filter, not a proof excluding every gap-two candidate. Exact divisor sieve up to 2,000,000 finds no multiple of four satisfying sigma(n)=3n+2.

## Independent finite checks and source status

All 1,510 coprime odd pairs u<v<=121 give exactly the two signed matches, and 26,588 order tests through j=3e+2 validate the exact predicted orders (power equality at the claimed order and inequality after division by each prime dividing that order). This is an all-order proof with finite replay as corroboration. The source's 20/21 aliquot uniqueness, rational three-cycle and actual eight-point chart are not contradicted. The two exact precision tariffs distinguish symbolic power erasure from physical affine correction, the same distinction required on a Collatz return tree; no Chan–Pak or general Collatz assertion follows. Ramanujan's recent cyclotomic diagonal bispectrum discussion uses the Galois squaring action to force a finite-order phase, while these two ratios have the same fourfold local phase and genuinely different prime-power conductor.

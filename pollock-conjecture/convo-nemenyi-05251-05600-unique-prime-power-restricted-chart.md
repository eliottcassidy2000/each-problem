# The sole prime power in the locally universal restricted Pollock chart

The passage at corpus lines 5251–5600 gives G(u)=36u³-u=F(6u), where F(x)=(x³-x)/6 is a shifted tetrahedral number. For u,v positive its factorization G(u)+G(v)=(u+v)(36(u²-uv+v²)-1) excludes every prime, despite universal congruence coverage. We sharpen the global obstruction to a complete prime-power classification.

**Theorem.** The only prime power in this positive two-term chart is 11^4=14641=G(4)+G(7), unique up to exchanging u,v.

Proof: write s=u+v>=2, d=u-v. If the product is p^a then s=p^b, b>=1, and B=36(u²-uv+v²)-1=p^c, c>=1, p odd and p !=3 because B≡-1 mod6. Since u²-uv+v²=s²-3uv, we have B=9s²+27d²-1 and  p^(2b)<B<36p^(2b). Thus c>=2b+1 and p<36. Reduction modulo p gives 27d²≡1 (mod p), so 3 is a quadratic residue modulo p. Also B≡-1 (mod3), so p≡2 (mod3) and c odd. The supplementary quadratic reciprocity law (3/p)=1 exactly for p≡±1 mod12 leaves only p=11 or 23 among primes below 36 with p≡2 mod3. For either, p²>36 forces c=2b+1. Hence

27d²=(p-9)p^(2b)+1.

At p=23 this is impossible already mod7: 6d²≡1 so d²≡6. At p=11 it becomes 27d²-2·11^(2b)=1, i.e. x²-6y²=3 with x=9|d|, y=11^b.

All positive integer solutions of x²-6y²=3 are x+y√6=(3+√6)(5+2√6)^j, j>=0. Indeed for y>=4, multiply by 5-2√6: x'=5x-12y>0, y'=5y-2x>0, and y'<y by sqrt6<x/y<5/2. The only solution with y<4 has (x,y)=(3,1), as direct squares show. Iterating proves the parametrization.

Set A=√3+√2>1, B=A²=5+2√6. With odd l=2j+1, y=y_l=(A^l-A^-l)/(2√2). In R=Z[√6], the identity

B^l-1=2(2+√6) B^((l-1)/2) y_l

shows that the 11-adic divisibility of B^l-1 equals that of y_l, because B is a unit and 2+√6 has norm -2. Mod 11 the polynomial of B is X²+X+1; B is not 1, so it has order three (6 is nonsquare mod11, so the residue field is F_121). Therefore 11|y_l iff 3|l. At l=3, y_3=11, thus B³-1 has exact valuation one. Binomial lifting at the odd unramified prime 11 gives v_11(B^(3r)-1)=1+v_11(r): for exponent coprime to 11 the linear term is a unit multiple of the old difference, and exponent 11 increases its valuation by one, all other terms having strictly greater valuation. Consequently if y_l is an 11-power, y_(3r)=11^(1+v_11(r))<=11r. Yet y_(3r)>r y_3=11r for r>1, by strict convexity of sinh on positive arguments (A^l-A^-l=2 sinh(l log A)). Therefore r=1, l=3, y=11, b=1. Then |d|=3 and the pair is (7,4) or its swap. The factors are 11 and 1331, giving 11^4.

This exactly classifies prime powers on a chart which remains locally surjective modulo every modulus by the original Dickson/Hensel argument. It is not Pollock's five-term global theorem and does not rule out any Fermat prime. It adds a concrete arithmetic obstruction strictly stronger than the original all-primes exclusion and links the Eisenstein norm factor, Pythagorean Pell scaling, and the primitive-prime return idea.
# S429: complete pure two-straddle sharp horizon for arbitrary powers

Anchor [archive S429](https://github.com/eliottcassidy2000/math/commit/923bc2258b8063ad02fa5d153464ae68ed6c7d70), which handles exponents 1,3. For P=p Z^a+q W^a+r Z^b+s W^b, 1≤a<b integers, any coefficients (zeros allowed), let g=gcd(a,b), L=(a+b)/g. Exact sharp detection horizon, meaning every two-sided P has a nonzero moment by this index and some two-sided P first fires at this index:
    H=6 if b=3a;
    H=max(4,L) otherwise.
This is quantitative restricted refinement of [Wilson's general two-variable theorem](https://arxiv.org/abs/2607.23887).

Set x=pq,y=rs,A=a!,B=b!. M2=2Ax+2By. If x=0 and M2=0 then y=0; to have both signs the remaining support is exactly one opposite-shore pair of unequal magnitude, and first moment L is a nonzero monomial. If both x,y≠0 and M2=0, substitute y=−Ax/B.

Unless b=3a there is no unbalanced charge relation contributing at length4 (primitive net relation length L≥3; adding opposite pairs changes length by 2). Hence M4=6(2a)! x²+24(a+b)!xy+6(2b)!y². After substitution the factor divided by 6A²x² is
    D=binom(2a,a)+binom(2b,b)−4binom(a+b,a).
Never zero: if b=a+1, binom(2b,b)/binom(a+b,a)=2 and the first ratio<1, giving D<0. If b−a=d≥2, second ratio=∏_{i=1}^d (2a+d+i)/(a+i)>2^d≥4, giving D>0. This establishes the universal four-read brake when both pairs live. 11175 exact binomial controls up to b=150, no exceptions.

**Exceptional ratio b=3a**, all a. Use A=a!, B=(3a)!, C=(2a)!, D=(4a)!, E=(6a)!, z=r q³, w=s p³. M4=6 C x²+24 D xy+6 E y²+4 B(z+w). Under M2=M4=0,
    z+w=−F x²/(4B), F=6C−24DA/B+6EA²/B².
M6=20 Bx³+180(5a)!x²y+180(7a)!xy²+20(9a)!y³+(30Dx+60Ey)(z+w).
After substitution coefficient of x³ is R=20B−180(5a)!A/B+180(7a)!A²/B²−20(9a)!A³/B³−(30D−60EA/B)F/(4B).
At a=1 R=−2160 (archive credited). At a≥2 R<0: divide by the magnitude 20(9a)!A³/B³ of the marked negative term, then discard every other negative contribution. Five positive ratios are at most
    (3/35)^(2a),
    9(1/3)^(2a),
    9(8/27)^(3a),
    (9/2)(3/4)^(5a)(2/9)^a,
    (9/2)(2/3)^(3a),
respectively. Check product-wise: numerator/denominator factorial ratios pair the factors of B/A with chunks of (9a)!/B for the first; (3a)!/a! versus (9a)!/(7a)! for second; two (4a)!/a! against consecutive denominator chunks of length 3a for third; (6a)!/a! and (2a)!/a! against length5a and a chunks for fourth; (6a)!/(3a)! against (9a)!/(6a)! for fifth. Each individual ratio increases with its position and is bounded by the stated endpoint. Sum at a=2 <0.53, decreasing for larger a, so cannot cancel the negative term. Exact numerator controls for a=1..100 all negative. This extends the archived two-straddle moment wall to every scaled exceptional pair.

Sharpness: L≥5 with b≠3a choose exactly a positive lower and negative upper term, first moment L. For b=2a (L=3), take p=q=1, r+s=0 and rs=−A/B, then M2=M3=0, M4≠0. For b=3a choose p=q=1, r+s=−F/(4B) and rs=−A/B by solving a quadratic. M2=M4=0, odd moments through5 vanish by normalized charge parity, M6≠0. These examples cover every case. The three-plus-straddle sharp horizon is not settled here.

Links S151 primitive-charge delay, S413 exceptional-shape read wall, S143 factorial valuation. Peer S137's disjoint-cycle tariff tracks pair-only terms versus mixed cycles; this is its factorial-moment analogue, not a combinatorial identity of tournaments.

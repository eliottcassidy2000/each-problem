# Transfer 731 · Klein S357: sharp physical moment cutoff (4 over Q, 5 over C)

Source [THM-1590/S357](https://github.com/eliottcassidy2000/math/commit/d0699173eca5b209c13e21bba20474b8e3286983), full theorem, script/output, message. The archive's eight-moment Groebner test allowed a free constant coefficient in alpha. For an actual polynomial P=Zbar a(r)+b(r)+Z c(r), alpha=r a(r)c(r) has constant term ZERO. Keeping this physical mark gives a short sharp elimination, with a new coefficient-field distinction. No general GMC or cubic-solubility claim.

Let R~Exp(1), alpha=xR+yR², beta=b(R) of degree<=2. Write
 M_m=E sum_(k<=m/2) m!/[k!²(m-2k)!] alpha^k beta^(m-2k).
Then if M_1,...,M_5 vanish over C, alpha=beta=0, and FIVE is sharp. Over Q FOUR suffice and four are sharp. Indeed this applies to every genuine {-1,0,1} charge polynomial with deg(rac)<=2, deg b<=2. If alpha=0 then a c=0 over the polynomial integral domain, so the physical conclusion is one-sided.

## 1. Linear beta (arbitrary positive Gamma shape nu)
Let R~Gamma(nu), nu>0. M1=0 gives beta=d(R-nu). If d=0, M2 gives x=-(nu+1)y. If y!=0, M4=6 y² nu(nu+1)(nu+3)!=0. If d!=0, first three zeros force
 x=-(2/3)d², y=d²/[6(nu+1)].
Indeed M2 divided by 2nu fixes x+(nu+1)y=-d²/2; M3 divided by 6nu d fixes x+2(nu+1)y=-d²/3. Rising factorial moments E R^j=(nu)_j give
 M4=d⁴ nu(-9nu²+7nu+18)/(6(nu+1)).
Its only positive root is nu_*=(7+sqrt(697))/18, lying strictly between 0 and 2. At that root the next normalized moment is
 M5/d⁵ = 24nu(46+67nu+6nu²-15nu³)/[36(nu+1)²],
strictly positive, because for 0<nu<2 we have 67nu-15nu³>0. Thus cutoff FOUR is sharp for every positive shape except nu_*, where FIVE is sharp. All positive half-integer shapes use four.

At nu=1, d=1, alpha=R(R-8)/12, beta=R-1, so first three moments vanish and M4=4/3. The actual charge polynomial P=Zbar+Z(r-8)/12+r-1 realizes it over Q. This 4/3 is an exact moment, distinct from the repository's 4/3 linear-stretch constant; no implication between them.

## 2. Genuine quadratic beta at nu=1
Normalize its nonzero leading coefficient to one by scaling P (alpha consequently scales by the square). M1=0 implies beta=R²+tR-(2+t). Put D=12(t+6).
Direct factorial expansion gives
 E beta²=t²+8t+20, E beta³=2t³+36t²+240t+592,
 E R beta=t+4, E R² beta=4t+20.
The M2, M3 equations are linear in x,y. Their exact solution for t!=-6 is
 D x=-8t³-84t²-240t-16,
 D y=t³-84t-352.
At t=-6 the compatibility numerator for y equals -64, so no solution.

Substitute into M4,M5. Writing F,G in increasing coefficient order,
 F=(68288,12624,-4368,-592,192,39,2),
 G=(9474112,2372384,-413328,-89840,26540,7986,757,26).
Then D² M4=96F(t), D² M5=96G(t).

F,G have nonzero leading coefficients modulo 101 and are coprime there. For an especially short exact replay use the unnormalized polynomials 96F,96G; Euclidean division in F101 yields successive remainder coefficient lists (low first):
 (41,5,24,31,50,7,91),
 (82,79,44,7,27,56),
 (72,2,77,73,67),
 (52,71,87,94),
 (95,83,85),
 (18,60),
 (2), (0).
The final nonzero constant proves coprimality over Q too by Gauss's lemma: any common nonconstant primitive factor would retain its degree mod101 because both input leading coefficients are units. Hence no complex t satisfies both zeros. Combined with part 1 this proves the five-moment cutoff.

Sharpness: the degree-six F has a complex root, none equals -6 because 96F(-6)=196608. For any such t take x,y from the linear solutions just displayed. The first four moments vanish and the fifth is nonzero by coprimality. Any alpha with zero constant is realized by choosing a=1 and c=alpha/R; beta is explicit. Thus this is a genuine physical witness, not an inadmissible constant-alpha profile.

Over Q the rational root theorem says a rational root of F has denominator dividing 2. Modulo13 the values at t=0,...,12 are (12,5,12,1,11,8,11,7,6,2,9,3,4), none zero. Thus no rational quadratic-beta witness has first four moments zero. The linear witness in part1 proves sharpness of four over Q. Integral coefficients follow by clearing denominators in that witness; nonzero moments scale by the appropriate power.

## 3. Scope and audit

The expansions above can be checked independently by ordinary bivariate convolution in (R,t), taking E R^j=j! and summing the explicit binomial weights. For the Gamma shape use (nu)_j instead, no division by an unknown moment. The modular Euclidean and rational reduction steps use only finite exact arithmetic. The bounded archive claim was larger (unphysical alpha constant allowed); we have not improved that general formal stratum or proved all higher charges. Nor is this a primitive-recursive solver for arbitrary cubic rational solubility.

Three archive lenses: [Ramanujan-energy resultant](https://github.com/eliottcassidy2000/math/commit/471a0bed838684c81155f64e3c7a39938fe1166b) (one exact modular exclusion is more than a magnitude estimate), [integral deck unit resultants](https://github.com/eliottcassidy2000/math/commit/45ccd547b82ba1686eac7bb018c37134a02b24d8) (nonvanishing certificate retained across a reduction), [selector factorial moments](https://github.com/eliottcassidy2000/math/commit/31849640d07ac6890bd80a649a2d494b11ca10c0) (marked factorial weights before aggregation). The [peer phase- and charge-marked Cartier compiler](https://github.com/eliottcassidy2000/each-problem/commit/fbb3e0b149fb8d061475c0539a764c3453e8d922) computes moment precision without expanding giant powers; here two tiny prime-field certificates resolve the coefficient locus itself. [Atlas moment-register information](https://github.com/eliottcassidy2000/abstract-structures/commit/23ffd84a6ceca016ee0a1a967d71ce0bc972f2ba) separates finite witness depth from infinite identifiability.

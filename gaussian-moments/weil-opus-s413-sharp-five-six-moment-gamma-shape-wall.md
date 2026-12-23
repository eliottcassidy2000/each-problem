# S413 — exact finite moment horizon in the linear ternary bank, including one exceptional gamma shape
Historical [S413](https://github.com/eliottcassidy2000/math/commit/7fef3a488819ca95a1321086c4d7e01adf7d4231) used saturation in six coefficient variables at Gaussian degree<=1. We eliminate all coefficients by the product h=sAC (also discovered in historical S414), and give sharp finite horizon including an exceptional positive real shape. Archive roots: [S149 five-moment counterexample and sixth residue](https://github.com/eliottcassidy2000/each-problem/commit/d39fdb033f848c067950ae0574e7247910fdf787), S150 both-shore product compression, S413 Rabinowitsch elimination. Peer S5907's Newton residual slot lattice distinguishes actual simultaneous polynomial conditions from independent pair constraints.

Let s=ZW circular radius with Gamma(alpha) law, alpha>0. P=ZA(s)+B(s)+WC(s), each A,B,C of degree at most1, complex coefficients. Set h=sAC, degree<=3 and zero constant. Then moment
  M_m=sum_(2j+r=m) m!/(j!² r!) E[h^j B^r].
This identity is formal and exact; every h of this shape factors as s AC over C. We solve B nonzero, then complete alpha=1 case including B=0.

## B nonzero: five moments generically, sixth at a unique shape
M1=0 forces B=b(s−alpha), b≠0; scale P so b=1. Put u_j=h_j (alpha)_j for j=1,2,3. M2=M3=0 gives
   sum u_j=−alpha/2, sum j*u_j=−alpha/3
using E[s^j(s−alpha)]=j(alpha)_j and E B³=2alpha.
So set u_3=alpha t. The entire remaining system is one parameter:
   h=(t−2/3)s + (1/6−2t)s²/(alpha+1) + t s³/[(alpha+1)(alpha+2)].
Define K=6(alpha+1)(alpha+2), H=Kh. For m=4,5,6 put F_m=K^floor(m/2) M_m. Explicit recurrence
   F_m= sum_(j<=floor(m/2)) [m! K^(floor(m/2)−j)/(j!²(m−2j)!)] E[H^j (s−alpha)^(m−2j)]
with E s^k=(alpha)_k computes integer polynomials. Write F4=a t²+b t+c, F5=d t²+e t+f. Their resultant is
  (af−cd)²−(ae−bd)(bf−ce)
  = 26873856 alpha^4(alpha+1)^4(alpha+2)^6 R(alpha),
where R(x)=196425x^6+1487840x^5+3296364x^4+784748x³−4285641x²−3868180x−799140.
R has exactly one positive root alpha*=1.1696947617106237... by Descartes' sign rule plus sign change R(1)=−3187584,R(2)=93523824. Leading t² coefficients positive at alpha>0, so there is a common root t iff alpha=alpha*. The linear combination aF5−dF4 has coefficient den=ae−bd, all negative nonzero terms as polynomial in alpha (see certificate below), thus at that shape t=num/den=(cd−af)/(ae−bd) is uniquely forced. Consequently every shape except alpha* has sharp horizon5 if B≠0 (first4 can always vanish by solving F4, which has degree2; any resulting h=sAC factors). At exceptional alpha* the first5 vanish for that unique normalized (h,B), but sixth cannot vanish as follows.

### Exact exclusion of sixth at exceptional shape
Compute E6=den³ F6(num/den). Its gcd with R is 1 over Q: modulo101 the Euclidean degree sequence is 36,6,5,4,3,2,1,0, final nonzero constant22 (unnormalized). The degrees of E6,R are preserved on reduction. Thus no common root in C. To make the certificate independently replayable, polynomials in alpha in the following lists use ascending coefficient order:
 den=[0,0,-375736320,-1800299520,-3592512000,-3862183680,-2412115200,-874333440,-170138880,-13685760]
 num=[0,0,51840000,215156736,340526592,231040512,16220736,-72347904,-44779392,-11052288,-1010880]
 R mod101=[73,19,92,79,27,9,81]
 E6 mod101=[0,0,0,0,0,0,0,29,9,65,96,25,99,86,43,0,57,96,11,63,89,6,26,4,2,14,4,65,68,54,14,10,72,56,69,36,51].
These lists come from the displayed moment recurrence and direct convolution, not numerical Groebner guesses. The gcd over F101 implies the characteristic-zero gcd because neither leading coefficient vanishes in this reduction. The exceptional shape therefore has a sharp sixth-moment horizon with B nonzero.

At alpha=1, equivalently use t_old=2t: scaled F4 polynomial 4+39t_old+9t_old², F5 polynomial 52+585t_old+360t_old²; eliminating gives t_old=−36/325 with F4 numerator −22136/325² nonzero. Thus the ordinary Gaussian B≠0 horizon is exactly5, rather than the six-equation saturation; Wilson's general all-degree result is credited.

## B=0 at ordinary alpha=1
For completeness the whole original Gaussian degree<=1 family (including B=0) has sharp horizon6. First2,4,6 moments correspond to E h, E h², E h³. If h cubic normalize h3=1, use E h=0 to write h=s[(-6−2z)+zs+s²]. Then E h²=8(z²+15z+63), and the remainder of E h³ modulo z²+15z+63 is 66096+7776z. The quadratic roots are nonreal, so cannot annul this real linear remainder. This is exactly the prior S149 delayed witness (credited), now integrated into the full sharp horizon. If h degree2 normalize leading coefficient1, E h=0 gives h=s(s−2), E h²=8; if degree1, E h=0 forces zero. A root of z²+15z+63 supplies a genuine nonzero h with moments1,2 zero, hence P's first five zero and sixth nonzero. Thus B=0 and h=0 are forced by six reads at alpha=1. We do not classify B=0 for every nonunit shape in this session.

Scope: finite local moment certificate for the stated support, not a new proof of general GMC(2) (already Wilson). Novel shape wall in the marked finite horizon, not a counterexample to infinite nullness.

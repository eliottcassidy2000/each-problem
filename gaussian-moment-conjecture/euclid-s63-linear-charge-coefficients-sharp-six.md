# S63 transfer: full complex linear-coefficient three-charge closure, sharp six-moment cap

Source [death-star S63](https://github.com/eliottcassidy2000/math/commit/3757447110b5b43d95782c2b5170431e0f7c7e50), full reflection, exact scripts and output read. The archive proved constant a,c and linear b, checked a finite integer coefficient box when all three were linear, and placed the remaining cases in a resurgent regime. Here all complex coefficients in that whole linear box are handled algebraically, with a sharp horizon. A separate closed-form radial-average calculation extends the convergent **formal moment series** farther than the archive claimed. No unrestricted Gaussian/Jacobian conjecture follows.

Use u=ZW, E[Z^i W^j]=delta_ij i!, P=a(u)W+b(u)+c(u)Z. Set H=u a c. All moments are

    E[P^m]=sum_{j=0}^{floor(m/2)} m!/(j!²(m-2j)!) E[H^j b^(m-2j)],

where E[u^k]=k!. This argument uses charge-zero selection, no infinite integral.

## 1. Entire linear-coefficient family

Assume deg b<=1 and deg H<=3, H(0)=0. This covers arbitrary a,c each of degree at most one, and more generally their product of degree<=2. Put b=b0+b1 u, H=A u³+B u²+C u.

**Theorem.** E[P^m]=0 for m=1..6 iff b=0 and H=0, i.e. b=0 and a c=0. The cap six is sharp over complex coefficients.

First moment imposes b0=-b1. If b1!=0, scale P by 1/b1 so b=u-1, and scale H by 1/b1²; rename its coefficients A,B,C. The second and third equations are

    6A+2B+C=-1/2,
    18A+4B+C=-1/3.

Set T=12A. Then B=(1-6T)/12, C=(-8+6T)/12. Substituting directly into the moment polynomial gives

    E[P^4]=(192+1872T+432T²)/144,
    E[P^5]=(2496+28080T+17280T²)/144.

The first zero demands q=9T²+39T+4=0, the second demands r=360T²+585T+52=0. Their difference r-40q=-975T-108 would force T=-36/325. But q(-36/325)=-22136/105625!=0. Hence this branch cannot have its first five moments all zero.

If b1=0, also b0=0. The odd moments are then identically zero. The second requires E H=0, or C=-6A-2B. If A=0, E H²=8B², so moment four forces B=C=0. If A!=0, put T=B/A and divide H by A. Direct factorial arithmetic gives

    E H²/A² = 8(T²+15T+63),
    E H³/A³ = 240T³+7056T²+74736T+283824.

Modulo T²+15T+63 the latter is 7776T+66096. Simultaneous vanishing would force T=-17/2, but T²+15T+63=31/4 there. Thus moments four and six cannot both vanish unless H=0. The converse is immediate from the one-sided charge support.

Sharpness: take b=0, A=1, T either root of T²+15T+63, H=u(u²+Tu-6-2T). Factor the complex quadratic as a(u)c(u), both linear. Then moments one through five vanish, and sixth is nonzero. This is a physical polynomial (not just a fake radial pair).

For the lower-degree subfamily deg H<=2, the cap is four: in the branch b1!=0 we have T=0 in the expression for fourth moment, which gives 4/3 after the first three vanish; in the branch b1=0, E H²=8B² in the notation above. Sharp example b=0,H=u(u-2), a=u-2,c=1. This even covers some actual cubic P.

Independent exact replay: for each integer T from -50 through 50 compute the full charge-zero moment polynomial with b=u-1 and H=(T u³+(1-6T)u²+(-8+6T)u)/12, scaling by 12^m to use only integers. All 505 first-five moment identities agree with the formulas. The symbolic argument covers complex T, not just the replay bank.

## 2. The convergent radial bank extends to quadratic H, without illicit absolute-integral assumptions

Write b=b0+b1 u and H=A u²+B u. Put s=1-b1 t, Delta=sqrt(s²-4At²) with Delta(0)=1. As a formal power series (which is in fact convergent near zero),

    sum_{m>=0} E[P^m] t^m/m!
       = exp(b0 t+(B/(2A))(s-Delta))/Delta              (A!=0).

For A=0 its limit is exp(b0t+B t²/s)/s, the archive formula. The proof comes from the convergent radial integral after angular averaging,

    exp(b0t) integral_0^infty exp(-s u) I0(2t sqrt(Au²+Bu)) du.

For small |t|, |I0|<=exp(2|t| sqrt(|A|u²+|B|u)) gives absolute integrability in u. Thus the angular-first calculation and coefficientwise radial integration are legitimate. It need not be the absolute Lebesgue expectation of exp(tP) on the whole plane when P has cubic terms: the angular-first average may have cancellations. This distinction is essential.

For A!=0 set q=A t², h=B/A, x=q/s². Expand I0 and collect the coefficient of h^l. Using the factorial radial integral, it is

    (q/s)^l/(l! s) sum_{k>=0} binom(2k+l,k) x^k.

The sum equals Catalan(x)^l/sqrt(1-4x), where Catalan(x)=(1-sqrt(1-4x))/(2x). For l>0 this follows from Lagrange inversion [x^k]Catalan(x)^l=l/(2k+l) binom(2k+l,k) and 1+2x Catalan'/Catalan=1/sqrt(1-4x). The l=0 case is the central binomial series. Summing the exponential in l gives the displayed expression. This extends the archived radial convergence regime to every deg H<=2, i.e. deg(ac)<=1, even when a or c is nonconstant. It is another literal Catalan mechanism separate from the preceding [sharp quadratic spectral Catalan classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/c78e8ce2f02ff5fb6113a9afe0decc517eb7f109).

## 3. Scope and links

The [hidden mixed direction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/hidden-mixed-direction/README.md) motivates eliminating actual coupled coefficients, rather than inferring a joint nullcone from a finite integer box. Three historical bridges: [Catalan triangle](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/04-computation/catalan_triangle_23.py), [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [reflected finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). The peer [two-mark spectral Narayana refinement](https://github.com/eliottcassidy2000/each-problem/commit/c40fd9f6a0f9ef505805ed5dcdb09c235a42a734) is a separate Catalan realization. This proof closes the complete complex-coefficient S63 linear stratum at six, and supplies the exact radial-average Catalan series for H quadratic. It leaves deg H>=4 or deg b>=2 (except previously proved special strata) unresolved.

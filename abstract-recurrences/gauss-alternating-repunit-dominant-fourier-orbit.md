# Alternating-repunit convolution: exact dominant nontrivial Fourier orbit

Source [even alternating-repunit plateau and binary spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_alternating_repunit_even_binary_threshold/README.md). Its exact extremal plateau and b=2 convolution motivate the large-m spectral question. For every radix b>=3 and r>=1, M=b^r+1, we determine the largest nontrivial Fourier modulus of one independent binary-digit word in Z/M and its full equality set.

Let mu be the law of sum_i epsilon_i b^i, i=0,...,r-1, with fair independent bits. Its normalized Fourier modulus at t is product_i |cos(pi b^i t/M)|. **Theorem:** the maximum over t!=0 is
 rho=prod_(j=0)^(r-1) cos(pi b^j/M),
 attained exactly at t=±b^j mod M. In particular the source's m-fold fiber law has chi² relative to uniform asymptotic to 2r rho^(2m) as m→infinity for fixed b>=3,r. This goes beyond the b=2 case, where every nonzero Fourier modulus is equal and no unique orbit occurs.

**Proof.** Use centered representatives k_i≡b^i t mod M with |k_i|<=M/2. If some cos term is zero its modulus is strictly below rho. Otherwise representatives are unique; k_r=-k_0. Put x_i=|k_i|/M, h(x)=-log cos(pi x) on [0,1/2). The log-cost to minimize is sum_i h(x_i). Each nonzero wrap, meaning b k_i-k_(i+1) a nonzero multiple of M, satisfies b x_i+x_(i+1)>=1. At least one wrap occurs since b^r k_0=-k_0 cannot hold as integers for nonzero k_0.

If there is only one wrap, rotate the orbit to start immediately after it. The remaining r-1 transitions multiply the signed representative by b exactly, so absolute values have the form |u|, b|u|,...,b^(r-1)|u| for a nonzero integer u. Strict monotonicity of h shows the unique best such orbit has |u|=1. It is the displayed candidate, and those 2r different residues indeed all lie in that orbit up to sign.

We prove that two or more wraps cost strictly more. For later use, the candidate cost satisfies
 H_* <= 9 log(2)/(b²-1) < 6.24/(b²-1).
In fact h(x)/x² increases on [0,1/2), since h'(x)/x=pi tan(pi x)/x increases, and h(1/3)=log 2. All candidate x_i<1/b<=1/3 and sum x_i²=(b^(2r)-1)/[(b²-1)(b^r+1)²]<1/(b²-1). Also h(x)>=pi² x²/2+pi^4 x^4/12: tan y>=y+y³/3 for 0<=y<pi/2, by differentiation or the Taylor series with nonnegative coefficients. These elementary bounds suffice except two explicitly treated tiny cases.

If two wraps have disjoint endpoints on the cyclic index set, Cauchy–Schwarz gives x_i²+x_(i+1)²>=1/(b²+1) for each. Hence cost >=pi²/(b²+1)>6.24/(b²-1) for b>=3 (use pi²>9.8 and check b=3, then the ratio improves).

If r>=3 and two wraps meet at one site, their constraints b a+x>=1 and b x+c>=1 imply b a+(b+1)x+c>=2. Cauchy gives a²+x²+c²>=2/(b²+b+1), hence cost >=pi²/(b²+b+1). For b>=4 this is greater than 6.24/(b²-1), since 9.8(b²-1)>6.24(b²+b+1) already at4 and thereafter the difference increases. At b=3 use the quartic term and sum x^4>=(sum x²)^2/3 on the three sites. The cost is >=pi²/13+pi^4(2/13)²/36 > 0.817 > 6.24/8, again strictly larger.

If r=2 and both wraps occur, the two constraints imply x_0+x_1>=2/(b+1), and convexity gives cost >=2h(1/(b+1))>=pi²/(b+1)^2. For b>=5 this exceeds 6.24/(b²-1). For b=3 the actual candidate is h(3/10)+h(1/10) <0.54+0.0624=0.6024 <9.8/16, using cos(3pi/10)=sqrt(10-2sqrt(5))/4>exp(-0.54). For b=4 its cost is less than h(1/4)+h(1/16)<0.347+6.24/256<9.8/25. For r=1 there cannot be two wraps. This exhausts the cases, proves strict separation, and identifies the equality set.

Finally Plancherel gives the exact relative chi-square of the m-fold convolution as sum_(t!=0)|hat(mu)(t)|^(2m). By the equality classification and the strict finite gap to all other t, its asymptotic is 2r rho^(2m). The centered fiber counts themselves can have signed cancellation among these leading modes; the chi-square statement does not assert a specific maximizing residue after the short-binomial plateau.

Numerical control: b=3,...,12 and r=1,...,5 whenever b^r+1<=250000; the direct modulus scan returned precisely the 2r candidate residues in every tested case. The inequalities, not the numerical scan, prove the all-radix result.

Three archive joins: [central-binomial arithmetic edge](https://github.com/eliottcassidy2000/math/commit/8f9a8cc715ad36ea8f67272e95957befe40504e6), [antipodal contact-word height inversion](https://github.com/eliottcassidy2000/math/commit/828ee42007e43db0f66b9bbaf26da042e4041da1), and [C5 group-algebra character bridge](https://github.com/eliottcassidy2000/math/commit/072cd911c3a6c36b9b040c9d142bb21b8baf1d55). Euclid's [exact pair nesting phase law](https://github.com/eliottcassidy2000/each-problem/commit/14c87eb59bfadb18514d1096287df3c3572dc402) likewise retains wrap/phase information rather than only a ratio. Our separation is a strict orbit optimization, not a Collatz, Lonely Runner or pi digit claim.

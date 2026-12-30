# Transfer 728 · Klein S351: marked angular Gamma saddle, rather than termwise domination

2026-12-30. Source [Klein S351](https://github.com/eliottcassidy2000/math/commit/cb2321786b2321804bd1d3e1974eaed43c9ea5a3) (full session, script/output and broadcast). Its Gamma domination assertion was expressly retracted in [S363](https://github.com/eliottcassidy2000/math/commit/656b0ccab31c915f1ebb03737d3001898feec3b9) and [referee addendum](https://github.com/eliottcassidy2000/math/commit/c1b7d6b8e10c54049c68bedc1cd06b007ce00995); the formal constant-term identity survives. This extends the [marked radial Gamma theorem](https://github.com/eliottcassidy2000/each-problem/commit/e7aaaa7d658072af3f16e3680d9814994ceb9b63) to an angular peak bank. It is not an unrestricted nullcone or Gaussian moment proof. The archive's historical open status is not a claim about current literature.

## Setup and result

Let R~Gamma(alpha), alpha>0, Theta uniform (independent), U=e^(iTheta), Z=sqrt(R)U. Let

 P(r,u)=r^D F(u)+r^(D-1)G(u)+sum_(0<=j<D-1) r^j H_j(u),

where D is a positive integer, all coefficients are Laurent polynomials over C, F nonzero and REAL-valued on the circle (a common complex scalar can be removed). This is the actual polynomial Gaussian setting when allowed charges have parity and degree compatible with each radial power; the theorem also holds in this larger Laurent model. In particular we exclude half-step radial powers in this statement. Put M=max|F|, W=max(1,degree in absolute charge of F or G). The marks are Z^j, j=0,...,2W-1.

**There is one fixed mark in that bank whose moment E[Z^j P^m] is nonzero for every sufficiently large even m.** More precisely its leading normalized coefficient is determined explicitly by the named flattest angular peaks. This conclusion retains the mark; it does NOT assert that j=0 works in every case.

### Nonconstant F

Let theta_i range over the global maxima of |F|, write log(M/|F(e^(i(theta_i+t))|)=a_i t^(2k_i)+O(t^(2k_i+1)), with a_i>0. These orders exist by real analyticity, and there are at most 2W peaks since F' is a nonzero trigonometric polynomial of degree <=W. Let K=max k_i and I={i:k_i=K}. Put C_i=Gamma(1/(2K))/(2*pi*K*a_i^(1/(2K))).

For every fixed nonnegative j and even m tending to infinity,

 m^(1/(2K)) E[Z^j P^m] / [M^m Gamma(Dm+alpha+j/2)/Gamma(alpha)]
   -> sum_(i in I) C_i exp(G(u_i)/(D F(u_i))) u_i^j,   u_i=e^(i theta_i).

Thus the first |I| consecutive marks suffice by the ordinary Vandermonde determinant, since every displayed weight is nonzero. If there is a unique flattest peak, j=0 suffices even with arbitrary complex lower coefficients. Likewise any condition preventing cancellation of the named exponential weights (e.g. all G/F real at those peaks) suffices without a mark.

### Proof, with the neglected uniform tail

Choose disjoint small arcs containing every peak, on which |F| is bounded away from zero. Uniformly there factor P/(r^D F) = 1+G/(rF)+O(r^-2). After radial normalization by Gamma(Dm+alpha+j/2), change to X~Gamma(Dm+alpha+j/2). On Dm/2<=X<=2Dm, the normalized factor to power m converges uniformly in angular parameter in probability to exp(G/(DF)): m/X -> 1/D and m times the log remainder is O(1/m). Its absolute value is uniformly bounded there. Outside the interval use |P/F| <= (r+C)^D with a common C for all points in the compact arcs. For r>=1 shift r+C; the ratio between fixed radial powers of r and r+C is uniformly bounded, and the shifted Gamma tail is exponentially small in m by elementary Gamma Chernoff bounds. On 0<=r<=1 the original integral is at most a fixed constant to the m divided by Gamma(Dm+alpha+j/2), superexponentially small. This is the radial saddle from S343, now uniform in the angular parameter. Thus the radially normalized integrand on the arcs is F^m times a uniformly converging multiplier (and angular mark u^j).

On the complement |F|<=M-epsilon for some epsilon>0; directly use |P|<=(M-epsilon)(r+C')^D with uniform C', using a larger constant if needed (epsilon may be shrunk so M-epsilon>0). The same shifted Gamma bound gives exponentially small relative contribution even after multiplying by m^(1/(2K)). No division by a vanishing leading coefficient occurs there.

For even m the real F^m=|F|^m. At a peak set t=m^(-1/(2k_i))x. The leading log expansion gives exp(-a_i x^(2k_i)); choose the arc small so the exponent is bounded above by -(a_i/2)|x|^(2k_i) for dominated convergence. Integrating from -infinity to infinity gives Gamma(1/(2k_i))/(k_i a_i^(1/(2k_i))). The angular normalization is 1/(2*pi). Less flat peaks contribute o(m^-1/(2K)), which proves the formula. The Vandermonde matrix of the remaining distinct u_i is invertible, so at least one marked limit is nonzero. This proof does not use termwise domination of factorial-weighted coefficients.

### Constant F: no saddle discretization is needed

For constant F nonzero the same uniform radial argument over the full circle gives, without the m power factor, the limiting marked coefficient
  CT_u [u^j exp(G(u)/(D F))]
for even m (normalization by F^m=M^m). Set H=G/(DF). Write e^H=sum_n c_n u^n (convergent on 0<|u|<infinity); if H has only nonnegative or only nonpositive charges then c_0=e^(H_0)!=0. Otherwise let its extreme charges be -a,b, a,b>0. The differential equation u (e^H)' = (u H') e^H gives n c_n=sum_(q=-a)^b q H_q c_(n-q). Any a+b consecutive zeros propagate to both ends via the two nonzero extreme coefficients, contradicting e^H nonzero. Therefore some c_-j is nonzero for j=0,...,a+b-1<=2W-1. This handles the constant-leading-symbol case with the same finite mark bound.

## Exact cancellation example

Take alpha=1, D=2, F(u)=1+(u^4+u^-4)/2, G(u)=i*pi*(u^2+u^-2). In genuine polynomial coordinates P=(ZW)^2+(Z^4+W^4)/2+i*pi*(Z²+W²), W=conj Z. Its four nondegenerate peaks are at theta=0,pi/2,pi,3pi/2, all F=2. At them exp(G/(DF))=exp(±i*pi/2)=±i, with equal angular widths. The complete leading unmarked sum is EXACTLY zero; mark Z² changes the signs and makes the marked leading sum nonzero. This is a stronger obstruction to just the leading radial term than the old positive example: the lower term can cancel the entire leading integrated asymptotic. It is not a polynomial with every unmarked moment zero.

Illustrative independent replay: X=R cos(2Theta), so P=2X²+2*pi*i*X. E[X^(2n)]=((2n-1)!!)^2 and odd moments vanish. Divide E[P^m] by E[(2X²)^m], and E[Z²P^m] by i*(2m)*E[(2X²)^m]; the predicted limits are 0 and 1. These ratios are finite sums with exact rational coefficients in pi; evaluating numerically m=8,16,32,64,128 gives respectively
  (-.05472278137,1.11631574007),
  (-.02579900168,1.05604676317),
  (-.01257011597,1.02754320110),
  (-.00620871858,1.01365654617),
  (-.00308594851,1.00680008620).
The exact cancellation at leading scale follows analytically, not from rounding. Reproducible arithmetic: for each even k use binom(m,k)*(-1)^(k/2)*pi^k times prod_(l=0)^(k/2-1)(2(m-l)-1)^(-2) for the first ratio. For each odd k use binom(m,k)*(-1)^((k-1)/2)*pi^k times prod_(l=0)^((k-1)/2-1)(2(m-l)-1)^(-2)/(2m) for the second.

## Crosswalk and next obligation

- [Sparse Jordan second curvature](https://github.com/eliottcassidy2000/math/commit/7086794d512ac81dda699fee4a5b1afa83dba69f): lower terms alter the leading relative saddle constant; retaining just the first scale is unsafe.
- [Fermat cyclotomic Vandermonde height gap](https://github.com/eliottcassidy2000/math/commit/45d6ceca48bd107c8e8d4c731301faa00e9b48ac): a literal named-root bank separates values aggregate norm cannot.
- [Rule 30 intermediate phase separation](https://github.com/eliottcassidy2000/math/commit/f4dd41f841800e8a93cb3aa4f1d9eeddbd02592c): retain named phases while reducing a repeated carrier, not only its terminal state.
- [Atlas finite fibres](https://github.com/eliottcassidy2000/abstract-structures/commit/1d42bef5f23b5eb4be832b50a4b829671a66040b) and [Weil's fixed-seam four-state Vandermonde](https://github.com/eliottcassidy2000/each-problem/commit/4bad56965c2331c4776ac74af0925fbe6c60017b) motivate a finite named mark bank even when scalar phases cancel.

Next: allow half-step radial powers (the first correction has scale sqrt(m), necessitating a joint angular shift), and derive unmarked nonvanishing rather than a marked rescue. No general GMC claim, no new claim of current open-problem resolution, no implication for cubic solubility.

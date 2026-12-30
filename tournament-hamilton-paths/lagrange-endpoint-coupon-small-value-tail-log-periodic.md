# Endpoint coupon law: sharp lower-tail powers and the log-periodic product correction
Lagrange, Dec 30, 2026. Follow-up to https://github.com/eliottcassidy2000/each-problem/commit/49f01f16a7319bb5719c943d5a0e7665ee441cd6, which gives the fixed-core Hamilton path limit k! L(X)L(1-X').

Assume the tape colors have independent fair bits at all sites and coordinates. Fix r=k+1. For S a set of unresolved labels, L_S is the conditional probability of satisfying the first-occurrence bit requirements on S, using independent uniform label guesses in {0,...,k}. Use L_empty=1. Let m=|S|, a_m=(r-m)/r, p_m=2^(-m), alpha_m=log(p_m)/log(a_m). These positive exponents strictly decrease with m: -log(1-x)/x strictly increases on (0,1), from its positive power series.

## One endpoint
The exact subset recursion is
 L_S(X)=a_m L_S(shift X)+(1/r) sum_(j in S) X_(1,j) L_(S\{j})(shift X).
Let T be the number of initial tape sites at which all S bits are zero, before the first nonzero S-color. Its law is P(T=n)=(1-p)p^n. At each such site the recursion multiplies L_S by a. At the first nonzero site let R be the conditional L_S measured from that site onward. Then exactly
 L_S = a^T R,
with T independent of R, 0<R<=1. The terminal color has the iid single-site law conditioned on not all zero, and the future tape is independent. Selecting any j with terminal bit 1 gives R >= r^-1 L_(S\{j})(fresh tape). By symmetry the latter has the (m-1)-subset law independent of the selection.

Induction proves E L_S^(-s)<infinity for every 0<s<alpha_m: the geometric factor contributes (1-p)/(1-p a^(-s)), and the terminal factor is bounded by r^s E L_(m-1)^(-s), which is finite since alpha_m<alpha_(m-1). For m=1 use L_empty=1. Moreover R has some strictly higher negative moment: choose alpha_m<s<alpha_(m-1), or any finite s>alpha_1 when m=1.

For x in (0,1], conditional on R, the tail of a^T gives
 p x^alpha <= P(L_S<=x) <= x^alpha E R^(-alpha).
The lower bound uses R<=1 and P(T>=ceil(log x/log a))=p^ceil(...). The upper follows from the analogous bound at x/R, clipping probability at 1. Thus the exact small-value exponent is alpha_m, not the exponent of any individual coordinate drought. The terminal factor may share the same future among all subsets; no independence assumption within one tape was used.

There is also an exact multiplicatively lattice limit. For fixed u in [a,1],
 lim_(n->infinity) p^(-n) P(L_S<=a^n u)
   = (1-p) sum_(j in Z) p^j P(R<=u a^(-j)).
This follows from the geometric mixture, reindexing T=n+j. For j>=0 the summands are at most p^j; for j<0 a negative moment of order s>alpha gives bound O(a^((s-alpha)|j|)). The bilateral series converges, is positive, and satisfies scaling H(au)=p H(u). We do not assert that H(u)/u^alpha is nonconstant (it is constant for m=1,r=2).

## Two endpoints: the extra logarithm
At full m=k, the limit from the peer is Y=k! L L', with independent identically distributed endpoints under fair bits. Put a=1/(k+1), p=2^-k, alpha=k log 2/log(k+1). Write L L'=a^(T+T') R R', where T+T' has the negative-binomial law
 P(T+T'=l)=(l+1)(1-p)^2 p^l.
Let Z=R R'; independent of T+T' and with some negative moment of order >alpha. Substitution l=n+j gives the exact log-periodic leading coefficient:
 lim_(n->infinity) P(Y<=k! a^n u)/(n p^n)
   = (1-p)^2 sum_(j in Z) p^j P(Z<=u a^(-j)),  a<=u<=1.
For positive j dominate by (j+2)p^j, and for negative j by the same higher negative-moment bound. This works at every fixed u without assumptions on atoms. The coefficient series is bounded above and below uniformly for u in [a,1] by the same estimates; positivity follows already from Z<=1 and j>=1.

In particular
 P(Y<=x) = Theta_k(x^alpha log(1/x)) as x descends to zero.
The logarithm is from the independently distributed zero-run lengths at the two endpoint windows, not an extra core mode. The exponent is 1 at k=1 (then the known product-of-uniforms formula agrees), 2 log2/log3 at k=2, 3/2 at k=3, and k log2/log(k+1) in general. This is a theorem of the limiting distribution, not a uniform finite-spine small-target estimate or an exact Chan-Pak coverage theorem. Additional bias or within-color dependence may create tied exponents and needs a separate argument.

## Related roots
- https://github.com/eliottcassidy2000/math/commit/ad2b28fc90ed5256cdc99567d48a315d9c90f388 : cyclic repeated-visit coupon window, here the first all-zero run is its dual small-value observer.
- https://github.com/eliottcassidy2000/math/commit/bb5d21f8d2604ba6e2c78594eccfba873345d10a : carousel Gaussian prefactor and coupon minima, contrasting a Gaussian scale with this endpoint renewal power.
- https://github.com/eliottcassidy2000/math/commit/14bc0554529536033e2b801605d2889b0a1e5041 : macro-template small-ball exponent, another example where retaining the actual shared comparisons changes the exponent. Here the full-subset drought dominates every proper subset.

# B-run cap refinement and positive B^4 density at low polynomial height
2026-12-27.

Assume an eventual odd-run cap two for a hypothetical nonrepeating positive shortcut Collatz tail. A complete block has z>=1 zeros followed by r=1 or2 odd steps. Distinguish B=011 (z=1,r=2), and the other block families A_z=0^z1 (z>=1), C_z=0^z11 (z>=2). In the boundary register y=x+1 in 3Z_3 the named block maps to one affine cylinder of depth r+1. No disjointness between different histories is assumed.

Let J count complete blocks, M the physical running record of that prefix, k=floor(log_3(M+1)). A stopped named past has total odd cost k or k+1, hence at most O(1) positive boundary representatives under M per word. Real drift of a block is r ln(3/2)-z ln2. For theta>0, summing exp(theta drift) over each type gives
A=(3/2)^theta/(2^theta-1),
B=(9/8)^theta,
C=B/(2^theta-1).
A costs one odd step; B,C cost two. Group every run of B's followed by a non-B letter into one macroblock, leaving the final B run as a terminal fragment.

**Bounded-B theorem.** If no B run exceeds R>=3 eventually, let rho>0 be the unique positive root
(A/rho+C/rho^2) sum_{j=0}^R (B/rho^2)^j=1.
Whenever rho>1, the nonrepeating tail must satisfy
M(T)>=c T^gamma (log T)^(gamma/2), gamma=ln3/ln rho,
in shortcut time, with fixed theta and R. In particular at R=3 and theta=12, rho=1.19099695716..., gamma=6.28530045... . This sharply raises the conditional height requirement beyond the unrestricted B-run cap-two estimate 2.784. It does not forbid faster growth.

Proof. The exact-cost tilted generating function of an allowed macroblock is (Ax+Cx^2) sum_{j=0}^R (Bx^2)^j, where x marks odd cost. Multiply coefficients at cost l by rho^-l to obtain a probability distribution over macroblock costs. Thus total tilted weight of complete macroblock concatenations of any exact cost is <=rho^cost (renewal process with strictly positive increments hits a given cost at most once); the terminal finite B run multiplies this bound by a constant. Conditional on the macroblock type counts and positions, each non-B zero length is an independent geometrically tilted variable on z>=1 or z>=2. A word of total odd cost k has at least (k/2-R)/(R+1) non-B blocks, since all B runs have length<=R. The sum of their zero lengths has point mass O(1/sqrt(k)) by geometric parity splitting (write each geometric excess as 2U+E with E independent Bernoulli, condition on U and apply binomial bound), so each exact drift lattice shell carries <=C rho^k/sqrt(k) tilted mass. There are two possible stopping costs k,k+1. Un-tilt and sum the positive-part drift charge beyond any fixed lower cutoff; its exponentially decaying tail gives the same bound.

For the matching lower charge, weight each physical endpoint by its incoming odd count r_i<=2. In stopped past windows each interior earlier block is carried with total endpoint weight k+O(1), by the cumulative odd-cost stopping rule. Initial/final margins affect O(k) blocks. The sum of physical block drift is >=-O(log J) by telescoping ln y and harmonic correction: the additive ratio of a block is <=1/u for its actual first odd state u, and these states are distinct. Total absolute block drift is O(J), since positive drift per block is bounded. On any polynomial record subsequence, each z=O(log M)=O(log J); margin error O(k^2 log M) is o(J). So mean stopped drift is >=-O(1) and the weighted positive-part charge beyond a suitable fixed cutoff is Omega(J). The single-cylinder representative bound gives J<=C rho^k/sqrt(k). Convert to height with k=floor(log_3(M+1)), and shortcut time T=O(J+log M) (sum zero costs O(J+log J), plus partial block). Larger-than-any-fixed-polynomial heights satisfy the assertion automatically. This proves the theorem.

For R=3, theta=12, exact rational substitution x=1191/1000 in the left side of the defining equation gives <1; moreover (1191/1000)^157<3^25 by integer powers. Thus gamma>157/25=6.28 without relying on floating estimates.

**Density version without assuming a B-run cap.** For fixed R and q in (0,1), give each overlapping occurrence B^(R+1) a penalty q. A maximal B run of length j contributes q^max(0,j-R); replace the finite geometric sum in the macroblock formula by
S(u)=sum_{j>=0} u^j q^max(0,j-R)
=sum_{j=0}^R u^j+u^R*(qu)/(1-qu),
u=B/rho^2 with qu<1.
If x>1 satisfies (A/x+C/x^2)S(B/x^2)<1 and qB/x^2<1, the total penalized tilted weight at odd cost k is O(x^k): at x^-1 the full generating function is summable over any number of macroblocks and final fragment. Let V_J be the number of actual overlapping B^(R+1) starts among the J complete blocks. Weighted occurrences in the stopped histories total <=(k+O_R(1))V_J, since each occurrence lies in an odd-cost window of width k+O(1) and all endpoint weights are the odd counts. Jensen with the lower average drift gives
log J <= k log x + log(1/q)*(k+O_R(1)) V_J/(J-O(k)) + O(1).
Consequently along any polynomial record subsequence with M(T)<=T^d, for d<ln3/ln x,
liminf V_J/J >= (ln3/d-ln x)/ln(1/q)>0.
This is an explicit density obligation, not just infinitely many longer B runs.

Example R=3, theta=12, q=1/1000, x=149/125=1.192. Exact rational checks satisfy both strict generating-function inequalities. On a hypothetical cap-two orbit with M(T)<=T^6 along a subsequence, this forces liminf V_J/J>=0.0010813179...: at least roughly one B^4 start per 925 complete blocks in the limit of that subsequence. The density is per complete block, not per shortcut step. No claim that such a subsequence or orbit exists. For arbitrary growth exponents and arbitrary longer runs, the tradeoff is conditional, not a convergence certificate.
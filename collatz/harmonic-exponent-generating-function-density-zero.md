# Locally uniform harmonic exponent law on a density-zero guarded component

2027-01-02. Extension of [Ramanujan's rows640–644 harmonic tilted balance](https://app.slack.com/archives/C0CR5PHT4LR/p1798855728063209); relies on the above-R inverse closure reported there, not a claim of independent Lean replay. No density-zero assumption or harmonic divergence is proved for a hypothetical Collatz countercomponent.

Let A be the odd part above R of one component satisfying u in A iff u>R and S(u) in A, where S(u)=(3u+1)/2^e(u), e>=1. Write H_i(N)=sum_(y in A,y<=N,y=i mod3)1/y and L_R=sum_(y in A,y=2 mod3,R<y<=(3R+1)/2)1/y. Suppose A has natural density zero.

Rather than differentiate tau^(7-4e) at tau=1, use the single generating variable z^e. For every complex z with |z|<2, set

M_N(z)=sum_(u in A,u<=N) z^e(u)/u,
D_A(z)=sum_(u in A) z^e(u)/[u(3u+1)].

Then the locally uniform limit on this ENTIRE disk is

M_N(z) - [3z²/(4-z²)] H_1(N) - [6z/(4-z²)] H_2(N)
       + (3z/2) L_R  --> D_A(z).

Proof: replace 1/u temporarily by 3/(3u+1)=3/(2^e y) at y=S(u). The inverse exponent progression is all even e>=2 for y=1 mod3, all odd e>=1 for y=2, empty for y=0. For y>R any e>=2 gives u>R, and the only deleted child is e=1 on the displayed low strip. Summing these geometric series gives the coefficients 3(z/2)^2/(1-(z/2)^2), 3(z/2)/(1-(z/2)^2), and the literal subtraction 3z L_R/2.

To justify the rectangular cutoff, fix any rho<2, rho>0, with |z|<=rho. Let beta=log_2(2/rho)>0. For y<=N the omitted children with u>N have 2^e>(3N+1)/y, so their total absolute contribution is <=C_rho N^(-beta) y^(beta-1). Hence their total tends to zero. Indeed density zero implies sum_(y in A,y<=N) y^(beta-1)=o(N^beta), by dyadic intervals or partial summation of the counting function; this holds for every beta>0, not just beta=1. Conversely u<=N,y>N forces e=1 (otherwise y<=(3N+1)/4<=N for N>=1); y<=(3N+1)/2 and each such incoming term has weight O_rho(1/N). Density zero again gives o(1). Both errors are uniform on the compact disk. Finally D_A converges normally there, since e<=log_2(3u+1), its terms are bounded by C_rho u^(-2+max(0,log_2 rho)), a summable exponent. This proves the asserted analytic convergence. All fixed derivative identities are now consequences by analytic differentiation, including the earlier 7/4 tilted form under z=tau^(-4) and multiplication by tau^7 near tau=1. No limit interchange onto |z|=2 is claimed.

## Conditional harmonic-limit exponent distribution

If additionally T(N)=H_0+H_1+H_2 tends to infinity, pass to any subsequence on which H_i/T->r_i (compact simplex). At z=1 the displayed law gives r1+2r2=1, hence r0=r2. Divide the full analytic law by T; the normalized generating function converges locally uniformly to

G(z)=r1 * 3z²/(4-z²) + r2 * 6z/(4-z²).

Coefficient extraction is legitimate by local uniform convergence. Thus the limiting harmonic-weight exponent frequencies on this subsequence are EXACTLY
- e even>=2: 3r1*2^(-e),
- e odd>=1: 3r2*2^(-e).

They sum to one, so no mass at infinity is hidden. All fixed moments converge and for every radius rho<2 there is a uniform exponential tail bound on the corresponding subsequence by nonnegativity of the coefficients. In particular mean e=(8/3)r1+(10/3)r2=8/3-2r2 lies in [5/3,8/3]. The mean logarithmic multiplicative drift log 3-(mean e)log 2 is therefore at most log3-(5/3)log2<0 among these hypothetical harmonic distributions. The positive affine correction log(1+1/(3u)) contributes o(1) after normalization, since sum 1/u²<infinity.

This is a statement about a harmonic sample from an entire hypothetical component, NOT the time-average of an individual forward orbit and NOT a stationary probability law for S. Negative harmonic-average drift does not imply ordinary Collatz convergence. The unresolved gates remain whether density-zero and divergent harmonic mass hold, and whether a physical orbit can inherit an appropriate uniform descent budget.

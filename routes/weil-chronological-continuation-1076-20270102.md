# Transfer 1076/5415 — linear succession-fugacity transition
2027-01-02. Previous cursor c2adf9414741ca8313d8bb57a5709031b01f83e0. Manifest 6c686aa7249418d685356f94ec9855da92417b0b index 308 S108i 9dba7d377faf4f1e70b7fe1ce29e985933136aa6. Read actual 04-computation/bivariate_egf.py and 05-knowledge/results/bivariate_egf.out in full. The source's insertion replay terminates at an indexing ValueError; deleting the largest value can itself introduce a forbidden descending adjacency, so insertion from the smaller anti-free class alone is not exhaustive. Its q=1 EGF e^(-t)/(1-t)^2 is the DERIVATIVE of the EGF with D_0=1; the source's false q=2 global identity was already corrected. Next index 309 S109 209aa49a6a42d3e1e431ca21f12ebcc5930e573f.

Let S,O count successions and anti-successions of permutations of [n], D_n(q)=sum_{O=0}q^S, G_n(q)=sum_all q^S, q>1. New theorem: there is a genuine saturation transition at q approximately n, with exact partition constants and limiting laws.

(1) q=zn, fixed 0<z<1:
 D_n(q)/n! ~ (1-z) exp(q-1-(1-z)^2).
 Under q^S weighting restricted to O=0, (S-(q-1))/sqrt(q-1) converges to standard normal.

(2) q=n+t sqrt(n), fixed real t:
 D_n(q)/n! ~ exp(q-1)/sqrt(n) * [phi(t)-t Phi(-t)],
 where phi,Phi are the standard normal density/CDF. The scaled deficit (n-S)/sqrt(n) has limiting density y phi(y+t)/[phi(t)-t Phi(-t)] on y>=0.

(3) q=zn, fixed z>1:
 D_n(q)/q^(n-1) -> exp(-1/z)/(1-1/z)^2.
 The exact limiting deficit distribution is
 Pr(n-S=r) -> d_r z^(-(r-1))/((r-1)! C_z), r>=1,
 with d_r=#permutations of r labels having no forward succession, C_z=exp(-1/z)/(1-1/z)^2.
 These regimes concern nonconstant q, not the fixed q=2 Walsh variance or Hamilton-path realization.

Proof. Expand q^S=(1+(q-1))^S. If j ascending positional events are marked, their block count is (n-j)!; there are binom(n-1,j) mark sets. Thus
 G_n(q)/n!=sum_{j=0}^{n-1}(1-j/n)(q-1)^j/j!.
 For D insert a multiplier pbar(n,j), the average probability of no descending adjacency given the marked increasing edges. This is exactly the transfer1073 boundary law with signs reversed. In a uniform set of m-1=n-j-1 unmarked positions, the number s of eligible reverse positions (position and neighbors unmarked) has
 E s=(n-3)(m-1)_3/(n-1)_3+2(m-1)_2/(n-1)_2.
 Here n>=4 and impossible falling factorials are zero. For m/n->beta in (0,1), s/m->beta^2 in probability. Indeed Var s=O(n): indicators at distance <=2 have bounded covariance and O(n) pairs, disjoint triples have covariance O(1/n) by expanding the ratio of falling factorials up to order six; endpoints contribute O(1) to s. The conditional zero-reverse probability tends uniformly to exp(-s/m), by the factorial-moment formula of transfer1073 at u=-1 (or bounded dominated series). Consequently pbar(n,j)->exp(-beta^2) whenever m/n->beta in (0,1). For beta->0 the simpler exact union bound 1-pbar<=E s/m proves pbar->1, including bounded m.

Put a=q-1 and J~Poisson(a). Then D_n(q)/n!=exp(a) E[(1-J/n)_+ pbar(n,J)], with pbar set to zero for J>=n. For z<1, law of large numbers and bounded convergence give (1); the conditional tilted J law has total variation distance o(1) from Poisson(a) because the weighting factor converges in probability and L1 to a strictly positive constant. For q=n+t sqrt(n), Poisson CLT plus uniform integrability (bounded second moments of the normalized J) gives sqrt(n) times the expectation tending to E[(-t-Z)_+]=phi(t)-t Phi(-t); on the relevant m=o(n) bank pbar->1. Weighting by the positive deficit yields the stated density. Under the joint marked-permutation measure, conditional on the actual permutation the j marks are independent with probability (q-1)/q, so E[S-J]<=n/q=O(1) and the difference disappears at scale sqrt(n). This proves both distribution statements.

For z>1, the term with m=n-j, after division by (q-1)^(n-1), is m (n-1)_(m-1)/(q-1)^(m-1) times pbar. It tends for fixed m to m z^(-(m-1)); the geometric majorant m rho^(m-1) for any 1/z<rho<1 is summable. Thus D/(q-1)^(n-1)->(1-1/z)^(-2), and ((q-1)/q)^(n-1)->exp(-1/z). For the actual deficit r=n-S, use the maximal ascending run value chart in transfer1075. There are binom(n-1,r-1) value compositions; for fixed r the fraction containing ANY singleton is O(r^2/n) (each coordinate has probability (r-1)/(n-1)). With no singleton E is empty, so the ordering count is d_r. Therefore the actual coefficient of q^(n-r) is asymptotic d_r binom(n-1,r-1). For all r its contribution after dividing by q^(n-1) is bounded by r z^(-(r-1)). Dominated summation proves the limiting law. Indeed sum d_r x^(r-1)/(r-1)!=exp(-x)/(1-x)^2 by inclusion-exclusion, consistent with the constant and the corrected q=1 EGF derivative.

Exact finite checks: for n=16,64,256,400 and q=n/2,n-sqrt(n),n,n+sqrt(n),2n, compute all signed marked selection coefficients by the three-state path recurrence (empty, ascending, descending). With arrays E,A,B in selected-edge count, append one edge by E' = E+A+B, A' = (q-1) x (E+A), B' = -x(E+B); start E=1 and A=B=0. D=sum_j [x^j](E+A+B) (n-j)!. Exact BigInt arithmetic. At n=400 D/G for q=n/2 is .776864 (limit e^(-1/4)=.778801), for q=n is .995599; sqrt(n) D/(n! exp(q-1)) at t=-1,0,1 is 1.11214,.422160,.095277 (limits 1.083315,.398942,.083315); at q=2n, D/(q-1)^(n-1)=3.96059 (limit 4). Decimal displays are approximations to exact integer results. These are controls, not the proof of asymptotics.

Atlas lenses: critical-window occupancy  b05e16357de048aa1365df3f311c28f35604654d separates conditional and averaged profiles; thin witness clusters 090d537daf12d3eed7f0b282d818977e2f361eb8 preserves the physical overlap in the sparse boundary; conditioned arithmetic void bfd339273ef465a3dd091c9ceab601c17bc46a86 supplies the idea of pricing the exclusion separately from the leading mass. The peer complete-odd-cycle conflict compiler is another legal weighted language where a generating-function evaluation alone hides the physical run mark.

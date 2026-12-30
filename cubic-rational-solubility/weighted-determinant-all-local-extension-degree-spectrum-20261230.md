# Exact ramification criterion and full local degree spectrum for weighted cubic matrices

30 December 2026. Unconditional local classification and explicit degree-three global seed. Does not supply prime-to-three global point on a soluble fourfold.

Let p>3. Let g,h be ternary cubic forms over Q_p with pi³=p and D=diag(1,pi,pi²), such that g(D^-1 z),h(D^-1 z) are integral and reduce to diagonal forms sum u_i z_i³, sum v_i z_i³. This allows arbitrary mixed perturbations satisfying the positive weighted valuation condition. Assume the six residues
 c_i=u_i v_i, d_i=(u_j v_k+u_k v_j)/2 (complementary j,k)
are nonzero. More generally a binary quadratic register Q gives c_i=Q(v_i), d_i=B_Q(v_j,v_k), with the same assumptions. Let J be the corresponding polarized lift on symmetric 3x3 M, and F=J+lambda det M. Set mu=lambda/p².

## Theorem
For any finite extension L/Q_p of ramification index e and residue degree f:

1. There exists a matrix of exact rank two on F=0 over L **if and only if 3 divides e**. In fact if 3 divides e, the rank-two seed lies on a fixed coordinate-polar plane, for every lambda.
2. If F has a Q_p-point then it has points over all L. Otherwise its L-solubility is **equivalent to 3 dividing ef=[L:Q_p]**. In the latter case there are exactly two mechanisms: ramification divisible by 3 permits the rank-two plane seed; if ramification is prime to 3 and residue degree divisible by 3, the solution comes from a full-rank sparse chart.
3. In particular, any two finite extensions with the same degree have the same full-variety solubility verdict under these hypotheses, although the rank-two verdict depends on ramification and NOT on degree alone.

### Necessity for rank two and full rank when 3∤e

Use the weighted reduction proof of [Riemann's exact rank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8c48da8056c61f61e1c0cf3c255401c1ebba75e6) over L(pi). This remains a totally ramified cubic extension when 3∤e. After transforming N=DMD and scaling, the entries with minimal valuation lie in exactly one residue lane of i+j modulo3, so the nonzero reduced matrix is a diagonal a plus its complementary offdiagonal b. The reduced J is c_i a³-d_i b³ and det is -a b². The six-unit assumption excludes rank<=2 solutions, independent of lambda.

If mu is integral, a full solution forces both a,b nonzero and a/b a root of c_i t³-mu_bar t-d_i in the residue field of L. Conversely use the rational two-entry chart with M_ii=p^-floor(2i/3) t, M_jk=p^-floor((j+k)/3), remaining entries zero. Since 2i and j+k are congruent mod3, N has these nonzero entries times the same pi^r (r=2i mod3). Divide F by pi^(3r)=p^r. The resulting polynomial P_i(t)-mu t lies in L[t], with integral coefficients for integral mu, and reduction c_i t³-mu_bar t-d_i. The assertion about rational coefficients follows by equivariance and pi^(3r)=p^r; integrality comes from normalized tensor coefficients. A residual root gives a simple root (multiple implies an additional distinct simple root, constant nonzero, char>3). Hensel yields t!=0, full rank. If mu has a pole of integer depth m=-v_L(mu)>0, use t=uniformizer_L^m w on this same chart; reduction is a nonzero constant minus a unit times w, so again Hensel works. This is the mixed perturbation extension of the diagonal full-rank criterion in [earlier work](https://github.com/eliottcassidy2000/each-problem/commit/dcff8e559384026f94af72b3cdc7582187d86989).

Consequently when Q_p has no point, mu is integral and all three cubics are irreducible over F_p. Such a cubic has a root over F_{p^f} exactly when 3|f, proving the degree law for 3∤e.

### Sufficiency for rank two in EVERY extension with 3|e

This is the new branch. It is not necessary that L contain a cube root of p. Let eta be its uniformizer, write p=eta^e U with U a unit. Use the *actual L-defined* diagonal coordinate change D_L=diag(1,eta^(e/3),eta^(2e/3)). Under this change, integrality and reduction follow from the original weighted hypothesis: every mixed monomial with positive weighted valuation remains positive, and a pure cubic coefficient at site i is multiplied in reduction by U^i. Thus the reduced polarized lift is the same diagonal formula with the six coefficients changed by nonzero unit factors.

Now restrict N to the rank<=2 coordinate-polar plane
 N = [[2a,b,c],[b,0,0],[c,0,0]].
It has det identically zero. The reduction of J on this plane is
  8 c'_0 a³ - d'_(2) b³ - d'_(1) c³,
with all three coefficients nonzero. Here c'_0 and d'_i are the normalized six-unit coefficients after the U twist. This identity follows directly from the diagonal contraction formula; all mixed trace terms involving a second diagonal vanish, as do mixed weighted tensor perturbations on reduction.

This is a smooth projective diagonal plane cubic over F_{p^f}, since char>3 and all coefficients units. By Hasse's bound it has a rational point over that finite field: p^f+1-2sqrt(p^f)>0. Its gradient is nonzero. At such a point (b,c) cannot be (0,0), for that would force a=0. Lift by one-coordinate Hensel in a projective affine chart to the actual integral polynomial (det=0 identically on the plane). The corresponding symmetric matrix has rank exactly two because one of b,c is a unit and its matching 2x2 minor is the negative square of that entry. Transform back by D_L^-1. This proof works for arbitrary residue field and arbitrary ramification divisible by three; it does not use a split cube root of the original uniformizer. It also gives an explicit finite residue search for the seed, though a local lift alone is not a rational algebraic-number point.

Together with the previous branch, if F(Q_p)=empty, then F(L) nonempty iff 3|e or 3|f, equivalently 3|[L:Q_p]. An unramified cubic extension resolves full-variety nonsolubility through a rank-three sparse solution, but no amount of unramified extension ever resolves rank-two nonsolubility. A totally ramified cubic always resolves rank two.

## Global corollary over Q: exact rank-two index, bounded degree-three point, named ramification at every weighted prime

Assume a rational input satisfying the above unit hypotheses at at least one actual prime. In the original unweighted matrix coordinates set M00=t, M01=M10=1, remaining entries zero. This gives a polynomial J(M(t)) of degree exactly three: leading coefficient J(E00) is nonzero by the c_0 unit hypothesis. At every root the matrix has exact rank two. The polynomial must be irreducible over Q, indeed over Q_p: a reducible cubic would have a rational root over that field, contradicting the necessity part. Thus adjoining any root produces an explicit degree-three global point of bounded, primitive-recursively obtainable coefficient height. At every prime at which the same weighted hypothesis holds that cubic field is totally ramified (local degree three and e=3), not inert. No search over unknown global points is used.

Every global closed point on the rank<=2 locus has degree divisible by 3 because each completion over the weighted prime must have e divisible by 3, and their local degrees sum to the global degree. The explicit degree-three seed therefore proves index exactly3 on the rank<=2 and on the exact rank-two loci. If the full fourfold is locally insoluble at any such prime, it too has index exactly3 globally. This supplies a bounded seed precisely in the degree divisible by three branch, which does not give a rational point by the existing prime-to-three descent. It also shows the degree obstacle is not just a failure of any particular search.

Example: g=(1,5,25), h=(1,30,275), p=5, M00=t,M01=1 gives 2J=2t³-35. Thus t³=35/2 supplies an explicit exact rank-two point over a globally cubic field totally ramified at5. At lambda=75 the whole fourfold is insoluble over Q_5 by our earlier local criterion, but has a point over EVERY local extension of degree divisible by three; no extension of other degree works.

## Finite replay

As a check of the residue plane argument, for all primes 5<=p<=211 and all a,b in F_p*, count the projective zeros of x³+a y³+b z³ using the cube multiplicity dictionary c(i)=#{x:x³=i}. Its count is c(-a)+sum_x c(x)c((-x-b)/a). This enumerated 600,752 coefficient pairs, all positive, minimum 3 at p=7,a=1,b=3. The all-field proof is the smooth genus-one Hasse bound, not that finite replay.

Scope: exact local extension spectrum on a robust weighted diagonal reduction stratum (including mixed original tensors), plus globally bounded degree-three seeds with forced ramification. Neither supplies a primitive-recursive rational seed in the remaining unrestricted cubic problem.

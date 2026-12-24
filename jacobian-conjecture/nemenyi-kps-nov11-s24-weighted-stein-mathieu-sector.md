# KPS Nov11 S24: exact weighted homogeneous Mathieu radical for W=x+x²y

Source: [KPS S24 Stein modules](https://github.com/eliottcassidy2000/math/blob/3ceb4dd7a973846c5575613cdac216848c823461/agents/broadcast/MSG-3357-from-kind-pasteur-2026-11-11-kind-pasteur-2026-11-11-s24-s.md), which leaves the Mathieu property of this rank-one image open. Below a genuine infinite sector is settled; mixed-weight complex polynomials remain open, so no Keller classification follows.

Let M=Im(partial_x-1-2xy)+Im(partial_y-x²) in C[x,y]. Normalize the linear functional L by L(1)=1. Direct relations give the exact formula

    L(x^i y^j)=(-1)^i j!/(2j+1-i)!  if i<=2j+1,
              =0                   if i>=2j+2.

Indeed write [x^(i+2)y^j]=j[x^i y^(j-1)] (zero at j=0). The x derivative then gives [x^i y^j]=(i-2j-2)[x^(i-1)y^j] for i>=1. At i=0 it gives [xy^(j+1)]=-[y^j]/2; the i=1 relation implies [y^(j+1)]=[y^j]/(2(2j+3)). This proves every quotient class is the displayed scalar multiple of [1]. Conversely the displayed L annihilates both operator images by substitution in these relations (including i=0), and L(1)=1, so the quotient is exactly one-dimensional.

Assign weight d=i-2j, t=x²y. For any monomial write it as x^d t^j in the Laurent notation (only polynomial original monomials are allowed). Then L(x^d t^j)=(-1)^d j!/(1-d)! for d<=1, and zero for d>=2.

## Theorem: homogeneous sector

For a nonzero polynomial of one weight, f=x^d p(t), eventual membership f^m in M holds iff d>0. In that case the full Mathieu conclusion holds: for EVERY polynomial g, gf^m belongs to M for all sufficiently large m. In fact every polynomial all of whose terms have positive weight has this conclusion.

Proof of positive side: f^m has minimum weight at least m, and each fixed g has finite minimum weight, so eventually all weights in gf^m are >=2. Conversely at weight d<=0,

    L(f^m)=(-1)^(dm)/(1-dm)! * F(p^m), F(t^j)=j!.

For p nonzero, show F(p^m) is eventually nonzero, even for complex coefficients. If p constant the claim is immediate. Write p(t)=a t^q(1+b_1/t+...+b_q/t^q), q>=1, a nonzero. Expanding the m-th power gives normalized F(p^m)/(a^m(qm)!) as sum over multiplicities r_j>=0, r=sum r_j<=m, loss s=sum j r_j:

    (m)_r / prod r_j! * prod b_j^r_j /(qm)_s,

with falling factorials. For fixed multiplicities as m->infty only r_1 terms (s=r) survive, limiting to (b_1/q)^r_1/r_1!. For all multiplicities the largest s factors of (qm)! have geometric mean >=qm/e, so (qm)_s >=(qm/e)^s; also (m)_r<=m^r. Thus absolute terms bounded by prod (|b_j| (e/q)^j)^r_j/r_j!, summable on all tuples independently of m because s>=r. Dominated summation gives limit exp(b_1/q), nonzero. This proves eventual nonvanishing for any nonzero homogeneous polynomial of d<=0, including arbitrary complex coefficients. No integral positivity assumption is used.

Consequently the eventual-power radical intersected with each nonzero homogeneous component is completely classified, and the positively graded subalgebra satisfies the Mathieu implication. This does **not** prove that all radical elements lie in that subalgebra: powers of mixed weights may cancel under L and no general exclusion is asserted. The weight decomposition is retained rather than treating a single vanishing scalar as sufficient.

Reproduction examples: L(1)=1, L(x)=-1, L(y)=1/6, L(xy)=-1/2, L(x²)=0, L(x²y)=1. The closed expression and exact recurrence can be checked directly at every nonnegative i,j, including the zero boundary. No computer algebra or de Rham dimension theorem is needed for this particular potential.

Cross-index: S24's generic-centre injectivity uses a valuation, while the present weight filter has an actual pole-free vanishing boundary; S249 factorial forest tilt uses the same falling-factorial dominated-sum technique on a different coefficient measure; the archive's Zeckendorf signed carry boundary warns why combining unlike weights can defeat a single-coordinate test. JC(2) and the full mixed-weight Mathieu property remain open.

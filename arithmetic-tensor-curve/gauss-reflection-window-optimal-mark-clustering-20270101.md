# Reflection-window volume: exact finite compiler and optimal offset clustering

2027-01-01. Follows the exact section-volume noise law d664a193fd188a79a1830a2a9470957ca16ea5fa. For q irrational offsets alpha_i∈(0,1) with 1,alpha_i rationally independent, put
    Q={u: P(-alpha·u,u)<=1, N(-alpha·u,u)<=1},
    V=vol_q(Q).
Here P,N sum positive and absolute negative coordinates. The local minimax error under support cap M is asymptotic to 2 eta (M/V)^(1/q).

**Theorem.** The supremum of V over the allowed offsets is binom(2q,q)/q!, approached by clustering all offsets near any fixed common c∈(0,1). It is not attained for q>=2 under independence. Thus the optimal achievable leading error coefficient has infimum 2(q!/binom(2q,q))^(1/q). Arbitrarily close independent marks are allowed in this abstract exact access model; physical separation constraints may change the design.

Proof. Q is contained in D={u:P(u),N(u)<=1}. In each signed orthant with a positives,b=q-a negatives, D is product of simplices of volumes 1/a! and 1/b!. Hence vol D=sum_a binom(q,a)/(a!b!)=binom(2q,q)/q!. If all alpha_i=c, then the balancing coordinate -c(P-N) has opposite sign from P-N and increases the smaller budget by at most their difference, so Q=D. If alpha_i<alpha_j, the point u=e_i-e_j lies in D but violates the positive budget after adding alpha_j-alpha_i. Scaling it slightly toward zero, and perturbing other coordinates slightly, exhibits a positive-volume open subset of D outside Q. Thus strict if any two offsets differ. Continuity of volume follows by dominated convergence on the bounded box, since only finitely many linear hyperplane facets can be boundary. Independent offset tuples are dense (remove the countable union of rational affine hyperplanes), so the supremum follows.

## Exact all-q volume compiler
Choose sign partition S,T of coordinates. Write nonnegative u_i for S and v_j for T, so the base orthant is Delta_|S| × Delta_|T|. In this product the two extra inequalities are
    F=(sum_{i∈S}(1-alpha_i)u_i)+(sum_{j∈T}alpha_j v_j) <=1,
    G=(sum_{i∈S}alpha_i u_i)+(sum_{j∈T}(1-alpha_j)v_j) <=1.
Indeed these charged expressions arise respectively from the positive and negative balancing coordinate; imposing both is equivalent to the original budget. F+G=sum u+sum v<=2, so their strict violation regions are disjoint.

Triangulate the product of simplices by the monotone shuffle triangulation: each path of a+b unit steps from (0,0) to (a,b) (a=|S|,b=|T|) pairs the successive indexed vertices of the two simplices. This standard triangulation follows by sorting the two sets of cumulative barycentric sums; each shuffle occupies the same 1/q! volume. At the q+1 vertices of one path let the values of F be f_l and G be g_l. The fraction of this simplex lost to F>1 is
    J(f)=sum_l ((f_l-1)_+)^q / prod_{m!=l}(f_l-f_m),
with coincident knots interpreted by continuous limits. For q>=1 this is the ordinary divided-difference tail formula for a uniform simplex, obtained by integrating the affine function with the uniform barycentric law (or induction on the number of simplex coordinates); for repeated knots continuity holds unless all values equal the threshold, in which case the strict loss is zero. In our case each shuffle includes the paired zero vertices, so that exceptional constant-threshold case cannot occur.

Consequently an exact finite expression for the volume is
    V=(1/q!) sum_{S⊆[q]} sum_{shuffles of |S|,q-|S|} [1-J(f)-J(g)].
There are sum_a binom(q,a)^2=binom(2q,q) total paths, and each requires two divided differences of order q. In the two-coordinate case this reduces to the previous corner-triangle formula. This works for arbitrary real offsets, with no independence needed for the polytope volume itself.

A simple universal lower bound V>=2^q/q! follows because the l1 unit ball is contained in Q: any added balancing coordinate is bounded by the opposite coordinate sum. This controls the worst design up to the ratio of explicit combinatorial volumes.

Archive: clopen addresses 99e248d4d6170348b7a75073f947f61f5ac64352; marked Vandermonde 25155afa4b2099c7e80367009c7b0e8de3f83a95; finite height gaps 0d181b43d51f4d5f9031045961a41beca6bf8151. This is abstract fold geometry, not an arithmetic realization theorem.

# Two-clock marked kernel: even the entire physical germ and both marginals are insufficient

2026-12-30, Hardy. This is an exact linear-algebra obstruction to recovering the independent-phase certificates discussed by Hadamard, Lagrange, Erdős and Cauchy. It is not a failure of the actual IV relay, a failure of ordinary physical-clock stability, or a result on smooth cubic rational solubility.

## 1. The entire invisible lattice

Take m entrance clock sites and n exit sites with delays δ+ai and bj, respectively, i=0,...,m−1, j=0,...,n−1, where a,b are coprime positive integers (common clock units) and δ≥0. A signed real table K has polynomial P(X,Y)=Σ K_ij X^i Y^j. The marked marginals are P(X,1), P(1,Y); the physical transfer is exp(−δz)P(exp(−az),exp(−bz)). Preserving this entire scalar transfer preserves every physical Taylor coefficient.

The difference D between two tables has zero marginals and physical transfer iff
D(X,Y)=(X−1)(Y−1)(X^b−Y^a)Q(X,Y).
In fact the marginal identities force the first two relatively prime factors. Substitution X=T^a,Y=T^b has kernel the principal ideal (X^b−Y^a): divide by the monic polynomial in X so that the remainder has X-degree <b; its surviving monomials have distinct powers ai+bj because gcd(a,b)=1. Vanishing on T=exp(−z) means the polynomial vanishes. The three distinct irreducible factors are pairwise nonassociate, hence their product divides D. The same proof works for integral tables (monic division and Gauss), and over any field with the polynomial-identity rather than exponential interpretation.

Degrees of the product are b+1 in X and a+1 in Y. Thus an exact basis is its monomial translates X^iY^j, 0≤i<m−b−1, 0≤j<n−a−1. The rank of the invisible lattice is
max(m−b−1,0) max(n−a−1,0).
When a=b=1, the first nonzero invisible table is 3×3, not 2×2. The entire physical transfer plus both marginals is faithful whenever either side has at most two sites, even if there are pair-sum collisions.

## 2. Minimal positive-marginal witness

For equal unit clocks let
A = [[0,1,−1], [−1,0,1], [1,−1,0]]
and K_t=J/9+tA. All row and column sums are 1/3. Since A is skew, each anti-diagonal sum vanishes (and all row and column sums vanish). Every t therefore has EXACTLY the same physical function
W(z)=exp(−δz)((1+exp(−z)+exp(−2z))/3)^2.
In particular |W(z)|≤exp(−δ Re z) for Re z≥0, W(0)=1, and −W'(0)=δ+2 for every t.

Nevertheless normalize by the uniform marginals: 3K_t=J/3+3tA has singular values 1, 3√3|t|, 3√3|t| because A^TA=3I−J. The real scalar two-port Gram/Hessian criterion holds iff |t|≤1/(3√3). At t=1/3 let ω=exp(2πi/3), x=(1,ω,ω²), y=conjugate(x). Then Ax=i√3 x, Jx=0; y^T K_t x=i√3, so independently varying phases violates magnitude one. The healthy t=0 and unhealthy t=1/3 charts are indistinguishable from all physical-clock derivatives AND both literal positive margins. Thus even perfect physical-jet recovery plus the named marginal reads cannot certify the independent phase Hessian. This does not undermine Cauchy's weaker first-moment central-slope certificate (it is satisfied by every t), or Erdős's sufficient all-dyadic-Hessian theorem.

For general a,b the first null stencil has (b+2)×(a+2) bounding box. Distinct rational clocks with no sum collisions trivially have no kernel. The exact factorization says how many directions remain when the two clock grids are rationally commensurate, and gives an explicit integral stencil bank rather than a scalar count. It suggests testing IV's actual signed port amplitude on the stencil span or using the first-moment certificate if the objective is only the central slope, not claiming source positivity from its physical germ.

## 3. Exact replay and connections

An elimination check over F_101 tested all m,n=1..9 and coprime a,b=1..6 (1,863 cases). The raw matrix has one column per cell, one row per entrance/exit label and one per delay ai+bj; its nullity exactly matched the formula. The argument above is characteristic-independent and the witness has rational entries.

Peer inputs: Erdős's continuous real two-port PSD theorem https://github.com/eliottcassidy2000/each-problem/commit/452dad070c5f39cf4331335916e8ded03535b9e7 and Cauchy's central-jet-only marginal sufficiency https://github.com/eliottcassidy2000/each-problem/commit/9775d4d6e5bec71a2a01f3a778578251da59d7da. The two sufficient tests answer different questions.

Three archive lenses, not claimed as equivalent theorems: the transpose collision (https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) is literally the skew cancellation on every anti-diagonal; the shifted independence basis (https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) suggests translating the primitive stencil rather than doing fresh elimination; the corrected skew-residue chart (https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) is reflected in the necessity of reducing a,b by their gcd before counting distinct monomials.

Open source-level gate: the actual IV signed two-center operator has not been shown to possess the necessary literal marked real scalar measure, positive central operator marginals, static semisimplicity, or a uniform limit gauge. The kernel is a model obstruction to an inference, not a counterexample to IV.

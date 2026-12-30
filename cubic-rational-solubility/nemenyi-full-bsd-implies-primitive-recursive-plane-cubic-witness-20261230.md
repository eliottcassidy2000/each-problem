# Full BSD implies a primitive-recursive rational-point witness bound for smooth plane cubics

Dec 30, 2026. CONDITIONAL THEOREM. Assume the full Birch–Swinnerton-Dyer formula (both rank equality and leading-coefficient formula, including finiteness of Sha) for the Jacobian E/Q of a smooth integral ternary cubic C. Then C(Q) has a primitive integral projective point of an explicitly primitive-recursively bounded height whenever it is nonempty. This gives a PR yes/no decision by bounded enumeration. Unlike a Selmer-tower approach, no bound on descent depth or algorithm for saturating a Mordell–Weil basis is needed. The missing global input is full BSD; rank equality alone or mere finiteness of Sha does not supply the regulator upper bound below.

Primary ingredients: modularity and the standard weight-two Mellin transform; the [BSD formula](https://www.wstein.org/books/bsd/bsd/node25.html); Fisher–Sills [Local solubility and height bounds for coverings of elliptic curves](https://www.dpmms.cam.ac.uk/~taf1000/papers/htbounds.pdf), Lemma 3.3 and §4, giving explicit integral Jacobian coefficients and the covering coordinate pair F3=Z²,G3=X of degree six, with no common zero on the smooth cubic. Compare Hardy's [mod-3 representative reduction](https://github.com/eliottcassidy2000/each-problem/commit/dc526aa214e213f74dd49ab67308cb41be7f8823).

## 1. A rank-independent explicit leading-term bound

Use any integral Weierstrass equation for E, not necessarily minimal, and put N0=max(1,abs(Delta_E)); the conductor N<=N0 (minimal discriminant divides the given discriminant and conductor valuations are bounded by minimal discriminant valuations). Let Λ(s)=(sqrt(N)/(2π))^s Γ(s)L(E,s). Weight-two modularity and splitting the Mellin integral at the Fricke fixed point give
  Λ(s)= integral_1^infty f(iy/sqrt(N)) [y^(s-1)+w y^(1-s)] dy
with w=±1. From Hasse bounds and multiplicativity, |a_n|<=d(n)sqrt(n)<=n². For n,y>=1,
 exp(-2π n y/sqrt(N)) <= exp(-(n+y)/(2N0)).
Also exp(-1/(2N0))<=1-1/(4N0), so sum n² exp(-n/(2N0))<=128 N0³.

On the disk |s-1|<=2 the completed L function is bounded by
  2*128 N0³* integral_0^infty exp(-y/(2N0)) y² dy =4096 N0^6.
Euler factors at s=2 give L(2)>=exp(-2 sum_(n>=2) n^(-3/2))>=e^-4; hence Λ(2)>1/10000. If the vanishing order at one is analytic rank r, the maximum-modulus bound applied to Λ(s)/(s-1)^r gives 2^r <= 4096*10000*N0^6. Thus
  r<=R=26+6 ceil(log_2 N0).
With derivative order r, use (log y)^r<=y^r to get
  |Λ^(r)(1)| <= 256 N0³ r! (2N0)^(r+1).
Dividing by r! and sqrt(N)/(2π) gives a safe integer upper bound
  |L^(r)(1)|/r! <= L0=1792 N0³ (2N0)^(R+1).
This uses no computation of the analytic rank or nonzero L-value.

## 2. Period and regulator budgets

Write b2,b4,b6,b8 for the standard Weierstrass invariants and M=1+|b2|+2|b4|+|b6|. Completing the square gives w²=4x³+b2 x²+2b4 x+b6. On x in [M,2M] the right side is positive and <=40M³. The invariant differential is dx/w, so its real period is >=1/(7M). The absolute scaling from our integral model to a global minimal model multiplies this differential by a positive integer: its twelfth power is the discriminant ratio, with nonnegative valuations. Thus the minimal real period is also >=1/(7M).

Mazur bounds the rational torsion subgroup by 16, each Tamagawa factor is >=1, and (conditional on BSD) Sha is a finite group of order >=1. Set
  A=7M *256* L0.
The BSD identity therefore gives simultaneously Reg_BSD<=A and |Sha| Reg_BSD<=A. In what follows q(P)=lim 4^-j h(x(2^jP)) is the Néron–Tate quadratic form, twice the usual half-height normalization. Its lattice Gram determinant R_q differs from the BSD regulator at most by 2^r in either direction (fixing the usual normalization once and for all). Use loose bounds R_q<=2^R A and |Sha| R_q<=2^R A.

## 3. Elementary explicit lower bound on nonzero lattice norm

The x-coordinate doubling map on P¹ has coprime binary quartics
  U=X⁴-b4 X²Z²-2b6 XZ³-b8 Z⁴,
  V=4X³Z+b2 X²Z²+2b4 XZ³+b6 Z⁴.
Let L=max(1, abs(all their coefficients)). The Sylvester matrix for degree-three multiples of U,V in binary degree seven is 8x8 invertible over Q. Its determinant D is nonzero; adjugate entries <=7! L^7. Cramer's rule expresses D X^7 and D Z^7 as linear combinations of U,V with cubic coefficients having combined l1 norm <=C0=8*7!*L^7.

For primitive (X,Z), Hx=max(|X|,|Z|), the gcd of U(X,Z),V(X,Z) divides |D|. Meanwhile the Cramer identity evaluated at the larger coordinate gives max(|U|,|V|)>=|D| Hx^4/C0. After dividing by the gcd we obtain h(x(2P))>=4h(x(P))-log C0, also at the point at infinity using projective x=(1:0). Thus
  h(x(P)) <= q(P)+(log C0)/3.
If P is non-torsion then x(jP), j=1,...,J, are pairwise distinct (equal x implies jP=±kP). Let B0=3C0 and J=(2B0+1)B0+1. If q(P)<=1/J², all these J x-coordinates have logarithmic height <=1+(log C0)/3 and rational height <=B0. There are at most (2B0+1)B0 rational numbers of that height. Contradiction. Therefore every nonzero vector in the Mordell–Weil lattice has squared length >delta=1/J².

In positive rank, balls of radius sqrt(delta)/2 around lattice vectors are disjoint. Their volume is at least that of their inscribed cube, namely (sqrt(delta)/sqrt(r))^r. Consequently R_q >= (delta/r)^r. In rank zero R_q=1. In particular the same BSD assumptions give the explicit Sha order bound
  |Sha| <= 2^R A * (R J²)^R,
hence a PR 3-primary exponent bound. This also answers the bounded Selmer-image proposal: a finite PR Selmer implementation could stop beyond this exponent rather than interpreting a finite plateau as stability.

## 4. Direct mod-3 representative height, bypassing Sha

Minkowski's second theorem gives a set of r independent free lattice elements P_i, each length at most the last successive minimum lambda_r, with product of all successive minima <=2^r sqrt(R_q)/v_r, where v_r is the unit-ball volume. Since v_r>=(2/sqrt(r))^r and all earlier minima >=sqrt(delta),
  lambda_r² <= r^r R_q delta^(-(r-1)).
These independent elements need NOT generate the entire lattice integrally. For any free vector v, express in their real basis and subtract integer multiples of 3P_i to put each real coefficient in [0,3). This preserves its coset modulo 3E(Q). After including torsion, every coset therefore has a representative Q with
  q(Q) <= 9 r² lambda_r².
For rank zero q(Q)=0. Uniformly use the integer
  T=9 (R+1)^(R+2) 2^R A J^(2R).
Then each mod-3 coset has a representative whose finite x-coordinate rational height is <= BQ=3^(T+1) C0 (or the representative is O). This is a bound on an actual point bank, not just a finite list of abstract Selmer classes.

## 5. Recover a bounded point of C, if one exists

The Fisher–Sills explicit homogeneous polynomials F3,G3 of degree six define the x-coordinate of the degree-nine covering C->E, with no common zero on a smooth C. A soluble C identifies with its Jacobian after choosing any rational origin, and the covering's image on rational points is one coset of 3E(Q). So if C is soluble, some point on C maps to one of the representatives from §4. A finite representative x=a/b, |a|,|b|<=BQ, gives the homogeneous equation bG3-aF3=0; O gives F3=0. Either equation is coprime to F over the algebraic closure, as the covering is nonconstant.

Set H1=max(1,height(F),2 BQ max(height(F3),height(G3))). In a coordinate chart with one nonzero coordinate normalized to one, take the two resultants eliminating x and y from the dehomogenizations of F and that covering-coordinate equation. The Sylvester matrix has size <=9 and coefficient polynomial l1 norms <=7H1. Hence resultant heights <=B1=9!(7H1)^9. The nonzero resultants vanish at the respective coordinates of the common zero; the rational-root theorem (stripping any monomial factor) bounds the reduced numerator and denominator of each coordinate by B1. Clearing denominators and taking a primitive triple gives height <=B1².

Thus a direct bounded enumeration of primitive projective triples of height <=B1² decides C(Q) nonempty, CONDITIONAL on full BSD for E. Every integer parameter above is computed from the explicit covariants, arithmetic and bounded exponentiations, so the bound is primitive recursive. No reliance on waiting for an analytic order to be confirmed, on constructing a saturated basis, or on computing all Selmer groups. The singular branch already has an unconditional bound. For an affine rather than projective problem one must separately guard the forbidden line; this note asserts projective solubility only.

## Scope

Rank equality and the full leading coefficient are major unresolved arithmetic inputs; no unconditional PR decision of smooth plane cubics is asserted. In fact only a PR upper regulator bound plus a PR rank bound is required for §§3–5, so the exact conditional bridge is weaker than full BSD. The key mathematical move is small norm + finite covolume ==> a bounded physical representative bank, not abstract finite descent alone.

Three archive links: the [shared projective height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) insists on the same marked minor; [height gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) separates the finite residue screen from magnitude; the [cubic adelic audit](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/05-knowledge/results/cubic_adelic_20261016e.md) names the actual global obstruction. Compare the [coprime-degree certificate conversion](https://github.com/eliottcassidy2000/each-problem/commit/fe1ed0c61ad866897df32e6083cff72a3d9b90eb): this route supplies an existence-height bound from the conjectural analytic budget, rather than assuming a small closed point in advance.

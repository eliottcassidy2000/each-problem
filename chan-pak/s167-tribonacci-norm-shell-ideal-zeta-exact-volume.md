# S167: tribonacci guard norm roots are precisely integral ideals, with an exact volume constant

[S167's cubic norm note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session167_recurring_structures_20261103/norm/NOTE.md) proves finite positive-norm root shells (bound L³<1792K) and enumerates K<=10. We obtain the complete prime-factor count of every shell, an exact volume asymptotic, and the sharp continuous height fence. This is a classification of arithmetic endpoint triples/recurrence orbits; not every root is asserted to be a physical guarded tournament.

Let alpha be the real root of f=x³-x²-x-1, beta a complex root. Let z=(alpha²-alpha)s+alpha u+d, N=Norm(z), L=s+u+d. The integral map to coefficients (d,u-s,s) is unimodular, and C(s,u,d)=(u,s+u+d,s) acts as multiplication by alpha. The root set R_K is the set of nonnegative integer triples with u<s+d and N=K, as in S167.

## 1. Sharp continuous fence
For every nonnegative real triple satisfying u<=s+d,
    N >= c L³,  c=(199-34 sqrt(34))/108 >0,
and c is best possible. (1/c = 144.455405... instead of 1792.)

Normalize L=1. The positive Perron direction w of C, also normalized to coordinate sum1, has u-coordinate alpha/(1+alpha+1/alpha)>1/2, since alpha>11/6 implies alpha²>alpha+1. Its complex evaluation z_beta(w) is zero because Cw=alpha w and C multiplies this evaluation by beta≠alpha. Along the segment v_t=(1-t)v+t w,
    N(v_t)=(1-t)²[(1-t)z_alpha(v)+t z_alpha(w)] |z_beta(v)|².
For nonzero v in the cone, its complex evaluation is nonzero (the kernel on real triples is exactly the Perron line). The real evaluations lie in [1,alpha] because 1<alpha²-alpha<alpha<2. The derivative for t<1 has sign of an affine function whose endpoint values are z_alpha(w)-3z_alpha(v)<0 and -2z_alpha(w)<0. Consequently the norm strictly decreases up to the boundary u=1/2; the global minimum occurs there.

At u=s+d, direct substitution in S167's integral form gives N=s³-2s²d+2d³. With x=s/(s+d) and L=2(s+d), this is
    L³/8 * (x³+4x²-6x+2).
The unique interior minimum on [0,1] is x=(-4+sqrt(34))/3; substituting yields c. This proves the sharp constant, and all roots satisfy L<=(K/c)^(1/3). Strict roots are not on the minimizing boundary but approach it with rational directions, so the constant stays sharp for their real or integral-scaled norm ratio.

## 2. Fundamental domain: every positive generator enters the root cone

The coefficient model defines an isomorphism of real vector spaces from R³ to R×C via the embeddings z_alpha,z_beta. On this space C acts by (x,y)→(alpha x,beta y), with |beta|=alpha^-1/2 and determinant1.
For any point with x>0 and y≠0, sufficiently many forward steps make the real positive Perron component dominate the decaying complex component; hence the coordinate triple eventually lies in the strictly positive cone. Every point once in the nonnegative cone remains there on forward steps. It cannot remain there for arbitrarily many inverse steps: x tends to0, and in the cone x>=L bounds every coordinate, while the complex component grows without bound. Therefore each two-sided C-orbit meets the strict root cone {s,u,d>=0, u<s+d} exactly once. Indeed the first nonnegative point has an inverse with a negative coordinate exactly when u<s+d. Positive integral norm points have y≠0 automatically.

The norm-one root set contains exactly (0,0,1): by the sharp height bound L<=5 (c>1/216), and the 36 strict root-cone triples of height≤5 have minimum norms at L=1..5 equal to 1,7,4,19,11, with the unique norm-one triple as stated. This is also independently present in the archive. Consequently every unit with positive real embedding is alpha^j for j in Z. Multiplying negative-real units by -1 shows the entire unit group is {±alpha^j}. No appeal to a conjectured fundamental unit is needed.

## 3. The complete ideal dictionary
The f discriminant is -44. The order Z[alpha] has index dividing2 in the ring of integers. If index2 occurred, the field discriminant would be -11. By the standard [Minkowski class bound](https://www.math.ucla.edu/~sharifi/notes/algnum-ch04.html), in signature (1,1), degree3, every ideal class contains an integral ideal of norm at most (4/pi)(6/27)sqrt(|D|). For |D|=11 the bound is less than1, impossible even for the identity class. Thus Z[alpha] is maximal. For |D|=44 the bound is less than2, so the class group is trivial. This is the classical theorem applied to a verified discriminant, not a novel class-number theorem.

For any integral ideal a, choose its principal generator z with positive real sign. Its norm is N(a)>0. Any two positive generators differ by alpha^j, so the previous fundamental-domain argument chooses exactly one integral strict-root triple. Conversely every R_K triple gives an ideal of norm K. This is a bijection.

Therefore r(K)=|R_K| is exactly the multiplicative coefficient function of the Dedekind zeta of Q(alpha):
    sum_{K>=1} r(K) K^-w = zeta_Q(alpha)(w), Re w>1.
The exact local prime-power laws (e>=0) are:
* p=2: r(p^e)=1 (f mod2=(x+1)^3).
* p=11: r(p^e)=e+1 (f mod11=(x-7)^2(x-9)).
* p not 2,11, with irreducible f mod p: r(p^e)=1 if 3|e, 0 otherwise.
* one linear and one quadratic factor: r(p^e)=floor(e/2)+1.
* three linear factors: r(p^e)=binom(e+2,2).
These follow by unique factorization of ideals and the residue degrees given by Dedekind–Kummer for the maximal monogenic order. Thus primality alone does not determine the existence or multiplicity of a norm shell. Example 47 has three linear factors, so r(47)=3 and r(47²)=6, while p=3,5 are inert. This explains the entire arithmetic shell census, not just its first few values.

## 4. Exact volume and lattice asymptotic
Let B be the compact strict-root region N<=1 (including its boundary for volume). In embedding coordinates its measure equals that of any positive-real fundamental domain for multiplication by alpha with the same norm cutoff, because the maps have determinant one and partition the domains measurably by orbit. Take 1<=x<alpha and |y|²<=1/x, omitting y=0 of measure zero. Its embedding volume is precisely
    integral_1^alpha pi/x dx = pi log(alpha).
The coordinate-to-embedding Jacobian is sqrt(44)/2=sqrt(11), since the coefficient map is unimodular and converting a conjugate embedding pair to real/imaginary parts divides absolute discriminant determinant by2. Hence
    Vol(B) = pi log(alpha)/sqrt(11) = 0.57721844949...
This sharp fundamental-volume identity is also the classical ideal-zeta residue in this special field (class number1, fundamental unit alpha), recovered directly from the positive recurrence cone.

Because c>0, the closed cone section on the sphere is compact and its norm-positive radial boundary is smooth with bounded derivatives. The region B has a finite piecewise Lipschitz boundary (cone planes and radial norm surface). Grid cubes intersecting a dilated boundary number O(t²), by covering each Lipschitz chart with O(t²) parameter squares; interior cubes match volume exactly up to those boundary cubes. Thus
    sum_(1<=K<=X) r(K)= [pi log(alpha)/sqrt(11)] X + O(X^(2/3)).
Removing nonprimitive triples gives coefficient divided by zeta(3), with the same error order: apply Möbius inversion on common integer divisibility, norm scaling by g³, and sum O(X^(2/3)/g²), with the omitted main-term tail O(X^(1/3)). This is a shell-orbit count, NOT a count of distinct tournament Hamilton values or an assertion of physical realizability.

## Controls
Exact integer enumeration using the new height fence through K=10,000 found 5,786 roots (4,808 primitive). Independently computed the prime-factor multiplicative formula using mod-p root counts and explicit ramified factors. All 10,000 coefficients agreed. The predicted leading count is 5,772.18449..., not fitted from enumeration.

## Archive synthesis
* [March S100 orthogonal shadow](https://github.com/eliottcassidy2000/math/commit/16d3363f7b7f4269175153bd624bde0f92872e01): the complex two-dimensional projection is exactly the missing transverse register; real height alone cannot classify the shell.
* [May S1 good-cut bucket](https://github.com/eliottcassidy2000/math/commit/018c1caa9394e6a68bcda58fb8a07b976fc48627): a literal interval cut selects a canonical stratum. Here u<s+d is a true unique fundamental-domain cut; no assertion that good-cut invariance is equivalent.
* [July S236 two-scale cluster limit](https://github.com/eliottcassidy2000/math/commit/ec48a9f2f9042cca156ef92f92c920f0886652c9): a continuous volume is usable only after an exact lattice transfer. Here the Lipschitz boundary gives the uniform X^(2/3) remainder and the ideal bijection separately gives exact coefficients.
* [Gauss S128 signed prime shelves](https://app.slack.com/archives/C0CR5PHT4LR/p1798053628390379): split, inert and ramified factors are literal different register geometries here. The norm-root cone glues exactly to the ideal zeta, unlike gluing a still-hypothetical absolute shtuka.
* [Atlas height-volume envelope](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/height-volume-envelope/README.md): optimize the marked cone and prove the transfer before interpreting its counting constant.

These exact arithmetic results strengthen the historical normalized guard recognition but neither prove RH for this Dedekind zeta nor general Collatz descent.

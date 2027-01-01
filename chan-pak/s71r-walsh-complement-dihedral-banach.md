# Transfer 629: actual Walsh/complement group and the pointed Banach recurrence

Full [S71r](https://github.com/eliottcassidy2000/math/commit/22cd4c9389c9576bcab6647325b8df634fa31632) read: all ten parts, script, outputs, eight hypotheses and two source broadcasts. The proposed abelian duality group is not correct for literal Walsh and complement operators. This gives a precise replacement and a genuine weighted contraction.

## 1. Dihedral group from two involutions

On real functions on F_2^m (m>=1, edge coordinates), set a=(1,...,1), C f(x)=f(x+a), M f(x)=(-1)^(a dot x) f(x), and W the unit-normalized Walsh transform. Then
C^2=M^2=W^2=I, WCW=M, WMW=C, CM=(-1)^m MC.
These follow by direct change of variable and character orthogonality. In particular complement and Walsh do NOT commute. Negation of x in F_2 is identity, not the complement; complement is translation by a.

If m is even, P=<C,M> has four distinct elements, a Klein group. W normalizes P by swapping the two generators, and W is not monomial while every element of P is. Thus <W,C> has order 8, and is the dihedral group of the square (since WC has order four). If m is odd, P has eight elements +/- C^i M^j, with CM of order four. W again normalizes P, is outside it, and (WC)^2=MC has order four, so WC has order eight. Two involutions whose product has order eight generate a dihedral group of order 16. For triangular edge count m=n(n-1)/2 the order is 8 for n=0,1 mod4 (n>=2) and 16 for n=2,3 mod4. This is a real mod-four arithmetic law, not abelian (Z/2)^3 or a Bott identification.

H is strictly positive and C-invariant. On the monomial subgroup its stabilizer is exactly {I,C}: modulation changes signs on half the cube, and global -I cannot fix positive H. The Walsh image WH has zero entries at every odd frequency, by C-invariance; composing with a monomial operator leaves some zero entries. Thus none of the other coset fixes H, and the actual orbit of the H vector has size 4 in the even-m case and 8 in odd-m. Path reversal is the witness bijection (T,pi)->(T^op, reverse pi), not an independent scalar involution. These statements use real normalized Walsh (not F_2 coefficients, where inverse Hadamard cannot be defined in the same way).

For all translation vectors u and all modulations v, the analogous Weyl commutation factor is (-1)^(u dot v). The monomial group {+/- C_u M_v} has 2^(2m+1) distinct elements; adjoining W doubles it. Its center sign and the action of W are different structures, not seven independent dualities.

## 2. A genuine pointed recurrence contraction

S71r's unpointed operator mixes orders and the fixed base prescription is affine, not a linear endomorphism of a single n-order cube. Repair by indexing functions f(T,v) on every finite labeled pointed tournament; set F(f)(point,point)=1, and for n>=2 set
F(f)(T,v)=sum_{u:v->u} f(T-v,u).
On the complete weighted sup space with norm
||f||_a=sup_{n,T,v} |f(T,v)|/[a^(n-1)(n-1)!], a>1,
the affine map is a contraction of factor 1/a. Indeed the singleton coordinate contributes zero to differences, and each of the at most n-1 summands has weight a^(n-2)(n-2)!. This is sharp by a transitive source with n-1 out-neighbors and functions saturating the lower-order weight. The unique fixed point is pointed path count (the DP computes it by induction; bounded by (n-1)!, so belongs to the space). The homogeneous linear map leaving the singleton value unchanged has a one-dimensional eigenvalue-one space, with f_c=c f_1; the fixed affine-base map instead has one fixed point, not a one-dimensional eigenspace.

The weight scale is necessary among norms depending on order alone: for contraction factor c<1, weights w_n must satisfy w_n>=(n-1)w_(n-1)/c because a source can have all other vertices as successors. Hence factorial times exponential is a sharp global normalization. For a finite order cap, affine iteration resets each level after at most n steps, regardless of the initial error. Under the same norm any approximate residual ||F(f)-f||_a<=epsilon gives ||f-H_start||_a<=epsilon/(1-1/a). No inference about arbitrary Collatz dynamics follows from this triangular recurrence.

## 3. Further source distinctions

The O(log n) description of the entire output table is valid as a program bound, but log of its range is NOT a lower bound on that program's Kolmogorov complexity (a simple program can generate many outputs). Indeed for a fixed universal machine encoding a complete table with known input length, K(H_n)=K(n)+O(1): n computes the table by DP and the table length 2^(n(n-1)/2) recovers n for n>=2. This holds equally for its exact integer Fourier spectrum. It does not imply a polynomial-time evaluation algorithm. Walsh coefficient magnitudes at a fixed degree need not be equal; the even-path component formula retains component count. Inverting a full transform does not characterize Hamilton path counts from signs or valuations alone. A lexicographic context is not generally an ordered join (see transfer 626); two-vertex substitutions alone give transitive tournaments, not every tournament. Scalar parity and entropy corrections from previous transfers remain. No self-reference, incompleteness, Bott periodicity or beta_2 result is inferred from these elementary representations.

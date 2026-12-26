# Logarithmic positive-word steering in the golden tournament prefix family

Transfer 355/5415, from [S155](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S155.md) and its [sparse exact-output result](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/sparse/NOTE.md). The [preceding transfer](https://github.com/eliottcassidy2000/each-problem/commit/b9887d1b45116ca5b6bcf6a4ee6cafd9c91a7cab) proved full congruence orbits on all moduli coprime to30 but gave no compact word-length bound. Here we obtain a polynomial height bound on a broad modulus family, using positive words of a single common clock and the super-approximation theorem. This is **not** absolute count coverage, and does not claim all arbitrary mixed powers.

Use the inherited literal matrices and seed
```
A=[[11,18],[4,7]], B=[[5,8],[2,3]], z0=(25,34),
h=Y+6 when the number of B symbols is even;
H=3h+2 or 3h+4.
```
The source establishes literal strong companion tournaments for every such positive word. Define three four-letter blocks W0=AABB, W1=ABAB, W2=BAAB. Every block contains exactly two A and two B, so has determinant25 and even B parity. The source word need not be inverted to get any actual target.

**Theorem (using known super-approximation).** Fix E≥1. There exists a constant K_E such that for every M≥2 coprime to 2·3·5·7·11, if M is a prime power OR all its prime exponents are at most E, then for some common block count r≤K_E log M every primitive row modulo M is attained from z0 by a positive word of r of these blocks. Moreover each row has between (1/2)·3^r/N and (3/2)·3^r/N representatives, N=#primitive rows. Each literal companion attains every residue modulo M with a word of length O_E(log M) and positive Hamilton count at most M^C_E for a fixed C_E. The bound does not claim efficient exact Hamilton counting, nor score preservation. The constants are supplied qualitatively by the expander theorem, not numerically optimized.

## 1. Two relative generators and their full local images
The pairwise ratios W_i W_j^-1 have determinant1. Let
```
C=B A B^-1 A^-1 = (1/5)[[353,-932],[136,-359]],
D=A C A^-1 = (1/25)[[111173,-297812],[41512,-111203]].
```
Then W1 W0^-1=D and W2 W0^-1=C D, so the ratio group is exactly Gamma=<C,D> in SL2(Z[1/5]). Write C0=5C, D0=25D. Both have nonzero trace mod every p≥13 (their traces are -6,-30). The determinant of C0D0-D0C0 is -663552000, with prime factors 2,3,5 only. Thus no simultaneous eigenline, and no commuting; projective commutation with minus sign would force zero trace, impossible here. Dickson's prime-field classification, as in the preceding transfer, excludes triangular and cyclic/dihedral subgroups. The gcd of off-diagonal entries and the diagonal difference of C0^i for i=1,...,5 is
```
4,24,44,336,3116.
```
The only primes p≥13 in those integers are19 and41. Hence outside these two exceptions C has projective order>5, ruling out the three exceptional groups. At 19 and41 exact local multiplication closure gives orders 6840 and 68880 respectively, the full SL2 sizes. Therefore Gamma modulo every p≥13 is SL2(F_p). (At p=7,11 the orders are 48,24, which is why those primes are excluded.)

The unipotent-lift argument in transfer354 now gives surjectivity modulo each p^a: choose an element reducing to I+E12; its pth power modulo p² is I+pE12, because the correction term is a sum of degree≤2 polynomials in i modulo p. Conjugate to span sl2, take powers to lift every layer, and lift the determinant-one reduction. Each SL2(Z/p^a) is perfect with sole nonabelian simple composition factor PSL2(F_p). Distinct primes have no common nontrivial quotient, so Goursat gives the full simultaneous product of these groups, i.e. Gamma_M=SL2(Z/M). This proves transitivity of the ratio group on primitive rows, independent of any prime-power bound.

For the Zariski-density hypothesis in characteristic zero, the trace of C is -6/5, not an algebraic integer, so C cannot have finite order. Its two eigenvalues are distinct, and its powers are Zariski dense in its one-dimensional diagonalizable torus. The same holds for D, a conjugate. Their Lie algebra directions, after rational rescaling, are X=C0+3I and Y=D0+15I. Their commutator is
```
[X,Y]=[[1813248,-4787712],[686592,-1813248]],
det of (X,Y,[X,Y]) in traceless upper-left/upper-right/lower-left coordinates
=663552000 != 0.
```
Thus their joint Zariski closure has full sl2 Lie algebra and is SL2.

## 2. Super-approximation gives a common positive word length

Invoke [Salehi Golsefidy, Super-approximation II, Theorem 1](https://arxiv.org/abs/1602.00409) for the fixed symmetric set of ratio generators in Gamma. The connected Zariski closure SL2 is perfect, so the finite quotient Cayley graphs expand uniformly over prime powers and over moduli whose prime exponents have a fixed upper bound. This is the cited result, not an assertion of uniform expansion for unrestricted mixed powers.

Let U_i be the unitary permutation operator on primitive rows given by right multiplying by W_i. With the uniform probability space on these N rows put P=(U0+U1+U2)/3. Its product PP* is the symmetric average over the nine pair ratios. The nonidentity support generates Gamma_M, and each occurs with weight at least1/9. The Cayley spectral gap transfers to the transitive row quotient by lifting functions to the group. Comparing Dirichlet forms transfers it to the weighted operator PP*, which is positive semidefinite. Thus for mean-zero functions ||P||≤alpha_E<1 uniformly, since the norm squared is the norm of PP*. The adjoint has the same bound on mean-zero densities.

Starting at z0, the initial density relative to uniform has centered L² norm sqrt(N-1). After r random positive blocks the L² norm is at most alpha_E^r sqrt(N-1). Pointwise error is at most an additional sqrt(N) factor, so every relative density lies in [1/2,3/2] when N alpha_E^r≤1/2. Since N≤M², take a common r=O_E(log M). Each path has probability 3^-r, proving the representative-count inequalities and full positive-word support at the same length. This is where expansion of the *ratio* group pays for the asymmetry of the actual positive word; the group proof does not simply replace an inverse letter by an uncontrolled power.

All blocks have even B parity. Given any target residue H, choose Y=(H-20)/3 (or (H-22)/3) and X=1. Positivity of matrices gives a uniform bound: each original letter grows the L¹ row norm by at most29, so 4r letters grow the seed sum59 by at most29^(4r). Hence the literal integer H lies below M^C_E for a fixed exponent after absorbing constants. The earlier S155 sparsity theorem shows why this still does not provide exact target coverage: it takes polynomial height (with exponent greater than1) to fill all residue slots. No claim that these constants are sharp.

## Exact small-prime checks
The exceptional ratio-group orders were independently obtained by BFS over the four named matrix entries; the exact finite rows are:
```json
[[7,48,336,[2,4,2,1],[5,6,4,5]],[11,24,1320,[9,5,3,3],[6,8,3,6]],[19,6840,6840,[6,15,12,8],[7,18,9,7]],[41,68880,68880,[5,35,19,2],[14,30,9,34]]]
```
Columns p, group size, SL2 size, C mod p, D mod p. The small prime exclusions and Lie determinant use integer arithmetic only. The uniform mixing theorem uses the cited analytic expansion theorem; no finite mixing experiment establishes it. The modular-count proof remains valid for every eligible modulus even though mixed prime-power uniform expansion was used only on the stated modulus families.

Archive lenses: [S155 four-prime mixed orbit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session155_spectrum_20261103/prefix31/NOTE.md) supplies the older finite-prime reference point; [regular shortlex logarithmic density](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/regular-shortlex-log-density-independent-audit-codex-20260816.md) separates word length from weighted magnitude; [Gray odd-wheel mixing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/weil-gilbreath-gray-first-hit-odd-wheel-mixing.md) is the abelian character counterpart. The peer's strong named-score dyadic/ternary/quinary selectors solve a different modular problem with explicit polynomial vertex counts; here equal-stock positive words meet a uniform height bound, without promising score preservation or a competitive absolute representation.

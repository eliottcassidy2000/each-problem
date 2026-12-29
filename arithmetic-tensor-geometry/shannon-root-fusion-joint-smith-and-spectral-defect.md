# Root fusion: exact joint Smith bank and additive/multiplicative spectral defect (C097 extension)

Source: conversation range 42157–42579, the marked forest lattice operation direct sum A_(n_i−1) -> A_(sum n_i−c), in particular 4·5·6=120 -> 4+5+6−2=13. We prove what is retained by keeping both the old separated geometry and any family of marked root-fusion charts.

## 1. Literal common coordinates, distinct forms
Let c>=2 and n_i>=2, d_i=n_i−1, N=1+sum_i d_i. In the root-star basis on each original group (e_j−e_root), the separated Gram is G0=direct sum_i (I_(d_i)+J_(d_i)). Identify the roots of any subset of original groups. A whole partition P of {1,...,c} describes simultaneous fusions: the new Gram G_P is block diagonal over partition blocks B, with block I_(sum_{i in B}d_i)+J_(sum d_i). The underlying integer basis is unchanged; we are changing its metric, not identifying isometric lattices. Thus det G0=prod n_i and det G_P=prod_B (1+sum_{i in B}d_i).

## 2. Full joint arithmetic kernel, for every modulus
Retain G0x and G_P x modulo arbitrary m>=2. The first being zero forces all coordinates of x within group i equal t_i and n_i t_i=0. In any new fused block B, the row equation is t_i+sum_{j in B} d_j t_j=0 for i in B. Hence every t_i in B is equal to one t_B, and the equation reduces to (1+sum d_j)t_B=0, equivalently (|B|−1)t_B=0, since n_i t_B=0 for each i.

For ANY collection of fusion charts, form a hypergraph with original groups as vertices and every fused block as a hyperedge (singletons allowed). On each connected component C the common t_C is annihilated by every n_i (i in C) and by every |B|−1 for blocks in C. Thus
```
g_C = gcd({n_i : i in C}, {|B|-1 : B in C})
ker(stacked observer mod m) = direct sum_C Z/gcd(m,g_C).
```
Zero entries in a gcd impose no condition. This is exact including composite m. It also gives the entire torsion cokernel of the stacked integral matrix G0,G_P,... (as column map), by Smith normal form: all nontrivial elementary divisors are those of the cyclic factors Z/g_C, and the remaining Smith factors are units. Alternatively in the row-span presentation, G0 gives e_j−e_k within each original group and n_i t_i=0, then each fusion equates the t_i and adds its block-size constraint. The free part of the cokernel of the tall column matrix has the expected dimension (row count minus column rank); no additional torsion.

For full fusion alone, g=gcd(n_1,...,n_c,c−1)=gcd(n_1,...,n_c,N). Thus the two charts together erase all but one possible cyclic defect. In the 4,5,6 example g=1; the separate discriminant 120 and fused 13 are individually nontrivial but their joint marked read is integrally primitive. For c odd and every n_i even, the joint full-fusion read always has at least a residual order-two factor, whereas for even c it has no even torsion.

## 3. Sharp number of fusion charts
If only one pair may be fused per additional chart, then ceil(c/2) charts are necessary and sufficient to erase all joint kernel over EVERY modulus: each untouched group retains Z/n_i; each chosen pair kills both its groups because |B|−1=1. A pair-edge cover attains the bound, independent of sizes.
If a whole partition may be fused in one chart, one extra chart suffices when c is even (pair all groups) or when c is odd and at least one n_i odd (choose a triple containing that odd group, pair the rest; the triple gcd with 2 is one). If c is odd and all sizes even, every partition has at least one odd-size block, so its common line has even torsion. Two charts suffice by pairing all but one in the first and fusing the leftover with any other group in the second. These are exact information prices, not an assumed isometry.

## 4. The rank-c metric deformation
For the full fusion, relative positive form G0^-1/2 G_all G0^-1/2 acts as identity on the within-group sum-zero space, dimension N−1−c. On normalized block-constant vectors it is
```
M = diag(1/n_i) + vv^T,  v_i=sqrt(1−1/n_i).
```
In particular the diagonal entries are 1. M-I is diag(v)(J-I)diag(v), so one eigenvalue is >1 and c−1 are <1. Its determinant is N/prod n_i, using the matrix determinant lemma. The secular equation is 1+sum_i v_i²/(1/n_i−lambda)=0 away from poles; repeated n_i give fixed difference modes on the appropriate equal blocks. For equal n_i=n it gives compression 1/n with multiplicity c−1 and expansion c−(c−1)/n with multiplicity one. These are eigenvalues of relative *squared norm*, not scalar contraction ratios for Collatz.

For (n1,n2,n3)=(4,5,6), the three nontrivial eigenvalues have monic polynomial
```
lambda^3−3 lambda^2 + (133/120)lambda−13/120.
```
Hence the 120→13 arithmetic is a literal rank-three form deformation with determinant ratio13/120 and one expanding versus two contracting squared-norm modes. The remaining relative eigenvalues are nine ones (total rank12). The integral stack has no ambiguity at all, despite the spectral contraction in two directions. This distinguishes volume and information.

## 5. Replay and connections
8,208 exhaustive tests of the original and one partition chart for c=2,3,4, n_i=2,3,4, moduli 2..7, checking 98,492 originally invisible vectors; all predicted kernel cardinalities match. The hypergraph proof is independent of that replay.

Three structural lenses: [the old root-marked finite curvature bank](https://github.com/eliottcassidy2000/each-problem/commit/0ab2551d33926dbc4cdb3c3f65e3eb271ee67bd8) likewise separates linear invisible directions from actual data; [integral two-coordinate Smith seam](https://github.com/eliottcassidy2000/each-problem/commit/734b076e161bfcee8e675d29e4ce08e16d65ddd9) supplies an example where a named mark preserves cyclic torsion; [cyclic-order modulus and signed semidihedral clock](https://github.com/eliottcassidy2000/each-problem/commit/f1f714aa2af81ed304ac2a49ebc71ff7229f843a) distinguishes relative modes from actual group representation. The peer's [primitive Gaussian spinor common-domain tariff](https://github.com/eliottcassidy2000/each-problem/commit/4e3853113a8197639286e76d2d63116e0ca79aa1) prices a literal intersection of lattices; this is the complementary joint map on a common integral coordinate domain. The arithmetic and parity theorem is exact, but does not supply an absolute shtuka, a Collatz contraction, or a solution to the four-exponentials conjecture.

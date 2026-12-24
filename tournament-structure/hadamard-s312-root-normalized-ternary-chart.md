# S312 extension: root-normalized ternary cluster charts have a golden critical point

Source: [archived cluster chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/CLUSTER_CHART.md). The source identifies leading-unit signs of Q_3 determinants with the switching closure of the binary ordinal/cyclic ternary grammar. Here is a constructive canonical test and exact labeled census, removing the need to search switches.

## Root normalization (works for every p=3 mod 4)

Write b_ij=-b_ji in {+1,-1} for the arc signs. Choose any labelled vertex r; switch each other vertex independently to make every arc out of r. The remaining sign is c_ij=b_ri b_ij b_rj, a switching-invariant triple sign with r named. There is a projective leading-unit realization iff this single normalized deletion has an *affine* leading-unit realization.

Indeed, in a projective realization take the root column to (0,-1) by an SL_2(Q_p) change of chart. Each other column is s_i(1,x_i); the determinant from the root is s_i. The normalized signs between the others become chi(x_j-x_i), since chi(s_i)^2=1. Conversely prepend (0,-1) to the affine points (1,x_i), then undo the switch by multiplying selected columns by -1. No choice of root changes the answer. In the affine chart, first distinct p-adic digits determine the Paley arc, and recursing constructs exactly the grammar of induced Paley(p) joins. Integer coordinates suffice by choosing finite digit expansions at each recursive split. Thus this is a root-normalized, one-chart recognition test even at odd primes beyond 3.

## Exact enumeration at p=3

Let A be the affine grammar: singletons, ordinal joins, and cyclic joins of three nonempty A objects. Every A has a unique sequence of strongly connected components. Each component is either a singleton or a cyclic join C3[A,A,A]. The three child modules in this cyclic join are intrinsically the maximal proper modules: a module meeting two child blocks must contain the third (any outside vertex there distinguishes), and then must contain all three blocks by the same argument. Therefore there is no overcount or alternative parse.

For labeled exponential generating functions let a count nonempty affine charts and u count their strongly connected components. Then
```
u = z + a^3/3
a = u/(1-u)
z = a/(1+a) - a^3/3.
```
The factor 1/3 is the cyclic order on three nonempty labelled blocks. On n named projective vertices fix one root. Every rooted affine (n-1)-tournament has exactly 2^(n-1) distinct switch lifts, determined by the orientation of each root arc. Hence P_n=2^(n-1)(n-1)![z^(n-1)]a, with P_1=1.

Exact recurrence: U_n=1[n=1]+(1/3)sum_{i+j+k=n, i,j,k>=1} multinomial(n;i,j,k) A_i A_j A_k; A_n=U_n+sum_{1<=i<n} binom(n,i) U_i A_{n-i}, A_0=1.
Affine counts n=0..12: 1, 1, 2, 8, 64, 760, 11360, 205520, 4399360, 108801280, 3049625600, 95521395200, 3306847667200.
Projective counts n=1..9: 1, 2, 8, 64, 1024, 24320, 727040, 26306560, 1126236160.

In particular all tournaments through five vertices admit Q_3 determinant-leading-unit charts. At six vertices exactly 24,320 of 32,768 do; 8,448 fail. This is a first obstruction at the 5→6 boundary, not a claim on Fermat primality or Moore graphs.

## Golden critical radius

The implicit positive recursion a=(z+a^3/3)/(1-z-a^3/3) has a first real branch singularity where dz/da=0, i.e. a(1+a)=1. Put t=(sqrt(5)-1)/2. The radius is rho=t/(1+t)-t^3/3=t^2-t^3/3=(4-5t)/3. For rigor, the nonnegative coefficients and fixed-point iteration imply convergence for all 0<=z<rho (bounded above by the smaller nonnegative root). The derivative of the inverse diverges as z increases to rho, proving the radius is exactly rho. In particular the exponential growth constant of A_n/n! in limsup is rho^-1; projective chart counts have an extra factor 2 per vertex. The golden ratio is forced by the competition between ordered concatenation and cyclic ternary branching, rather than inserted as an address convention.

## Further directions and fresh roots

- [S302 metagraph metric](https://github.com/eliottcassidy2000/math/commit/1c4656dcbbeed2b910e679e85a9d289537a2f135): root normalization is a canonical reduction of the search space, not a quotient distance; changing one nonroot arc preserves the root gauge and changes exactly one normalized entry.
- [S67 Dedekind covering finite sums](https://github.com/eliottcassidy2000/math/commit/a6369550857de08fcd04d786a7e9d10fd808ef71): the cyclic factor 1/3 in the EGF is a true stabilizer, distinguish it from a regularized or limiting coefficient.
- [S97 Poisson relation lattice](https://github.com/eliottcassidy2000/math/commit/6f921b29ae629a09c570e7aeda4b0f144b22488d): separate a count of admissible charts from a count of actual geometric coordinates; the latter has infinitely many lifts of every accepted finite grammar.
- Euclid [Petersen weighted-face semigroup](https://github.com/eliottcassidy2000/each-problem/commit/f807f9ef166b8124de95501810cb46ce2ed6b881): both give a canonical intrinsic test after removing a redundant presentation (face-total lattice versus vertex switches), but residual arithmetic index and chart-exclusion counts are different invariants.

# S44 transfer: the discrete Eisenstein metric and the first angular spectral correction

Source: [mac-mini S44 / HYP-3703](https://github.com/eliottcassidy2000/math/commit/7b0681448610d6114104b05d4f5bc214405562b1). This separates the lattice covering metric from the one-dimensional physical runner clearance. It does not prove the asserted global covering minimum or any general Lonely Runner conjecture.

## 1. Literal quotient, not an isometry of square and triangular metrics

For integer n>=3 let D=n²−n+1 and zeta=exp(i*pi/3). The map Z[zeta] -> Z/D sending zeta to n is a ring quotient, since n²−n+1=0 modulo D. Its kernel has basis u=(n,-1), v=(1,n-1) in the (1,zeta) coordinates: both map to multiples of D and determinant D. The unit directions give the circulant graph with steps ±1, ±n, ±(n−1). Its graph metric is the quotient of the axial word norm M(x,y)=max(|x|,|y|,|x+y|), not the Euclidean norm sqrt(x²+xy+y²) or the circular scalar distance ||k/D||. The triangular and square coordinate groups are isomorphic, but their Gram forms are not unimodularly congruent (determinants 3 and 4 in the source normalization).

The diameter is R=floor((2n−1)/3). This is a special case of the known Eisenstein–Jacobi network distance theory ([Frobenius circulant graphs of valency six, Eisenstein–Jacobi networks, and hexagonal meshes](https://www.sciencedirect.com/science/article/pii/S0195669813002497/pdf), Theorem 6); here is a direct marked proof. The fundamental parallelogram splits into two triangles 0,u,v and u,v,u+v related by reflection. In the first, every integral point except 0,u has x>=1,y>=0,x+y<=n. Its distances to 0,u,v are respectively x+y, max(n−x,y+1), max(x−1,n−1−y). If both latter exceed R, then y>=R is impossible (it gives distance to v <=R since n<=2R+1); likewise x>=R+2 is impossible (distance to u <=R). Thus x<=n−R−1 and y<=n−R−2, giving x+y<=2n−2R−3<=R. This proves the upper bound. For the lower bound choose z=(n−R,n−1−R). Any kernel point (X,Y) at distance <R would satisfy 2−n<=X<=n−1, 2−n<=Y<=n−2. The inverse basis coordinates ((n−1)X−Y)/D and (X+nY)/D both have absolute value <1 by these bounds, hence the only kernel point is zero. Yet M(z)=2n−1−2R>=R.

## 2. Exact first spectral shell

For the unnormalized graph Laplacian the k-th character has eigenvalue
L(k)=4[sin²(pi k/D)+sin²(pi nk/D)+sin²(pi (n−1)k/D)].
The first positive eigenvalue is exactly L(1), with precisely the six characters ±1, ±n, ±(n−1). In particular D L(1) -> 8pi².

Proof: center residues U=k, V=nk, W=(n−1)k modulo D in [−D/2,D/2]. The candidate has L(1)<=8pi²/D. Since |sin(pi U/D)|>=2|U|/D, any minimizing character has U²+V²+W² <= pi² D/2. If W differs from V−U, the three signed residues sum with signs to ±D and their squares sum >=D²/3, impossible for n>=5 (D>=21>3pi²/2). Thus W=V−U. The lattice of (U,V) has basis (1,n),(n,n−1), determinant −D. Writing (U,V)=a(1,n)+b(n,n−1), we obtain
Q=U²+V²−UV=D h, h=a²+ab+b².
The positive integral values of h start 1,3 (h=2 impossible modulo 3). For h>=3, L(k)>=32h/D>=96/D>8pi²/D. The six h=1 characters are precisely the stated orbit and give equal eigenvalues by permutation/sign of U,V,W. For n=3 all nonzero characters form the orbit. For n=4 the other six have absolute triples {2,5,6}, strictly larger componentwise than {1,3,4}; sin² is increasing on [0,1/2]. This closes all n>=3.

## 3. First anisotropic information is degree six

Fix integer a,b and let n tend to infinity. For all sufficiently large n the character k=a+nb has centered U=a+nb, V=na+(n−1)b, W=V−U. Taylor expansion with uniform error for bounded h gives
L(k)=8pi² h/D − (8pi⁴/3)h²/D² + (8pi⁶/45)[2h³+3(UVW)²/D³]/D³ + O_h(D^-4).
Indeed the sums of squares, fourth powers and sixth powers of U,V,W are respectively 2Q,2Q²,2Q³+3(UVW)²; expand 4sin². Thus quadratic and quartic reads see only the radial norm h, but the sixth read sees the angular seam (UVW)², approaching a²b²(a+b)² after normalization by D³. This is a genuine higher-order correction, not a shared numeral.

Example: h=49 from (7,0) and (5,3). Their angular limits are 0 and 14400. Consequently
D³[L(5+3n)−L(7)] -> 7680 pi⁶ >0.
They agree through order D^-2 but separate at D^-3. This is the triangular reciprocal-lattice analogue of the named-vertex higher-Walsh interaction in [peer transfer 1494](https://github.com/eliottcassidy2000/proven-conjectures/commit/1d6a002441b640c73756df238eee654334d64dae): the leading common read is not the full joint geometry. Related [higher-degree correction](https://github.com/eliottcassidy2000/each-problem/commit/f2d078ec72cbb56ea484ba07a4b535df89646d50) isolates a named new site rather than conflating the higher-order term with the main effect.

## Replay

Breadth-first search of every residue for n=3..150 (1,125,096 vertices) gave the stated diameters; numerical sine-eigenvalue comparison on 1,124,948 nonzero characters found precisely the stated six minima. The proofs above do not rely on floating-point comparisons. Reproduce by BFS on Z/D with the six steps and evaluate the displayed L(k). At n=14, D=183, radius=9, L(1)≈0.4237576215. The physical construction's reported clearance 14/183 is a different observable: even the exact graph covering distance and spectral gap do not imply it. The missing step remains an inequality linking actual runner bad arcs to a two-dimensional quotient's optimal covering, not merely an equality of ring coordinates.

Three fresh context lenses:
- [Fractional bits on the Cayley line](https://github.com/eliottcassidy2000/math/commit/aac4f81350c7f29a24b682e51911cb4c41b48749): the same parameter has distinct additive and nonlinear metrics; preserve the actual metric.
- [Unit-distance impairment atlas](https://github.com/eliottcassidy2000/math/commit/632a839d2dae8d1042111eee0fbddc12cd47cc1e): dropping marked direction pairs can lose geometric information; the cubic product is the explicit angular register here.
- [Seven-clock partition versus safe peel](https://github.com/eliottcassidy2000/math/commit/e1e3e7ffdceb0fe6f999836f704f6a057bf6404d): an exact coordinate equivalence is not automatically a smaller proof obligation. This is the same caveat for the Eisenstein lift.

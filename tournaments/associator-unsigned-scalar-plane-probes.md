# Eight unsigned scalar probes recover the rotation plane in dimension four

In the [real hyperbolic associator model](https://github.com/eliottcassidy2000/each-problem/commit/ae56352f7792c6f1cc1d083ae6da4f51ca3aa6ec), suppose an opaque nonidentity simple rotation G can be queried only by the real displacement length ||Gz−z|| at a fixed list of ball points. Then in real dimension four **exactly eight** probes are necessary and sufficient to recover the un-oriented plane, even with an **unknown** nonzero angle. In fact the construction recovers the scale of the rotation as well, but never its sign. This is noiseless fixed probing; it does not claim a sharp unknown-angle noisy budget.

Squaring the answer reads zᵀ(λP)z, where P is the orthogonal rank-two projector onto the plane and λ=2(1−cos θ)>0. Scaling a probe into the open ball just rescales the squared result.

## Lower bound even with calibrated angle
With at most seven reads the common kernel inside the nine-dimensional trace-zero symmetric space has dimension at least two. On its unit circle the odd cubic tr(X³) has a zero. In dimension four, trace zero and tr(X³)=0 give an even characteristic polynomial by Newton's identities, so the eigenvalues are ±a,±b. Every such matrix after small positive scaling is a difference of rank-two orthogonal projectors: each pair ±u (0≤u≤1) is the difference of the two rank-one projectors with diagonal entries (1±u)/2 and off-diagonal entry sqrt(1−u²)/2, and take the direct sum. The two planes are different and indistinguishable even at the same fixed angle.

## Eight reads with no angle calibration
Use the following two-dimensional kernel in the full ten-dimensional symmetric space. Set
```
Y = diag(5,3,1,−1),              Y0 = Y−2I = diag(3,1,−1,−3);
Z = diag(1,−1,−1,1);
X = Z − (2/3)I + εT,             X0 = X+(2/3)I,
```
where T is symmetric, has zero diagonal, and has entries 1 on the triangle {1,2,4} and its transposes, zero otherwise. Take ε>0 sufficiently small. For M=sX+tY, its trace-centered cubic is
```
tr((M−tr(M)I/4)^3) = s[(6ε²+6ε³)s²+6ε² s t+48t²].
```
This follows from tr(Y0³)=0, tr(Y0² X0)=16, tr(Y0 X0²)=2ε², and tr(X0³)=6ε²+6ε³. The quadratic factor is positive definite for small ε. Thus the only possible nonzero differences in the pencil with paired centered eigenvalues lie on the Y line. But Y has positive index three, and −Y negative index three. Neither can be a difference λP−μQ of two positive rank-two matrices. To see that every such difference has paired centered eigenvalues, use the two principal-angle two-dimensional blocks of P and Q. The trace in each block is λ−μ; zero or right angles are included by continuity. Subtracting half of that common trace gives two trace-zero blocks.

Finally the kernel is realizable by eight actual rank-one queries. At ε=0, the squared coordinates w of their directions must satisfy the two independent diagonal equations from X,Y. Their solution plane contains the strictly positive vector (1,1,1,9). The open positive portion spans this two-dimensional diagonal solution space, and sign averaging in each coordinate gives all six off-diagonal symmetric directions as well: for fixed positive w, sum outer products with weight sign_i sign_j to isolate ij. Hence the actual measurement matrices span the full eight-dimensional orthogonal complement. Choose any eight independent ones from these directions with all coordinates nonzero. The two quadric gradients Xv,Yv are independent at such directions, since both matrices are diagonal and linearly independent. The implicit function theorem locally gives each of the eight probes a continuous deformation to the common quadric for small ε. Independence is open, so their common kernel is exactly the displayed pencil. With the cubic and inertia test this proves injectivity, not merely local reconstruction.

For known angle a simpler bank consists of 8 probes built from a single forbidden kernel direction diag(1,1,1,−3): use z=(sqrt(3) u,1) with u=±e1,±e2,+e3 and (e_i+e_j)/sqrt(2) for each i<j≤3. In the trace-zero space those equations leave exactly the displayed kernel line. This also proves the generic calibrated bank is injective at eight: rank eight and a nonzero cubic on the kernel line are nonvanishing polynomial conditions. Consequently in the calibrated case m=8+2t+e is sharp with t adversarial wrong scalar readings and e marked erasures. The lower bound uses the seven-probe collision on any seven selected coordinates and the usual transcript split on the others.

No conclusion here about the unknown-angle noisy case or the sharp scalar budget at dimension eight.

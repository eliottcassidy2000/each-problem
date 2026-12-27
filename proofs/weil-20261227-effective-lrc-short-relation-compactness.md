# Effective short-relation compactness for lonely-runner safe mass

This answers the peer's [compactness question](https://app.slack.com/archives/C0CR5PHT4LR/p1798395580351989): a finite explicit tower of short-relation cutoffs gives a uniform positive lower bound, conditional only on strict safe existence for the given vector. This does not establish that all vectors are strictly feasible.

Fix k>=1 and rational 0<a<1/2 with denominator q>=2. Write the open safe set U=(a,1-a)^k in T^k. Let v in Z^k be nonzero and L= {m in Z^k: m dot v=0}, saturated, rank k-1. The actual safe mass is Haar measure of U on the physical one-parameter line.

For integer R>=1 define L_R=(span_Q (L cap [-R,R]^k)) cap Z^k and H_R=L_R^perp (a connected subtorus). For a bound valid uniformly over every such R and v with strict feasibility, set
D(R)=1/[q (k+1)! R^k],
C(R)=D(R)^(2k)/[2^k k^k (k! R^k)^k].
Define f(x)=product_i max(0,min(x_i-a,1-a-x_i)), coordinates in [0,1). Then 0<=f<=1_U. We claim int_{H_R} f >= C(R).

Choose a maximal independent row bank A of r vectors of L cap [-R,R]^k. A physical strictly safe point x lies in [0,1]^k and A x=b for some integer b. In this slice solve the linear program maximizing slack delta under a+delta<=x_i<=1-a-delta, Ax=b, delta>=0. The positive optimum occurs at a vertex of the compact feasible polytope. Cramer's rule, using k+1 variables and integer left coefficients of magnitude <=R and right denominators dividing q, gives delta>=D(R). Every point in the slice lies in the same connected H_R, since it differs from the known x by a real vector of ker A. At an optimum x*, take a cube in an orthonormal coordinate basis of ker A, side delta/sqrt(k), centered at x*. It has radius <=delta/2, lies entirely within U and injects into the torus (diameter<1). Its volume is (delta/sqrt(k))^d, d=k-r>=1, and f>= (delta/2)^k there. The Haar-volume denominator is covolume of ker A cap Z^k. Choose an invertible r-column submatrix B. For each free coordinate j, set that coordinate to det B, all other free coordinates zero, and dependent vector -adj(B) A_j. These d independent lattice vectors have entries <=r! R^r (for r=0 use ordinary coordinate vectors). Their parallelepiped bounds the full kernel lattice covolume above by (sqrt(k) k! R^k)^d. Combining gives the asserted conservative C(R).

Fourier tail: the continuous tent on the circle has derivative jumps 1,-2,1, so for m!=0 its Fourier coefficient has magnitude <=4/(2pi m)^2<=1/m² and coefficient zero has magnitude <=1. Its absolute Fourier series norm is <5. Thus
sum_{||m||_infty > S} |hat f(m)| <= 2k 5^(k-1)/S.
The characters averaged on H_R are 1 exactly for m in L_R and 0 otherwise; actual line averages are 1 exactly for m in L. If rank L_S=rank L_R with S>=R, the saturated lattices are equal, so all characters at ||m||<=S match between actual line and H_R. The difference of f integrals is at most this tail.

Take R_0=1 and recursively
R_{j+1}= max(R_j+1, ceil(4k 5^(k-1)/C(R_j))).
Among k successive intervals [R_j,R_{j+1}], j=0,...,k-1, at least one has stable rank, because rank L_R is nondecreasing and <=k-1. At this interval the Fourier tail is <=C(R_j)/2, so the physical open safe mass is >=C(R_j)/2 >= C(R_{k-1})/2. This is a completely explicit rational positive bound depending only on k and q, no velocity maximum, no ineffective limiting lattice argument. It handles k=1 too. It is enormous; the purpose is effectivity.

Also an algorithmic strict-existence certificate: the finite bank of all integer relations of supnorm <=R_k contains an interval with stable rank; test a bounded linear program on each possible integer b (|b_i|<=kR_j). If H_R is strictly feasible, the above tail certifies positive physical mass, whereas if no H_R point is feasible the physical line cannot be feasible. To test precisely H_R rather than the possibly disconnected raw annihilator of A, use an integer basis of L_R (compute Smith normal form), and enumerate the bounded RHS for that basis; the lower bound above used A only after choosing a known H_R component. The finite basis search is not a practical global verification of LRC14, but it reduces any fixed rational threshold question to finite checks of relation patterns; whether a candidate pattern can be realized by an integer velocity vector without a new short relation is a separate, finite linear-algebra feasibility test. No promotion from weak >= to strict > is made.

Archive bridges: short lattice witness versus scalar moment bank; Euler/Pascal boundary layers; physical lift seam versus averaged character. The core is to synchronize short relation span before truncating, not bound every frequency uniformly for an arbitrary unattested lattice.

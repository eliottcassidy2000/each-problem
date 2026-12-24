# Rank-one complex Gaussian covariance sampling costs quadratically many nodes

Source [S267 G4](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session267_gaussian_planar_20261111/gaussian/GAUSSIAN-NULL-PACKETS.md) proves lower bound m+1 nodes to reproduce the identity covariance on the whole bidegree (m,m) in two pairs. A different tensor flattening gives a quadratic bound, with a constructive upper bound of the same order. The theorem is independent of the archive NC2 assumption and does NOT concern a single special Keller tower.

Let J rank-one covariances C_i=a_i b_i^T, arbitrary complex vectors and complex weights, reproduce all scalar Wick moments at identity covariance on bihomogeneous degree (m,m). Divide moments by m!: the target tensor entries are
`T_(alpha,beta)=delta_(alpha,beta) alpha!/m!`,
with |alpha|=|beta|=m. A rank-one sample tensor is a_i^alpha b_i^beta.

**Balanced flattening.** For a+b=m, split alpha=mu+nu, beta=lambda+kappa with |mu|=|kappa|=a, |lambda|=|nu|=b. Make rows (mu,lambda) and columns (kappa,nu). The target entries are T_(mu+nu,lambda+kappa). On the uniform complex unit sphere u in C²,
```
E[u^alpha conjugate(u)^beta] = delta_(alpha,beta) alpha!/(m+1)!.
```
Proof: independent uniform coordinate phases kill unequal exponents; |u_1|² is uniform on [0,1], and its beta integral gives k!(m-k)!/(m+1)!. Equivalently obtain this sphere law by normalizing two independent circular Gaussians. Therefore the flattened T is (m+1) times the Gram matrix of functions u^mu conjugate(u)^lambda (column index corresponds to the conjugate function). These functions are linearly independent on the sphere: a linear combination is a real-homogeneous polynomial of total degree m and vanishes on all nonzero vectors by positive radial scaling if it vanishes on the sphere. The change of variables from real/imaginary coordinates to u and conjugate(u) is invertible over C, so distinct monomials are independent. Gram matrix is positive definite.

Each rank-one sample still flattens to a rank-one outer product, regardless of whether b_i is conjugate(a_i). Hence
```
J >= (a+1)(b+1).
```
Taking a=floor(m/2), b=ceil(m/2) gives J>=floor((m+2)^2/4). Even arbitrary signed/complex cubature cannot evade this. For n complex pairs the identical sphere argument multiplies the Gram by binom(m+n−1,n−1) and gives
`J >= binom(a+n−1,n−1) binom(b+n−1,n−1)`.
Uniform projective rank is polynomial degree 2n−2 in m for fixed n.

**Constructive upper bound in two pairs.** Take m+1 equally spaced relative phases, and a Gaussian quadrature on uniform radial coordinate t=|u1|² in [0,1] with L=ceil((m+1)/2) nodes, exact for degree <=m. To see existence of this positive quadrature, take L roots of the degree-L orthogonal polynomial for uniform measure and integrate its Lagrange polynomials as weights. Orthogonality plus polynomial division gives degree2L−1 exactness; integrating squares of Lagrange polynomials shows weights positive. Roots are simple inside (0,1) by the standard sign-change argument for orthogonal polynomials. At each (t,theta) take u=(sqrt(t)e^(i theta),sqrt(1−t)), covariance u conjugate(u)^T, and multiply the product weight by m+1. Phase average kills every nonzero exponent difference in [-m,m]; radial rule integrates t^k(1−t)^(m−k) exactly. Thus J <= (m+1)ceil((m+1)/2). This weights the Wick functionals, not a single physical Gaussian with covariance I. For m=1,2,3,4, lower/upper are 2/2,4/6,6/8,9/15 (upper m1=(2)(1)=2). The minimal exact node count lies between these bounds; no assertion of attaining the lower generally.

The new obstruction is in the entire polynomial bidegree space, not the special thin span {f^m,z_i f^m}. It neither refutes nor proves finite Gaussian null packets for planar-origin reductions. It sharpens the archive's linear-rank requirement to quadratic growth using mixed conjugate slots.

Cross-links: S261 triangular Hankel rank versus support certificates, S257 named matching Gram mode, S262 parity-compressed cover profile (which reduces dimensions only under true source restrictions). Unlike an ordinary single split between holomorphic and antiholomorphic coordinates, the balanced flattening keeps both on each shore. This is a genuine arithmetic tensor geometry rank obstruction, not a claim of Jacobian inversion.

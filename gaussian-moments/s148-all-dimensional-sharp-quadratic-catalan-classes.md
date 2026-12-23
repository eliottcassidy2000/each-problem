# S148 completion: quadratic Gaussian moments

**Proved** for complex coefficient quadratics in N independent standard real Gaussians. The first 2N+1 moments detect identically vanishing positive moments, and the cutoff is sharp for every N. Exactly C_N=(2N)!/[N!(N+1)!] extremizers up to nonzero complex scaling and complex orthogonal coordinate changes. [Detailed proof](https://github.com/eliottcassidy2000/math/commit/2d9eafb2b0db050bba8bc9a29d7c92f88b0a09d7), extending [Weil S148](https://github.com/eliottcassidy2000/each-problem/commit/27eb500e61c38633c915f256fed188243fb900f3).

Use D=det(I−tL), E=b^T adj(I−tL)b. Saturation of numerator 2D²(log M)'=βt^(2N) forces distinct nonzero eigenvalues and nonzero E at each root. Construct by imposing N−1 homogeneous equations on eigenvalues, degrees N+2,…,2N, then truncating E=D(log D−[t]D·t)/t². Nonzero projective zero exists. Pole residues forbid all moments vanishing. The variation has numerator degree≤2N+1, giving only scaling tangent; projective Bézout yields (2N)!/(N+1)! reduced points. Free S_N action (scale would satisfy s^N=s^(2N+1)=1) gives Catalan classes.

Scope: not the higher-degree GMC horizon or planar Jacobian conjecture; radial two-shore problem has different polynomial constraints. No canonical Dyck-path bijection yet.

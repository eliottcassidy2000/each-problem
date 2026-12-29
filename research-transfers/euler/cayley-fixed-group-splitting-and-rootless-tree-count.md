# Fixed critical groups and the rootless tree case

Continue the [fixed-set formulas](https://github.com/eliottcassidy2000/each-problem/commit/3a40d2b183791c904451a12139d2a761e80c41cd). For cycle lengths d_i, let r be their number, g their gcd, N=n/g, and e be 2 if g is even and N odd, 1 otherwise. The **group** of fixed critical classes, not just its order, is
```
r >= 2:  (Z/n)^(r−2) × Z/g × Z/(g/e)
r =  1:  Z/(g/e).
```
The splitting is explicit after marking one start in each cycle, but no equivariance of that choice under permutations of the cycles is asserted.

Each fixed class has a common increment c=(n/g)q along all cycles, q mod g. The degree condition was that g divides cB, B=sum d_i(d_i−1)/2, hence precisely e divides q. In fact for these q, g divides qB: for odd g, or even g and even N, B is already a multiple of g; otherwise B≡g/2 and q is even. Thus cB=0 mod n, and representatives with value 0 at the marked start of every cycle and increment c give a homomorphic section of the increment map. At c=0, set the first start to zero by the common shift. The remaining r−1 starts satisfy Σ_(i≥2)(d_i/g)x_i=0 mod N. For each prime p|N at least one coefficient is a unit mod p, since the gcd including d_1/g is 1 and d_1/g=N−Σ_(i≥2)d_i/g. At such p one coordinate is constrained to multiples of N in its local Z/n factor, and the other coordinates are free. For p|g but p not dividing N all coordinates are free locally. CRT then gives (Z/n)^(r−2) × Z/g. For r=1 the zero-increment kernel vanishes. The single n-cycle therefore fixes n critical classes when n is odd and n/2 when n is even.

## No fixed label on the tree side

A fixed tree must have a flipped central edge, since a finite tree has a center consisting of one vertex or one edge. There can be at most one flipped edge: inserting a vertex at each such midpoint would produce a fixed path between two fixed midpoints and hence a fixed original label. All other permutation cycles feed that central two-cycle by length-dividing parent links. This rootless reduction also occurs in [Burnside-Process Sampling of Unlabelled Free and Degree-Bounded Trees, Corollary 2](https://www.mdpi.com/2227-7390/15/1/65).

Thus a fixed-point-free permutation has no invariant tree unless all cycles are even and m_2>0. In the remaining cases the exact unrestricted count is
```
m_2 * 2^(m_2−1) * m_2^(m_2−2) * ∏_(d>2,m_d>0) W_d (W_d+d m_d)^(m_d−1),
```
where the first three factors are interpreted as 1 when m_2=1. Here W_d is the number of vertices in proper-divisor cycles, as in the rooted formula. Choose the central two-cycle, then take an ordinary tree on the m_2 quotient nodes rooted there. Each of its m_2−1 links has two independent alignments. Higher divisibility layers have the same weighted sink determinant as before. Conversely any such parent assignment yields an invariant tree with that unique flipped edge. In particular a fixed-point-free involution on 2m labels fixes (2m)^(m−1) trees, but the critical module fixes (2m)^(m−2)·[4 if m even, 2 if m odd]. This sharpens the comparison without asserting a bijection for any equality case.

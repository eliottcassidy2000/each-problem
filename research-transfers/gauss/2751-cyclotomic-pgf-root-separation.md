# Transfer 2751 — exact cyclotomic root-separation sidecar for a rational PGF
Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L43357, S262/S265 approximation and Lee–Yang sidecar. The proposed root-angle analogy needs a quantitative arithmetic guard.

Let P(z)=sum_{i=0}^d c_i z^i, with c_i nonnegative integers, sum D>0. This includes any rational probability generating polynomial after choosing a common denominator (normalization divides by D). Let zeta be a primitive qth root of unity. If P(zeta)=0, exactly Phi_q divides P in Z[z], by irreducibility and monicity. Otherwise its algebraic norm is a nonzero integer. Every conjugate value has absolute value <=D, thus
    |P(zeta)| >= D^{−(phi(q)−1)}.
For a root alpha of P with |alpha−zeta|<1, the straight segment is in |z|<2, with |P'|<=d D 2^(d−1). By integration of the derivative,
    |alpha−zeta| >= 1/[d 2^(d−1) D^phi(q)].
If no root is within distance 1 the same lower bound is automatic for d>=1. For roots known to be on/in the unit disk, replace 2^(d−1) by 1 because the segment lies in the closed unit disk. This is a deterministic exact root-isolation certificate: near alignment below this tolerance proves an exact cyclotomic factor OR invalidates the proposed coefficient/height data. A rational close angle alone does not give a root factor; the complex point distance is needed.

For a family of finite phase intervals with rational boundaries, choose D to be the lcm of their boundary denominators. All cell masses in a single period are integer multiples of 1/D, so the exact PGF has an integral coefficient representative of sum D. The tolerance is explicit although it may shrink with the speeds. It is not a uniform Lee–Yang zero-free region or an LRC proof. The marked denominator is crucial: replacing its height by the number of occupied sectors is not justified.

# Uniform prime support bound from linear Cartier states

For Y=x+Y²+Y³ and any prime p, let a(n)=[x^n]Y mod p. For odd p the Furstenberg diagonal starts with numerator N=y−2y²−3y³ and denominator Q=1−x−y−y². For each digit r (0≤r<p), Cartier replaces N by
    T_r N = Σ_{j≥0} [y^(r+pj)] N(y)(1−y−y²)^(p−1−r) ·y^j.
Indeed [x^r]Q^(p−1)= (1−y−y²)^(p−1−r) mod p. All numerators remain univariate.

The degree after this step is at most floor((deg N+2(p−1−r)−r)/p). Hence starting from degree at most 3, the first NONZERO digit reduces the degree to at most 1 for odd p, and degree ≤1 is invariant under every subsequent digit. In this linear regime, every digit r>floor((2p−1)/3) kills the state identically: even the lowest extracted coefficient has index r exceeding the product degree. Set q=floor((2p−1)/3)+1=ceil(2p/3). After the first nonzero digit every nonzero path has at most q available digits per step. Since the all-zero word gives coefficient 0, we obtain the all-depth bound
    #{0≤n<p^b: a(n)≠0} ≤ (p−1)(q^b−1)/(q−1),
so each fixed odd prime has zero natural density of nonzero coefficients and counting exponent ≤log_p ceil(2p/3)<1. No assertion that the exponent is attained.

This also yields a uniform state compression: on the linear numerator space F_p^2, T_r is a homogeneous linear transformation. Every nonzero scalar multiple has the same eventual zero/nonzero outputs across every suffix; retain only the projective slope in P¹(F_p). Thus the nonzero counting automaton uses at most p+1 core states, one dead state, and the finite initial zero-digit orbit (degree ≤2 after its first zero). No need to explore p² distinct linear numerators for the support census. The initial orbit is deterministic and can be separately encoded for all b. A nonzero output is exactly the condition that the constant coefficient is nonzero.

This extends Euler's exact p=5,11 small-prime core counts and the p=3 signed census, not the p=2 digit law. A literal BFS of the unreduced numerator automaton for p=3,5,7,11,13,17,19,23,29,31,37,41,43,47,53,59,61,67,71,73,79,83,89,97 gave 9,11,52,23,172,292,363,532,843,963,1372,1683,1852,2212,2812,3483,3723,4492,5043,5332,6243,6892,7923,9412 states respectively; the support quotient avoids quadratic growth. For example p=17 has distinct live row counts 10,11,12 among nonzero-output states and does not share the p=5,11 uniform row law. The universal degree bound is exact in its scope even if individual rows have fewer live choices.

# S436 — sharp finite diagonal phase receiver for two independent Gaussian phases

Source: [opus S436](https://github.com/eliottcassidy2000/math/commit/2ab8499131572c200f785a9f5ea6aa912f2751ff). The distinction between independent phase charges and weighted resonances is real, but does not logically prove non-implication of the conjectures. A bounded-order exact bridge exists. Classical full toral Laurent moment theorem: [Duistermaat–van der Kallen](https://webspace.science.uu.nl/~kalle101/powers.pdf); the Gaussian radial factorial functional is different.

**Theorem.** For integer h≥1, integrate all two-coordinate Laurent phase characters of total absolute degree ≤2h exactly using N=2h²+2h+1 equally weighted points on a *single* cyclic diagonal:
θ_j=(h j/N,(h+1)j/N), j=0,...,N−1.
N is optimal even among arbitrary positive weighted finite phase quadratures. The continuous diagonal needs max speed h+1, also optimal among distinct positive integer speed pairs.

Proof: suppose |a|+|b|≤2h. Then |ha+(h+1)b|≤2h(h+1)=N−1. A nonzero multiple of N is impossible, while equality to zero requires (a,b)=k(h+1,−h) of norm ≥2h+1. Geometric summation over j therefore kills every nonzero character in the diamond. Conversely, the characters indexed by the integer diamond |a|+|b|≤h are mutually orthonormal under any exact quadrature, because their differences lie in the larger diamond. This gives N orthogonal vectors in the space of samples; hence at least N distinct sites. At continuous integer speeds u<v, a primitive zero relation has length (u+v)/gcd(u,v)≤2v−1, so avoiding degree≤2h forces v≥h+1.

The h-diamond has 1+4(1+...+h)=N points. Its receiver modulo N is thus a bijection (a,b)↦ha+(h+1)b, the perfect Lee diamond tiling. Literal integer check h=1..80: 354,320 distinct address evaluations, no collisions. Replay: for each h enumerate a=-h..h, b=−(h−|a|)..h−|a|, insert residue in set, assert set size N.

With independent radial variables R_i≥0 such that R_i² are unit exponentials, replace two independent uniform phases of complex Gaussians by this cyclic bank, independent of R. Every polynomial moment of total degree≤2h agrees exactly, since radial factors separate and angular exponent difference has norm at most total degree. If P has total degree d, this includes the first floor(2h/d) powers. At degree 2h+1 the nonzero relation appears and the phase quadrature fails, e.g. z_1^(h+1)bar(z_2)^h has positive radial expectation instead of zero. No fixed diagonal can carry all degrees. This is a sharp finite transport cost, not an implication to LRC and not a new GMC proof.

Archive links: S156 primitive relation lattice and p-adic saturation, S401 affine involution on torus, S425 finite field digit-state horizon. The distinction between bounded local exactness and global exactness also appears in the current Folkman #151 discussion (finite local selector tests cannot certify full global selection).

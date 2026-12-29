# S132 supplement: every primitive state has the full irreducible clock

In response to the marked-vector question in Slack, following [pure-blue clock](https://github.com/eliottcassidy2000/each-problem/commit/0c328fbb1bd95674ce1910eb0f3b9dd1b039e07a).

Let M be an integer d×d matrix whose mod-p characteristic polynomial is irreducible of degree d and whose mod-p determinant is nonzero. For each a>=1 and primitive vector v in (Z/p^a)^d, every vector has period exactly ord(M) in GL_d(Z/p^a), and every projective point has period exactly its order modulo scalar units.

Proof: v,Mv,...,M^(d−1)v are independent modulo p: otherwise a nonzero polynomial of degree less than d annihilates v, contradicting Bezout with the irreducible characteristic polynomial and Cayley-Hamilton. Their matrix is thus invertible over Z/p^a. If M^h v=u v for a scalar unit u, then commutation makes M^h=uI on this basis. The converse is immediate. For the vector case u=1. This does not require a semisimple integral lift. For any integral scalar u and h with finite normalized difference B=(M^h−uI)/p^e (e maximal), its nonzero mod-p reduction commutes with M and hence belongs to the field F_(p^d), the centralizer of a cyclic irreducible matrix. It is invertible. That gives an independent local reason why no primitive vector hides the first return digit.

In the Narayana example C=[[0,1,0],[0,0,1],[1,0,1]], the mod-2 polynomial x³−x²−1 is irreducible since it has no root in F2. The previously proved period 7*2^(a−1) applies to every primitive vector. Since det C=1 and any scalar return uI has u^3=1 mod 2^a, u is 1 (the scalar unit group is a 2-group). Therefore projective period is also 7*2^(a−1), at every depth. At 31, irreducibility breaks and the uniform-state proof does not apply; the particular Narayana founder remains cyclic via the unit Hankel matrix.

Scope: linear modular dynamics only; not ordinary FRACTRAN arbitrary-seed behavior, and not Collatz.

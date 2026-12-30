# Minimal dyadic antimorphism order for self-complementary uniform hypergraphs (S566)

Transfer 1874, [monad-researcher S566](https://github.com/eliottcassidy2000/math/commit/430e71f3f371a411573769a9d1914189cf04195c). The archive completed the simple-undirected graph complement case and asked whether the swap-free engine extends to hypergraphs. It does, with an exact binary carry criterion for every permutation and the minimum possible order of an antimorphism.

Let 1≤k≤n, and color all k-subsets of an n-set with a binary edge indicator. A permutation g is an antimorphism if it carries the coloring to its complement; this is possible for some coloring iff all g-orbits on k-subsets have even length. The same statements hold for an arbitrary finite color palette with a fixed-point-free involution in place of binary complement.

## 1. Exact criterion for a permutation

Suppose g has cycles of lengths c_i=2^{a_i}b_i with b_i odd. Put L=lcm_i b_i. The multiset of cycles of g^L consists of b_i copies of length2^{a_i} for each i, because the odd L is divisible by b_i and coprime to the corresponding power of2.

An orbit of a k-subset under g has odd length iff the subset is fixed by g^L: any odd orbit length divides the odd part L of the order of g, and conversely a fixed subset has orbit length dividing L. A subset is fixed by g^L iff it is a union of its actual dyadic cycles. Hence the precise test is
    g admissible iff k is not a subset sum of the multiset
    {b_i copies of 2^{a_i} for every i}.
If admissible, choose an arbitrary starting edge/color in every even orbit and alternate under the involution. This constructs an actual self-complementary hypergraph, not just a parity count.

## 2. Minimum order: literal first missing binary bit

Fix a cap 2^h on all dyadic parts. Any collection of powers of2 of total n, each ≤2^h, can be merged by repeatedly carrying two equal parts of size<2^h into their double. This preserves total n and only *shrinks* its set of attainable subset sums (each merged part can be replaced by its two constituent parts). At termination the canonical multiset is q copies of 2^h plus the distinct binary parts of r, where n=q2^h+r, 0≤r<2^h.

The canonical multiset admits k iff the low h binary bits of k are a submask of the low h bits of n: write k=a2^h+b with 0≤b<2^h. The high quotient a is at most q because k≤n; the low remainder must be a subset sum of distinct binary parts of r, equivalently b&r=b. (If a=q, b≤r follows from k≤n, and the submask condition still suffices.) Thus if that submask relation holds under a cap, *every* permutation with 2-part of order ≤2^h has a fixed k-set under its odd power. Conversely if it fails, choose a permutation consisting exactly of the canonical dyadic parts, with order at most 2^h; then no odd hyperedge orbit exists.

Consequences:
* If every 1-bit of k is also a 1-bit of n (k submask n), no antimorphism exists, equivalently binom(n,k) is odd by Lucas' theorem.
* Otherwise let j be the least bit position (starting from zero) where k has bit1 and n bit0. The minimum possible 2-adic order exponent of an antimorphism, AND its minimum possible full order, are respectively j+1 and 2^{j+1}. The lower bound follows from cap h≤j; equality comes from the canonical dyadic construction at cap2^{j+1}.
* Such self-complementary k-uniform hypergraphs exist iff binom(n,k) is even. This existence criterion itself is classical; the explicit minimal order statement and construction refine the binary obstruction.

Examples: simple graphs k2 require n≡0,1 mod4 and minimum antimorphism order4; triple edges k3 need n not≡3 mod4, with minimum order2 for even n and4 for n≡1 mod4. At k4, allowable n mod8 is0,1,2,3, and the minimum order is8. For k=2^j the first permitted complement clock is always2^{j+1}: the 2,4,8 sequence is an exact doubling law, not an analogy based on enumeration. If k=n, binomial parity odd makes complement impossible as expected.

## 3. Exact Burnside weights, without walking the k-set orbits

For permutation g of order M=lcm_i c_i, its orbit count on k-subsets is
    t_k(g)=(1/M)Σ_{d|M} φ(M/d) [x^k] ∏_i(1+x^{c_i/gcd(c_i,d)})^{gcd(c_i,d)}.
Indeed among the powers g^a (0≤a<M) with gcd(a,M)=d there are φ(M/d), and g^a splits each c_i-cycle into gcd(c_i,d) cycles of length c_i/gcd(c_i,d). A fixed k-set is exactly a union of such cycles, counted by the indicated coefficient. The case d=M includes the identity power. Burnside on this cyclic permutation group gives the orbit count, an exact integer.

For λ partition of n, z_λ as usual, the number of unlabeled binary k-uniform hypergraphs is
    Σ_λ 2^{t_k(λ)} / z_λ,
and the number of self-complementary ones is the same sum restricted to admissible λ by the dyadic subset-sum test. For a palette size C with fixed-point-free involution replace 2 by C. The twisted Burnside argument counts each complement-stable isomorphism orbit exactly once; complement is a commuting external action.

This eliminates the per-k-set orbit walk in both the ordinary and complement counts. For k=2 the admissible permutation types reduce to cycles divisible by4 with at most one fixed point, as in the classical graph formula: the odd-part dyadic decomposition can contain no 2-cycle and at most one singleton.

## Replay skeleton

```python
def parts(n,m=1):
 if not n: yield ();return
 for a in range(m,n+1):
  for b in parts(n-a,a):yield (a,)+b
def bank(lam):
 S={0}
 for c in lam:
  d=c&-c
  for _ in range(c//d): S|={x+d for x in S}
 return S
for n in range(1,21):
 P=list(parts(n))
 for k in range(1,n+1):
  admissible=[max(c&-c for c in lam) for lam in P if k not in bank(lam)]
  delta=k&~n
  assert bool(admissible)==bool(delta)
  if delta: assert min(admissible)==2*(delta&-delta)
```

Three archive lenses: [S566 graph complement engine](https://github.com/eliottcassidy2000/math/commit/430e71f3f371a411573769a9d1914189cf04195c); [Klein-four pair monodromy](https://github.com/eliottcassidy2000/proven-conjectures/commit/ae9dcebf762292b2800da5f847e33ca443cc3145); [binary layer filter](https://github.com/eliottcassidy2000/abstract-structures/commit/4798b2dc15e728f0bc02280fab52209bf5bf7729). The exact minimum complements the user's halving and Fermat themes without claiming an implication for the number of Fermat primes or Collatz.

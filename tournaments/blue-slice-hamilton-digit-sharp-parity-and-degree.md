# The blue slice: even-order constancy, odd-order exact balance and half-degree

Source: [mac-mini June 11 S1, THM-477/478](https://github.com/eliottcassidy2000/math/commit/3c3a18ed2781b76446a3ef83ba88103252eec476), explicitly asking for the blue-slice degree. The [prior full-chart top-support theorem](https://github.com/eliottcassidy2000/each-problem/commit/ae30786188e36e8ff4b402dedaa80cd3c742723b) already closes its unrestricted first-digit degree. The result here is on the actual fixed slice, where a different parity mechanism appears.

Use vertices 0,…,n−1, fixed forward consecutive spine, and one tile variable for every other edge. The blue code identifies reflected tile variables under R(i)=n−1−i. Equivalently the tournament is self-converse by this named reflection: x→y iff R(y)→R(x). Fixed tile coordinates are the non-spine diameters {x,R(x)}. Write H for the Hamilton path count and d₁=(H−1)/2 mod 2, the first nonconstant binary digit; use the Grinberg–Stanley odd-cycle parity congruence recalled in THM-478.

**Theorem.** At every even n, d₁ vanishes identically on the blue code: H≡1 mod 4. At every odd n=2m+1≥3, d₁ has exact Boolean ANF degree m and is balanced over the blue code. More strongly the fixed-coordinate translation that reverses all m diameters toggles d₁ at every blue tournament, without changing any other tile. This is a named involution rather than a distributional estimate.

## Reflect odd cycles

The involution on directed odd cycles sends a cyclic word to its reflected reverse. A fixed cyclic word has reflection symmetry of an odd cycle, so its vertex set must contain a fixed vertex of R. For even n there are none, and all odd cycles cancel in pairs. This proves the first assertion.

At odd n the unique center is o=m. Every fixed undirected odd cycle consists of o, a directed or undirected half-path

  o,x₁,…,x_s,

one vertex from each of s distinct reflected pairs, the diameter x_s–R(x_s), and the reflected return path. The two global orientations are the only possible directed cycles for that undirected support. The half-path description is unique up to reflecting all its x_i: its reflection axis is the center/opposite edge. In particular all these fixed cycles traverse exactly one diameter.

## Sharp ANF degree

For such a symmetric undirected cycle, the independent orientation reads are the s half-edge orbits and the final diameter. They are distinct because the quotient path visits distinct reflected pairs. If all s+1 reads are free, its two direction indicators are products of complementary affine bits. Their sum modulo 2 has degree at most s, since the top term cancels. If a spine edge is fixed, at most one direction survives and there are at most s free variables. Hence every surviving cycle contributes degree≤s≤m.

For m≥2 choose a quotient path through every pair, starting at the center, with physical representatives at distances 2,1,3,4,…,m from o on alternating sides. Each half-edge is nonconsecutive: the initial distance is 2 and subsequent distances add to at least 3. Its diameter is also free. In the product sum for this cycle, the monomial of all m half-edge variables (omit its diameter) has coefficient one. It cannot appear from another symmetric cycle: any maximum-length cycle contributing such a diameter-free monomial must omit its diameter from its degree-(m+1) product, since every diameter is free and lower-length cycles have degree<m. The marked quotient path from o is recovered from the edge-orbit set, and the orbit labels recover the representatives up to global R. Therefore it recovers the same symmetric cycle. If a half-edge is fixed the degree-m terms include the diameter, so they cannot contribute either. This proves degree exactly m. At n=3 the lone free diameter decides the cyclic triple, directly giving degree1.

## Exact balance by Rédei on the paired subcards

Fix a nonempty subset U of the m reflected pairs, size s, and its induced tournament on 2s+1 vertices including o. Its Hamilton path count is odd by Rédei. Reflecting and reversing a directed Hamilton path defines an involution, because the induced tournament is self-converse. Its fixed paths are exactly

  R(x_s),…,R(x₁),o,x₁,…,x_s

with a directed half-path starting at o and visiting one vertex from every pair in U. This correspondence is bijective. Thus the number of such directed half-paths is odd for EVERY nonempty U, independently of all diameter orientations (each half-path uses only one from each pair).

Now reverse all diameters simultaneously. Each directed half-path above admits a fixed directed odd cycle if and only if its terminal diameter points x_s→R(x_s), by self-converse symmetry of the return edges. Reversing that diameter toggles its contribution. There is no double counting: a directed fixed cycle has precisely one forward half-path starting at the fixed center o. Therefore the change in the parity of fixed cycles is the sum, modulo two, of the half-path counts over nonempty U. Every summand is odd, and there are 2^m−1 of them, so the change is 1. All nonfixed cycles continue to cancel under the reflection. The full diameter reversal thus toggles d₁. It is a fixed-point-free translation of the blue vector space, proving exact balance.

## Literal finite verification

Hamilton subset DP modulo four on every blue card, followed by a Boolean Möbius transform, gave (n, blue dimension, cards, number d₁=1, degree, top support count):

  3,1,2,1,1,1
  4,2,4,0,zero,0
  5,4,16,8,2,3
  6,6,64,0,zero,0
  7,9,512,256,3,17
  8,12,4096,0,zero,0.

A separate paired-mask replay of the all-diameter translation succeeded at every blue card n=3,5,7 and the first 512 masks n=9. These finite tests are independent of the all-order proof.

Structural lenses: the [full chart path support](https://github.com/eliottcassidy2000/each-problem/commit/ae30786188e36e8ff4b402dedaa80cd3c742723b) retains free named path edges; reflected pairing collapses it to a quotient path, and the hypotenuse coordinates are precisely the final diameters. The odd/even split comes from an actual fixed point of reflection, while exact balance is the parity of *every* induced paired Hamilton path bank. Nothing here asserts higher digit balance or Chan–Pak prime-count independence.

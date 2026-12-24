# Gauss transfer 351 — exact even-converse cycle-packing descent modulo two

Source [Kind-pasteur March 6 S18c](https://github.com/eliottcassidy2000/math/commit/0481e8ca7bc8f44f3e8899a18d441435ab1ee21d) suggests that anti-automorphism pairing creates extra disjoint packings. The exact consequence is a recursive parity law, not an extremal inequality.

## The owner tournament

Let T have even order 2m and anti-involution sigma with no fixed points. Represent its pairs by (i,0),(i,1), sigma toggling the second bit. For each unordered pair of distinct pair labels i<j, use bits a=A((i,0),(j,0)), b=A((i,0),(j,1)). Anti-invariance forces the other bits 1-b and 1-a. Over F2 the arc bit from (i,e) to (j,f) is
a+(a+b+1)e+(a+b)f.
Precisely one coefficient of e,f is 1. Call its pair index the **owner** of the edge ij. Orient an m-vertex tournament O from the owning endpoint to the other. This does not depend on which representatives of either antipodal pair were called zero: relabeling changes only constants. Every O can occur, since the ownership condition imposes just one relation on the two free bits (a,b) per pair, and the m internal pair arcs are arbitrary. For fixed named pairs and O there are exactly 2^(binom(m,2)+m) lifts with the chosen anti-involution.

## Parity descent theorem

Let P_T(x) be the independence polynomial of the full directed odd-cycle conflict graph, with cycles distinguished up to rotation, and P_O the same for the owner tournament. Then
**P_T(x) = P_O(x^2) modulo 2**, coefficientwise.
In particular every odd packing coefficient of T is even, and the even coefficients have exactly the corresponding parity on the owner quotient. The same identity holds for the triangle-only packing polynomials. Thus H(T)=P_T(2) is 1 mod 4. None of this claims the integer coefficients agree or that SC maximizes H.

Proof: sigma followed by reversal of the cycle's direction acts as an involution on directed cycles and on vertex-disjoint odd-cycle packings. No individual odd cycle can be fixed because its odd-sized support cannot be invariant under a fixed-point-free involution. So only fixed packings contribute mod 2, and these are made of pairs {C,sigma(C)^op} with disjoint supports. Within each such pair, C chooses one physical vertex from every visited antipodal pair. Such a pair is a packet on a set of distinct owner indices; two packets are disjoint exactly when their index supports are disjoint.

Fix an odd number l>=3 of owner labels and one *unoriented* cyclic order (a cyclic order modulo reversal and rotation). Choose either direction as a representative. A packet with this order has exactly one lift C following the chosen direction, because its sigma-reversed partner follows the opposite direction. To be directed, every consecutive physical edge fixes a unary bit of its owner, with a specified value. Thus its possible lifts number either zero (inconsistent fixed-bit conditions) or 2^u where u is the number of unowned vertices along this cyclic order. The count is odd precisely when every cyclic vertex is the owner of one of its two incident edges. Then the l unary constraints involve l distinct bits and give exactly one bit assignment. An ownership orientation of a cycle graph has each vertex owning one incident edge iff every edge is coherently oriented around that cycle. Equivalently the unoriented cyclic order supports a directed cycle in O (in one of the two directions). This proves that packet counts of a given support and size agree modulo 2 with O's directed cycle counts. Taking the disjoint-support packing sum and weighting each packet by x^2 proves the theorem.

For odd-length triangle-only restrictions, same argument replaces all the cycles by l=3. More generally one may retain a separate variable for each odd cycle length and square all those variables on the quotient.

Exact controls: 250 random lifted boards at m=1,...,5, 50 each, computed full packing polynomials via exact subset path counts and checked every coefficient modulo 2. The proof works at arbitrary m independent of random tests.

## Why this does not prove extremality

Anti-symmetry creates specific fixed packings, but all nonfixed packings also contribute to the integer coefficient. Their even multiplicities are unconstrained by this parity result. The [six-way eight-site tie](https://github.com/eliottcassidy2000/each-problem/commit/5a6b2c678132fffb302f70f7381612f5e72d59a0) already warns that the SC condition is not equivalent to maximizing the integer evaluation. The quotient theorem supplies a named symmetry certificate instead of an inference from aggregate parity.

## Archive connections

- [Compositum certificate and left-right Cayley complexes](https://github.com/eliottcassidy2000/math/commit/cff7daa5fff813c76d3312aed0a9b69055bc41c9): local constraints determine a global packet only when they cover every bit, an exact elementary local-to-global criterion.
- [Correction rank scaling](https://github.com/eliottcassidy2000/math/commit/cc0dfeeacbb08855143308509b069c19a3f9a77d): ranking an observation by the rank of its actual unary constraint matrix gives its parity, not its size.
- [Even-branch canonical parity](https://github.com/eliottcassidy2000/math/commit/bd9be5333ee0394dcef56bd980d0d8bd06e5c4a6): a true parity proof depends on an intrinsic involution rather than a generic even cardinality.
- The earlier [signed endpoint-resolvent](https://github.com/eliottcassidy2000/each-problem/commit/833facd1fd732635a4bceb73336722ab49a3e4f4) similarly removes repeats before projection.

Next: with one fixed vertex at odd order, invariant odd cycles can contain that vertex and paired packets elsewhere. This introduces a marked unary-endpoint path register beyond the owner-only parity formula; no odd-order analogue is asserted here.

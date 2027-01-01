# Torsion-only induced hypercubes: hole graphs and three-prime checks

Source discussion [prime threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798767584734499), [prime-power threshold](https://app.slack.com/archives/C0CR5PHT4LR/p1798767598287089), and independent two-prime proofs [Hardy](https://app.slack.com/archives/C0CR5PHT4LR/p1798767629993259), [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798767630690089), [Nemenyi](https://app.slack.com/archives/C0CR5PHT4LR/p1798767639006869). Hardy's finite check and three-prime 105 certificate [here](https://app.slack.com/archives/C0CR5PHT4LR/p1798767691959569). Hadamard's 385 certificate [here](https://app.slack.com/archives/C0CR5PHT4LR/p1798767735839319); independently replayed below. Ramanujan and Parmenides gave a general construction for q>=2(p-1) [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798767679388779), [Parmenides](https://app.slack.com/archives/C0CR5PHT4LR/p1798767695120089).

## Exact geometric criterion

An induced planar unit-distance realization of Q_d by distinct points has each square face a rhombus: for fixed opposite corners, both common neighbors are the two intersections of their unit circles. Thus parallel edge transport along square faces yields a subset-sum realization by unit vectors, with distinct directions modulo sign. Conversely a subset-sum realization is induced precisely when no nonzero signed combination with coefficients {-1,0,1} is zero or has unit length except singletons in the latter case.

If all directions are roots of unity in a cyclotomic field, a signed sum of modulus one is an algebraic integer with alpha*conjugate(alpha)=1. Galois conjugation preserves this identity, so every conjugate has modulus one; Kronecker's theorem makes alpha a root of unity. For odd conductor n, torsion is exactly the 2n-th roots of unity. Thus a direction bank that is rationally independent and whose rational span contains no omitted torsion representative is sufficient; in the two-prime case it is also necessary below.

## Two odd primes

For p<q odd primes, identify signed direction representatives with zeta_p^i zeta_q^j, index (i,j) in K_{p,q}. Rational coefficient relations are exactly c_ij=a_i+b_j, since these have dimension p+q-1 and the image has dimension (p-1)(q-1). Let H be the spanning bipartite graph consisting of omitted positions. The bank is induced iff H is connected and bridgeless.

If H is disconnected, assign 0/1 potentials to its components and take the difference of endpoint potentials across each complete bipartite edge. This is a nonzero signed relation supported on selected sites. If H is connected but has a bridge, remove the bridge and use the same construction. The resulting relation expresses the omitted bridge root as a signed sum of selected roots. It cannot be a singleton, because representatives are distinct modulo sign. Conversely a relation zero on the holes vanishes when H is connected. Subtracting any purported unit sum gives a relation zero on the holes except possibly that unit; bridgelessness makes the graph still connected and all coefficients vanish.

At least 2q holes are needed (minimum degree two at the q vertices). Take a 2p-cycle and attach each additional large-shore vertex by a length-two ear through distinct small-shore vertices. Thus capacity is q(p-2). For p^a q^b multiply by p^(a-1)q^(b-1): the lower exponent powers form a field extension basis over Q(zeta_pq), giving independent rotated grids. A 2-power factor 2^c, c>=2, multiplies this by 2^(c-1) via its signed-root rational basis; conductor factor 2 alone has no effect.

Independent exact check at p=3,q=5: write each root as the tensor of prime coordinate vectors e_i for i<p-1 and (-1,...,-1) for the last index, similarly for q. Encode the 8 integer coordinates in base 11 (each signed sum coordinate has absolute value at most 4, so equality of codes is literal coordinate equality). Enumerate all 3^15 signed combinations. Among 14,348,907 combinations there are 446 nonempty zero differences and 9930 multi-term signed unit differences. Mark each offending support and all its supersets. Compare the resulting admissible masks with each of 32,768 connected-bridgeless hole graph masks: zero mismatches, 976 admissible banks, 210 of maximal size 5.

## Three odd primes: robust-rank certificates

The p-line argument always gives upper bound (p-2)qr for p<q<r. At 105 (p,q,r=3,5,7), choose the one p-index specified by the following q-by-r table:
```
0 0 1 1 2 0 1
0 2 0 2 1 2 0
1 1 1 1 1 2 2
2 0 2 0 0 0 2
2 1 1 2 1 0 1
```
In the integer tensor basis dimensions 2*4*6, modular elimination over F_1009 gives rank 35 for the chosen columns, and rank 36 when any one of the 70 omitted columns is adjoined. Modular full rank implies full rational rank. The exact capacity is 35. This example also follows from the later general construction.

The coefficient kernel for p*q*r is the sum of three coordinate-plane spaces, c_ijk=F(j,k)+G(i,k)+H(i,j), by tensoring the prime coefficient maps. Suppose exactly two holes (i,i') are specified at each (j,k). Subtract their equations. Fix the last i as reference and impose H_i(0)=0 by absorbing constants into G_i. The resulting matrix has (p-1)(q+r-1) columns and qr rows, one for each pair of holes. If it has full column rank even after deleting any row, any coefficient relation zero except possibly at one hole must vanish: subtract the two equations in each other cell to force identical i-sheets, then at least one surviving hole in every cell forces the common sheet zero. This is an easily replayed sufficient criterion for the full signed geometry.

For Hadamard's independently supplied 385 grid (p,q,r=5,7,11), entries are the two omitted p-indices:
```
12 02 24 12 14 13 24 03 01 14 23
23 23 04 23 02 34 01 14 03 14 01
04 01 13 02 23 03 12 12 14 34 03
14 34 13 04 01 01 12 24 24 01 14
03 02 23 34 34 12 34 02 13 03 24
02 14 01 01 12 34 03 34 14 23 14
04 34 24 04 34 24 34 01 23 24 14
```
Independent elimination mod 101 of the 77 by 68 difference matrix gives rank 68, and the 77 deletion matrices all give rank 68. That proves capacity 231. Replay: for row j,k and labels a,b, enter +1 in G_a(k), H_a(j) and -1 in G_b(k), H_b(j); omit the last i and only H_i(0). Reduce mod 101 using ordinary pivots. All degrees of freedom have full rank. This is an independent check of Hadamard's certificate, not a new discovery of that table.

A necessary condition for this specific full-rank robust construction to attain (p-2)qr is qr >= (p-1)(q+r-1)+1, equivalently (p-2)qr < phi(pqr). At 11*13*17, the target 1989 exceeds phi=1920, so a rationally independent saturated bank is impossible; a signed-independent one is not thereby ruled out. This highlights the difference between a rank certificate and the actual signed constraint.

For q>=2(p-1), the explicit tree of bridgeless overlap graphs from Ramanujan provides the robust criterion: partition q*r cells among p-1 spanning-tree edges, each edge getting a connected bridgeless bipartite q-by-r graph. Use disjoint pairs of cyclic row offsets per column as in the linked proof, then allocate leftover cells freely. Every sheet difference vanishes, even after loss of one row. Together with the three-prime examples this is a precise field-capacity statement, not any unrestricted Hadwiger-Nelson bound.

Archive lenses: [rank/gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).

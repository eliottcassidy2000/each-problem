# Prime-state cyclic toggles: faithful binary ranks 3→5→6 and 11→21

User-supplied convo.md lines 12951–13300: signed registers 7,21, the level-11 arithmetic read, and the guarded prime-state tournament toggle. The following gives exact algebraic conditions for a cyclic register and its smallest faithful binary carrier.

## Composite matching-phase guard
For any odd q, take cyclic shores L_i,R_j (indices Z/q), same translation-invariant regular tournament inside each. Start with all cross arcs L→R and reverse exactly the matching phases S⊂Z/q, i.e. L_i R_j is reversed iff j−i∈S. With shore translations (a,b), the phase set becomes S+b−a. Let H={h:S+h=S}. Suppose an exterior is fixed pointwise and the right/left named contact patterns have translation stabilizers K_R,K_L respectively. The translations that preserve exterior contacts are exactly K_L×K_R (the patterns are unchanged separately). Their phase image is K_R+K_L, so the orbit of S under the allowed operations has exact size
  |K_R+K_L| / |(K_R+K_L)∩H|.
This is the full arbitrary composite modulus version of the prime toggle's local guard. For prime q and nonempty proper S, H=0; a uniform exterior on either shore suffices for q-phase compression, while if both shore patterns are nonconstant it gives no translation-based compression at all. The result concerns the named translation group; other automorphisms may produce additional identifications. The phase change by h reverses q·|S Δ(S+h)| arcs, so distinct phases of a single matching are at distance 2q in the labeled cube. 

## Faithful linear binary carrier of an odd cyclic group
Let C_N have odd order N. Over F2 its finite-dimensional representations are semisimple, because X^N−1 has distinct roots. An irreducible constituent whose generator has order d|N has dimension ord_d(2): its eigenvalues are a Frobenius orbit of primitive d-th roots, and the minimal polynomial degree is that order. A direct sum is faithful iff the lcm of constituent orders is N. Consequently
  minimal dimension = min_{d_i|N, lcm(d_i)=N} Σ_i ord_(d_i)(2).
Identity factors can always be omitted. This is an exact finite optimization, not a prime-state effect on individual orientation bits.

For N=7·3^a we obtain a literal 7→21→63 transition:
- a=0: dim 3, multiplication by a primitive element of F8.
- a=1: dim 5, since ord_3(2)=2, ord_7(2)=3, but ord_21(2)=6. A direct sum F4⊕F8 is minimal; no single field of size 2^5 can support order 21.
- a≥2: dim 2·3^(a−1); the order of 2 mod 3^a is 2·3^(a−1) by LTE, which is a multiple of ord_7(2)=3. Thus a single irreducible constituent realizes the whole order, and the dimension is forced already by the 3^a factor.
In particular N=63 first fits as one cyclic orbit of all 63 nonzero elements of F64. The minimal dimension sequence is 3,5,6,18,... . This gives a genuine 3→5 transition via the split carrier and a reunification at 63. It does not explain why 7 and 21 are Hamilton-count holes.

For N=3·5·7·17, the minimal dimension is exactly 11: one order-255 constituent (degree 8) plus one order-seven constituent (degree 3). A constituent carrying 17 and 7 jointly has degree lcm(8,3)=24, so any better solution would need distinct ones and at least 8+3. Adjoin the prime 11, whose order is 10. Now the minimum is exactly 21, realized by dimensions 8+3+10. Any constituent carrying both 17 and 11 would require degree at least lcm(8,10)=40. If distinct constituents carry them, a constituent also carrying 7 would raise 8 to at least 24 or 10 to at least 30; otherwise the separate degree-three constituent is necessary. Thus 21 is a literal binary representation budget for these five odd clocks, independent of the signed Petersen 21 or the golden automaton 21.

The distinction between faithful dimension, orbit cardinality, and number of Hamilton paths is essential. For example the irreducible 63-fold nonzero orbit has a fixed origin and six binary coordinates, not 63 independent bits. Over the 32-state binary field-sum carrier for C21, the group action has one fixed origin and one orbit each of sizes 3,7,21. The arithmetic echo gives precise comparison objects, no Fermat-prime cutoff or Chan–Pak coverage.

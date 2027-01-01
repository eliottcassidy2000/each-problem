# Minimal center-character observers for compact semisimple Flat quotients

2027-01-01. Extends Heraclitus' central-code formula from actual constantterm/gln Challenge.lean lines 21261–21335. Assume G=(product_i G_i)/F with compact simply connected simple factors and finite central F. Write F_i=pr_i F, K=(product_i F_i)/F=Flat(G). The statements below concern detection of K, not faithful representation of all G or the full GLn axiom.

## 1. Exact count of irreducible scalar reads

Every irreducible complex representation of G restricts to K as a scalar character by Schur's lemma. Conversely every character of K is the restriction of a character of the center of G: finite abelian subgroup characters extend. On product_i Z(G_i), the lifted character is trivial on F. Every center character of a simply connected simple compact factor occurs in an irreducible representation (the weight lattice modulo root lattice is the character group of the center; take any weight representative and move it to the dominant chamber by the Weyl group, which acts trivially on the quotient). Tensor those factor representations. The tensor central character is trivial on F, so the representation descends to G. Thus ALL characters of K are realizable as irreducible scalar observations.

A bank separates every element of K iff its characters generate the full dual K^. The minimum cardinality equals max_p dim_Fp K/pK (with maximum 0 for trivial K). Lower bound: each generator supplies at most one independent direction in each p-primary quotient. Upper bound: choose bases of cyclic summands independently at each prime and combine corresponding characters across distinct primes, using CRT. This is the literal compact-group counterpart of the earlier max Smith-rank criterion for abstract Fourier defects.

## 2. Exact representation-dimension cost for SU(2) central codes

Let G=SU(2)^r/F with F<=F_2^r the central sign code. Let J be precisely the coordinates onto which F projects surjectively, so F is naturally a subspace of F_2^J. By the central-code formula K=F_2^J/F. Its dual is the binary code C=F^perp<=F_2^J under standard dot product.

An irreducible of the covering group is a tensor product of Sym^(a_i)(C^2), a_i>=0 integers; dimension prod_i(a_i+1), center character with coordinates a_i mod2. The tensor descends iff its restricted mask on J lies in C. For a prescribed K-character c in C the exact least dimension is 2^wt(c): every 1 coordinate requires odd a_i>=1 and thus costs at least 2; equality is attained by taking a_i=1 for those entries, zero at all others, including unprojected coordinates.

Therefore the minimum number of irreducible observations is dim C. The minimum TOTAL dimension of a direct sum of irreducibles faithful on K is exactly
   min_{binary bases B of C} sum_{c in B} 2^wt(c).
No dependent extra reads can improve the total since dimensions are positive. This is a weighted vector-matroid basis problem: sort all nonzero codewords by Hamming weight, retain a codeword iff independent of those already retained. Standard matroid greedy gives the exact optimum. This is a finite algorithm on the explicit codeword bank, not a polynomial-time claim when C is given succinctly.

## 3. Identical factor quotients and abstract K can hide exponential observation cost

Assume r>=2 and every central coordinate projects. Compare:
- diagonal F=span{(1,...,1)}: K=(C2)^(r-1); C is the even-weight code, and the r-1 weight-two masks e_1+e_i form a basis. Exact minimum dimension is 4(r-1).
- even-parity F=orthogonal complement of the all-ones vector: K=C2; C is the repetition code. The unique nonzero observer character requires dimension 2^r.
- F={x:x_1=x_2}: K=C2 as well; C=span(e_1+e_2), so exact minimum dimension is only 4.

The last two groups have the SAME coordinate quotients SO(3)^r and identical abstract Flat group C2, but their minimal representation sizes differ by 2^(r-2). Thus even knowing individual factors and the abstract Smith defect does not determine the least physical tensor representation that detects it. The missing invariant is the embedding of the central code, as measured by dual support weights. This is an equality theorem, not a claim of a global Langlands reciprocity obstruction.

The same bit-mask basis perspective links prior finite character filters, conductor phase gluing, protected feature supports and the two coordinate Smith distinction.

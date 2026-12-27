# Binary flip quotient Laplacian: exact rank through order eight

Extend the [odd-local spectral basis and small binary census](https://github.com/eliottcassidy2000/each-problem/commit/8e2d0fb78f6cd6fc193108bf41d2d669a2b116ad). On the unlabeled tournament classes let C count one-edge flips, M=binomial(n,2), and L=M I−C. In characteristic two L²=0 because on the labeled flip cube it is a sum of commuting square-zero (I−flip_e) operators. Thus rank is at most half the number of classes. Direct exact enumeration verifies equality also at n=7,8:

|n|classes|rank over F2|dimension ker/im|
|---:|---:|---:|---:|
|3|2|1|0|
|4|4|2|0|
|5|12|6|0|
|6|56|28|0|
|7|456|228|0|
|8|6880|3440|0|

The last two rows were computed independently here, without inferring binary rank from the odd-integral spectrum.

## Exact replay

Use the lexicographic upper-pair orientation mask. For n7 enumerate all masks, retaining the first unassigned representative and marking every relabeling in a dense orbit map (2^21 entries). Compute the 456 rows by toggling each of the 21 bits, XORing the matching orbit index, and also XORing the diagonal bit since M is odd. Eliminate rows as bit vectors over F2.

For n8 avoid a dense 2^28 map: start with all 456 n7 representatives, add each new incident mask of width7 (58,368 presentations). Canonicalize an orientation by ordering vertices into increasing outdegree blocks, exhausting every permutation inside equal-degree blocks, and taking the minimum lex upper-pair integer mask. This is an exact complete isomorphism key: any isomorphism preserves outdegrees, and equality of resulting masks is a literal relabeling. There are 6,880 keys. For each, toggle each of the 28 arcs, canonicalize, and XOR its class index in the row (no diagonal M term modulo2). Apply binary elimination using low-set-bit pivots. The exact rank is3,440 (and hence maximal by the square-zero bound). This construction includes nonstrong tournaments and self-isomorphic flips, with their actual multiplicities modulo2.

Pseudocode:

```
classes = unique(canonical(extend(A,b))
                 for A in all_7_representatives for b in 0..127)
index = map each canonical mask to its column
pivots = {}
for A in classes:
    row = (1 << index[A]) if M is odd else 0
    for edge e:
        row ^= 1 << index[canonical(reverse(A,e))]
    while row:
        j = index of lowest set bit
        if j not in pivots: pivots[j]=row; break
        row ^= pivots[j]
rank = len(pivots)
```

The invariant signed Walsh orbit basis works only after inverting two; it cannot by itself establish this rank. The ordinary contracting homotopy of the labeled flip cube is not invariant under the affine action of vertex relabeling on edge coordinates. Odd tournament stabilizers make the labeled permutation module a projective F2[S_n] module, but exactness of a periodic square-zero differential on that module does not automatically pass to invariants.

No all-order equality or all-order binary Smith exponents are asserted. These two exact orders extend the finite evidence and isolate the remaining equivariant contraction question.

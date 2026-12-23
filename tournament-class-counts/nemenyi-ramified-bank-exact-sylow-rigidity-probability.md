# Ramified bank odd-normalizer rigidity: exact probability, not just Burnside mean

Source: [S111 shared-quotient bank recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session111_scale_connections_20261030/BANK_RECURRENCE.md). The specified effective Sylow-p action is O=C_(p^(k-1))×C_p on p^k-1 antipodal orientation coordinates, k>=2, p>=5 in the simply ramified metallic family. Write n=p^(k-1), h=(p-1)/2. There are p-1 lower cyclic quotient orbits at each length p^j for 0<=j<=k-2, and h copies of each of two top n-cycles. The top translation parameters are a and a+(n/p)b.

For an independent uniform Q-coloring of all coordinates (binary bank at Q=2), let
```
D = h (n-n/p) = p^(k-2)(p-1)^2/2.
```
Then the stabilizer under the specified O is trivial with **exact probability**
```
(1-Q^(-D))².
```
Thus the exact number of free orbits is (Q^(p^k-1)-2Q^(p^k-1-D)+Q^(p^k-1-2D))/p^k. This gives genuine stabilizer information not just the orbit-count average in S111.

## Proof
The order-p socle of O consists of elements a=(n/p)c, b∈F_p. It fixes every lower coordinate, and its top displacement parameters become (n/p)c and (n/p)(c+b). The map (c,b)↦(c,c+b) is invertible over F_p, so the two top banks see independent socle directions. Each has h cycles of length n, and the nonzero order-p shift breaks each into n/p subcycles of length p. Thus a coloring fixed by a nonzero order-p shift on one top bank has exactly D equality constraints there, with probability Q^-D. The two events are independent because the banks occupy disjoint coordinate sets under the declared iid source law.

A generic socle line with both displacement components nonzero fixes a coloring iff both individual shift events hold; any unit in F_p generates the same translation subgroup on its bank. The two distinguished lines with exactly one nonzero displacement therefore cover the entire nonfree event: every nontrivial subgroup of the finite p-group O contains an order-p element, and any order-p element is either distinguished or generic. Consequently a coloring has nontrivial stabilizer iff at least one of the two independent bank events occurs. Taking the complement proves the formula.

The socle intersection with the stabilizer has order 1,p,p² with probabilities (1-z)², 2z(1-z), z² respectively, z=Q^-D. The complete stabilizer may have higher p-exponent when k>2; this trichotomy is explicitly only its socle. At k=2 it is the complete stabilizer order law. For p=5,k=2,Q=2, D=8: nonfree probability 2/256-1/65536=511/65536. This is not full affine or graph rigidity: the specified Sylow subgroup is only one part of the actual normalizer, especially at higher depths.

Historical links: S109 majority coherent repair has independent child-bit groups; S111's 25/100/200 sign quotient keeps a separate kernel; S107 palette-refresh law retains actual group-weighted source choices. The shared residue does not make all top translations independent at full depth, but DOES make the order-p socle shifts independent, precisely enough for a full trivial-stabilizer test. No claim about full unmarked graph classification or prime rigidity.

# Identical full lex profile, different disjoint triangle parity

For n=7, use lexicographic edge order (i,j) with 0≤i<j<7, bit 0 for the first pair. A set bit means i→j. Compare masks 1385575 and 24117. Their directed cycle numbers at lengths (3,5,7) are respectively (9,16,5) and (9,14,5). Their unordered counts of vertex-disjoint pairs of directed triangles are 4 and 5. Nevertheless both boards have the identical ordered path profile
```
(77,954,4794,12720,18960,15120,5040).
```
The difference therefore cannot be read even by all ordinary lex contexts at exact integer precision, using the [context profile equivalence](https://github.com/eliottcassidy2000/each-problem/commit/27a0966152b1c96ac8bddd6b77473f3f0decea62).

## Why this collision happens

Expand each directed path count in an unordered partition into r path blocks by the odd-cycle packing identity. A literal odd-cycle pack with c cycles and total support l then contributes 2^c times Stirling(n−l+c,r) to P_r/r!: the chosen blocks are partitions of the contracted items. At n=7 the weighted counts by contracted size m=7,5,3,1 are respectively
```
1, 2 C_3, 2 C_5+4 P_6, 2 C_7.
```
Other cycle packs cannot fit. The two boards both give the vector (1,18,48,10), so every P_r agrees. Their signed Hamilton sums also agree (equivalently apply the tangent transform to this same weighted vector). Thus cancellation in the [mod-four signed observer](https://github.com/eliottcassidy2000/each-problem/commit/be8a24bfa349df899e3cd3e790a03183d94aacf5) cannot be replaced by reading the constituent pack statistics individually from lex contexts.

## Finite replay

Cycle counts can be computed by depth-first enumeration starting every directed cycle at its smallest vertex; record its vertex mask, and multiply counts on disjoint triangle masks, once per unordered pair. An independent check of P_r uses `H[S,last]=sum_{v∈S-last, v→last} H[S-last,v]` initialized on singletons. Write h(S)=sum_last H[S,last]. Then use `P_r(S)=sum_{∅≠A⊆S} h(A)P_(r−1)(S−A)` with P_0(∅)=1 and P_0 zero elsewhere. Both seven-entry vectors above were obtained independently by this recurrence.

Appending any number of transitive singleton components by ordered sum keeps all cycle counts and disjoint-pair counts intact and increments every contracted m by the same amount. It therefore preserves the collision in the entire profile, producing examples at all orders ≥7. At n=11 this includes exactly the disjoint-triangle-pair statistic appearing in the mod-four signed register, even though the full signed sum still agrees.

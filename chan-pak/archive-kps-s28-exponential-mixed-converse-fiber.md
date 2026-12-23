# Kind-Pasteur S28: exponential mixed self-converse fibers

[Pinned census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/kps_s28_exact_pairing_sc_census_20261113/README.md).

Use the audited order-five collision: a self-converse tournament A and a non-self-converse tournament B have the same complete slot polynomial Q. Put each of A, B, and B^op into the large port of a cyclic triangle with the other two ports singleton. This produces three distinct strong seven-vertex tournaments sharing the same full Q by uniform substitution. The large port is invariant under isomorphism: the maximal proper modules are exactly the large child and the two singleton children, by the prime cyclic quotient. In particular the wrapping does not identify B and B^op. Conversely reversing the cyclic quotient is realized by swapping the two singleton ports, so the wrapped letters have converse involution fixing A's wrapped letter and exchanging the other two.

Now form ordered sums of k wrapped letters. These are their actual strong components, so the 3^k words are pairwise nonisomorphic. Their common Q is the kth power of the common wrapped polynomial, by multiplication over ordinal sums. Under converse the component word reverses and each letter is conjugated. Its first floor(k/2) letters are free, its mirrored half is forced, and its middle letter if present must be the wrapped A. Thus this explicit subfamily in one Q-fiber contains exactly
```
ordinary classes     3^k
self-converse classes 3^floor(k/2)
converse-merged classes (3^k+3^floor(k/2))/2.
```
This does not count the entire fiber; it gives exponentially many certified distinct examples in it, and an exact count of both symmetry types in the displayed subfamily. All uniform substitution observers still agree. Its hidden symmetry fraction tends to zero even though each fiber contains exponentially many self-converse examples. Compare S270's small stabilizer survivor with S267's outer versus hidden inner action: here the lost datum is the ordered component word with its involution, not the scalar path-cover information.

# Five true degree-three deletion failures in the regular complex

[March 9 S57](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2) reports 17 inclusion failures in a historical order-eight sweep. Its summary does not identify those exact boards. Here is an exact regular-chain replay on the five named boards from the adjacent S55 coexistence audit. On each board precisely one card has nonzero H₃ and zero inclusion into a parent with H₃=Q. Thus removing the spurious degree-four coexistence does not remove genuine degree-three transfer failures.

## A projection-only rank identity

Let D be the full boundary from the free span of all allowed regular (j+1)-paths in T, including forbidden target rows, and J its projection onto all forbidden rows. Let B be the allowed target rows of j-paths containing the deleted vertex v. Write D_cut for the stack of J and B. This map keeps only rows that a boundary must zero to be supported entirely on the card U=T−v. Then

    dim(B_j(T) ∩ C_j(U)) = rank D − rank D_cut
    rank(H_j(U) → H_j(T)) = |A_j(U)| − rank D_j(U) − rank D + rank D_cut.

For the first equality, project the image of D onto the retained rows and apply rank-nullity to this projection. Its kernel consists exactly of boundaries of allowed inputs with all forbidden rows zero and support in U. Such boundaries are card cycles because deletion is a chain inclusion. The card cycles have dimension |A_j(U)|−rank D_j(U); subtract the first equality. No transported kernel basis, field extension, floating rank threshold, or choice of lift is needed.

## Exact replay, j=3 over Q

A mask at index i gives outneighbors as bits in the displayed order. The strings list, in vertex order 0 through 7, the card Betti number followed by the rank of its map into the parent.

| Masks | Card β₃ vector | Inclusion rank vector | Genuine failed label |
|---|---|---|---:|
| 36,241,122,163,73,144,169,21 | 01110010 | 01010010 | 2 |
| 104,49,227,166,205,144,170,3 | 00111010 | 00110010 | 4 |
| 136,61,33,116,229,65,7,110 | 10100100 | 00100100 | 0 |
| 236,213,96,38,173,130,184,12 | 11001000 | 10001000 | 1 |
| 80,121,179,213,192,153,36,67 | 10001010 | 10001000 | 6 |

For replay, enumerate all allowed walks, including nonconsecutive revisits. In each column drop each position with alternating sign; discard the result if it has a consecutive repeat, otherwise use its word as row key. Mark it forbidden if there is a missing forward arc. Rank all rows, just forbidden rows, or the cut rows prescribed above, with integer column elimination: for same leading index and coefficients a,b, subtract after cross-multiplying by b/gcd(a,b), a/gcd(a,b); divide intermediate columns by their content. There are 17 positive cards in this five-board set, 12 surviving inclusions and five failures. This is **not** a replay of the separate S57 count of 17 failures.

Archive links: S44 incidence projection retains forbidden rows, S52 tests inclusion by carrying a cycle basis, and S55 supplies the corrected regular degree-four census. On each of these witnesses the sharper S57 result certifies a named seam, not a histogram or degree correlation. Since both absolute fourth Betti numbers vanish on these boards, the fourth relative Betti number is exactly the card's failed H₃ rank (one at the named label, zero elsewhere).
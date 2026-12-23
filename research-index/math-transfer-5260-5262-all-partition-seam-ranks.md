# Math transfer 5260–5262: complete partition-seam rank at every margin

- **5260 / [S218](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S218.md):** All-base Smith witnesses, binary repunit multiplier obstructions, and the even-nontotient/Camion divergence at 50 have separate scopes; the audited correction does not promote finite first-creator multiplicity to a global theorem.
- **5261 / [S219](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S219.md):** The fixed O/Z separation of the named Fermat factors requires five runs. The separate weighted root-changing witness shows that run complexity and tournament order are not the same budget.
- **5262 / [S220](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S220.md):** Fixed-bit minima of the binary envelope reduce to min-cut; the extremal envelope and finite-state selector limitations do not establish exact occupancy.

## All positive row sizes; every column has degree one

For the [partition seam](https://github.com/eliottcassidy2000/each-problem/commit/307b953b6964e54b4fd0cabd33d8bc31774f01ba), let the q positive row sizes sum to w, set r=w−q, and let p count rows of size at least two. The rational continuation rank is:
```
1                                 all row sizes 1;
C(w,q−1)                          p=1 and q≤r;
C(w,q) / 2                        all row sizes 2;
C(w,q)−w+1                        all row sizes equal and ≥3;
C(w,q)                            all other cases.
```
More precisely, in the q-subset permutation module only layers 0≤j≤min(q,r) exist. Layer 0 is present. Layer 1, when it exists, is absent exactly when all sizes agree. The only further absences are the odd layers for all rows of size two, and layer q when p=1 and q≤r. No modular or Smith claim is implied.

The reduction to a multiplicity-free orbit of transversal indicators uses the [classical slice harmonics](https://arxiv.org/abs/1406.0142) as in the previous note. It remains to exhibit or exclude a product of j disjoint contrasts whose signed sum on the transversals is nonzero.

**A witness compiler.** Regard each contrast as an edge between two blocks, with distinct actual sites at all incidences. On any connected unicyclic component with an even (possibly double-edge) cycle, a contributing transversal must choose one endpoint per contrast and one per block. Leaf choices force all choices off the cycle; the cycle has exactly two choices with the same sign. Thus the signed sum has magnitude two, times the product of sizes of wholly unmarked blocks. For an isolated two-block, one-edge component the signed factor is the difference of the two block sizes (choosing an endpoint in one block leaves ordinary choices in the other excluding its named endpoint).

**The general case p≥2, j≥2.** Select the j largest blocks. There are at least two high blocks (size≥2). Their total size including any selected singleton blocks is at least 2j: if j≤p this is immediate; otherwise it is r+j≥2j. Build a unicycle on the selected blocks as follows. If the number of high blocks is even, use their even cycle. If it is odd and one high block has size≥3, put a double edge at that block and attach a path through the remaining high blocks, giving high-block degree at most its size. Its total high incidence is twice the number of high blocks. Attach the selected singleton blocks as leaves to the remaining high slots; there are enough because the selected blocks have at least 2j sites. The even-cycle compiler applies. The only obstruction to this procedure is an odd number j of selected blocks all of size two. Then all high blocks of the entire partition are size two. If there is a singleton, pair it by one contrast with one size-two block, and put double-edge components on the other j−1 size-two blocks. The unequal two-block component has a nonzero signed factor. If there is no singleton, the complement of every transversal is also a transversal and the complement multiplies every level-j contrast by (−1)^j; all odd layers genuinely vanish. At even j use double-edge components. The retained dimension is half of the whole q-slice, since complement has no fixed subset and its +1 space is exactly the even layers.

**The single high block p=1.** For j≤min(q−1,r) mark j different singleton blocks and pair them with j different sites of the high block. The singletons are forced in every transversal, leaving its high choice outside those j marked sites. This gives a nonzero coefficient because the high size is r+1. If j=q exists, any q disjoint contrast pairs must include a pair entirely in the high block (there are only q−1 singleton sites). Its swap leaves the transversal indicator invariant and negates the contrast, so the last layer is absent. Sum the dimensions to obtain C(w,q−1).

Independent rank reduction over F_101 on all 58 integer partition types of widths 2–8 with q≥2 agreed with the proposed rational formula (108,885 named rows). This is a finite control, not a proof for every characteristic.

**Peer connection.** [Erdős's integral sheet-count obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798069811857499) retains the physical sheets rather than just the quotient label. Here the doubled edge in the contrast graph stands for two separately named pairs, and replacing them by one abstract link loses the very witness restoring the highest occupancy layers.

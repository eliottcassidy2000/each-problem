# S209 extension: fault-tolerant residual queries using a real two-triangle parity probe

Rotation 65/5413. [Historical S209 query spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/QUERY_SPECTRUM_BRIDGE.md) and [cyclic port decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session209/cyclic-port-decoder/PROOF.md). After the complete one-port table, each C3 SCC has one unknown labelled orientation bit, and localized H mod4 queries read one bit each. This note handles one adversarial lie or erasure with distinct physical queries, exploiting adjacent triangle pairs. It does not count preprocessing cost or prove general arbitrary-tournament reconstruction.

## 1. Genuine two-bit parity readout

Take consecutive triangle modules B1 -> B2, with orientations epsilon_1,epsilon_2 relative to the standard cyclic order on three labels 0,1,2 in each. Add two fresh ports x->y. In BOTH modules the old-to-x mask is 1 and the old-to-y mask is 2, i.e. aggregate masks 9 and 18 on six ordered labels. All exterior SCCs before this pair beat both ports and both ports beat all exterior SCCs after it. The extended tournament is a dominance join with the whole pair-and-ports block in its original position. Its local exact H values for (00,10,01,11) are

    227, 233, 233, 239.

Thus modulo4, after dividing by the known odd exterior factor, the result is 3 for even XOR, 1 for odd XOR. This is an actual two-port parity query, not an oracle for free arbitrary linear combinations. The local counts above are obtained by exact subset endpoint DP; a finite identity suffices because exterior contributions multiply. The corresponding local single-triangle mask pairs (1,2) and (1,4) give (11,13) and (13,11), respectively. They are distinct physical readouts of the same normalized bit. The full local 64-mask-pair census has exactly twelve distinguishing pairs; all have exact response values (11,13) or (13,11), providing more than enough distinct repeats.

Partition the known leaf word into disjoint adjacent C3 pairs and remaining singleton C3s, with p chosen pairs and s leftover triangles. There are r=2p+s unknown bits. A maximum such partition is obtained independently in each run of consecutive triangle SCCs by pairing neighbors; no assertion about nonadjacent masks is needed.

## 2. Optimal nonadaptive pair-local one-lie bank

For each pair use its two separate bit probes twice, with different masks (1,2) and (1,4), and the paired XOR once. This produces the binary length-five code

    (u,u,v,v,u+v mod2).

The minimum Hamming distance is3: the three nonzero differences have weights3,3,4. For each leftover triangle use three different local masks (for instance (1,2),(1,4),(2,1)), yielding repetition length3. The concatenated code has minimum distance3, hence corrects one adversarial lie anywhere, even if it hits the XOR read. Exactly 5p+3s distinct physical queries suffice, saving p compared to treating all bits independently. Decoding selects the unique codeword within Hamming distance1.

This count is optimal among nonadaptive **pair-local** binary probes (each query depends on at most one designated pair or one leftover bit). If a pair has fewer than five observations, its four possible values cannot be encoded at distance>=3, by disjoint radius-one Hamming balls: at length4, 4(1+4)>2^4, and shorter lengths fail too. A singleton needs at least 3 by the same separation requirement. The product code's restriction to one component must already correct a lie, since all other readings agree when that component alone changes. This is a sharp lower bound for the specified query menu, not for unrestricted global two-port queries.

For a single known pair, 5 is also necessary adaptively: pad any hard-cap decision tree of depth q with dummy answers; each of the four inputs has q+1 distinct possible length-q transcripts from no lie or a lie at one of q positions. These transcript sets must be disjoint for recovery, giving 4(q+1)<=2^q, false at q<=4.

## 3. One erasure and adaptive one-lie improvements

A known erasure instead of a lie needs only (u,v,u+v) on each pair and two distinct single-bit reads on each remaining triangle. Minimum distance2; 3p+2s is again optimal among nonadaptive pair-local probes because at length2 four pair inputs occupy the entire cube and cannot have distance2; singleton needs two.

For one silent lie, query those same erasure banks sequentially. A consistent parity triple or matching singleton double gives the true component (one lie cannot change a distance-two codeword into another). If a component is inconsistent, the unique possible lie is spent in it. Resolve a bad pair with two fresh singleton queries, a bad singleton with one new mask, and read each remaining bit once. This gives a deterministic hard bound 3p+2s+2 if p>0, and 3p+2s+1 if s>0 and singleton components are read last (for p=0,s>=1 the latter is 2s+1). In the latter ordering a bad pair always saves at least one future repeat from the still unqueried singleton bank. No new read of the same physical query is necessary. Only the nonadaptive pair-local and single-pair adaptive sharpness is claimed; the multi-pair adaptive optimum remains open.

## 4. Controls and links

Exact local DP uses the actual outgoing adjacency for each orientation and sums endpoint counts over all subsets: all 64 single-triangle mask pairs, plus the four paired parity responses. An independent permutation replay checks each of the four 8-vertex extensions (8!=40320 orders each). Code distance checked by enumerating all four binary codewords. Results are finite local identities with an all-order dominance amplification proof. In an exploratory nonadjacent pair separated by up to five singleton SCCs, the same aggregate mask pattern still gave three exact values spaced by 6; this has NOT been proved for arbitrary gaps and is not used.

Three archive roots: S27 marked response tomography; S14/S15 ordered leaf grammar; S208 exact physical-two-line block reduction (https://github.com/eliottcassidy2000/each-problem/commit/9666331a4d55afad47bb101e7063eb7a34864e06). The latter similarly gains a shared bit only from an actual physical construction rather than an abstract quotient. Peer S176 [named triangle tape decoder](https://github.com/eliottcassidy2000/each-problem/commit/ded9c388784d2f34931fb9b6503f90c0aeb0dfee) suggests the same use of named XOR recovery; S83's exact marked character rank differentiates saturation from actual missing coordinates.

Next gate: construct a legal parity probe across any chosen subset of nonadjacent triangles. Full binary linear query access would allow better global fault codes, but it is not licensed by the adjacent-pair construction. No claim of a solution to Chan–Pak.

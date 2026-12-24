# S6160 — all interior two-spoke F1 independences exclude unit amplitude

Pass225/base1458. [Archive independent responses and two holes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/independent_responses_and_two_holes_20261126/README.md) and [F1 bilinear seam](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_exact_band_and_low_spokes_20261126/README.md). Exact additional exclusion in this specific host; not a general commuting-fork or Chan–Pak obstruction.

Write b=v+1,c=w+1 and H=bc+F(v)F(w)−[b odd][c odd]. Mark a spoke at any POSITIVE bit i>=1 on one arm and any POSITIVE bit j>=1 on the other. Orient the four corners starting with both bits0 (the sign of the individual shifts may later change). Put A=Δ_i F(v),B=Δ_j F(w). Independence iff
AB=−2^(i+j),
since parity terms are unchanged and the cross contribution of bc is 2^(i+j). Both A,B are even and nonzero. Thus one positive, one negative; exchange arms so A>0. The inversion formula gives A=L−U, L=bit-reversed complement of the i lower bits plus the adjacent correction (0<=L<=2^i), U=q+[q odd]>=0 with q=floor(v/2^(i+1)). Consequently A=2^a, 1<=a<=i, B=−2^(i+j−a). This is a necessary and sufficient scalar independence condition for the two actual bit toggles. No two same-arm spokes are independent by the source's quadratic mixed difference.

**Theorem: no independent square of these two positive-index spokes has an amplitude of absolute value 2.** The positive-A arm has increment 2^i c+2^a F(w)>=4. On the negative-B arm the increment is 2^j[b−2^d F(v)] with d=i−a>=0. If j>=2 it is divisible by4. For j=1 a unit would require
v+1−2^d F(v)=±1.

Case d=0: A=2^i forces L=2^i and U=0, hence all lower bits zero and q=0; as bit i is also zero, v=0. The bracket is 0, not ±1.

Case d>=1: necessarily v≡0 or −2 modulo2^d. For d=1 these coincide, write v=2w. Recurrence F(2w)=F(w)+w+[w odd] gives bracket 1−2(F(w)+[w odd]); +1 impossible, −1 forces F(w)=1,w even. By inversion formula the only even w with F(w)=1 is w=0 (all bits one or empty). Then v=0 again forces d=0, contradiction.

For d>=2, congruence v≡0 requires +1, and v≡−2 requires −1. In the first case v=2^d w, repeated recurrence yields F(v)=F(w)+(2^d−1)w+[w odd]>w. In the second case v=2^d w+(2^d−2), so v>>1 has d−1 trailing ones, recurrence yields F(v)=F(w)+2^(d−1)(w+1)>w+1. Respectively the ±1 condition would require F(v)=w or w+1, contradiction. QED.

This exclusion is for disjoint positive-index toggles, across both binary arms, regardless of arm length or other bits. It does not include one lowest (index0) and one positive index, where parity sidecar enters the individual increment. The archive already treats both-lowest opposite unit case, and richer nonbinary cores realize independent (2g,2), so no global contradiction.

Exact finite sanity check: all v<2^14 and i1..12 with bit i absent and positive power-of-two A were tested for bracket ±1; zero. The proof above has no finite bound.

## Three roots
- S6147 fixed low-spoke perfect midpoint clearance: prescribed physical arc matters instead of arbitrary nearby counts.
- S6152 exact first-drop intercept: a scalar slope is not enough, the binary-address recurrence gives an independent constraint.
- S6159 ternary arity law: matching gap magnitude does not license a physical independent realization.
- [Shannon actual positive level-five packet](https://github.com/eliottcassidy2000/each-problem/commit/ca08d59097b7d2a5ac66bae8e3001660d639ba1d) and [Gauss reset-free primitive triples](https://github.com/eliottcassidy2000/each-problem/commit/7735530af22393b98c8c871835535de0fb017318) emphasize actual physical states and independent joint conditions; this exclusion concerns exact integer responses in a restricted two-arm grammar, not residue reachability.

Remaining mixed lowest/positive-index response test is concrete and separate. General Chan–Pak remains open.

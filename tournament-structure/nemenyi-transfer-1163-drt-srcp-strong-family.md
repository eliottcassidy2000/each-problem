# Transfer 1163 — strong 3/5 root-profile collisions at every order >=21

Source [Opus S125](https://github.com/eliottcassidy2000/math/commit/61c192dcba4faa29e71addd5cd5c8ae324bc229a), index 760. Prior finite work found SRCP(c3,c5) collisions at order 8. Here the obstruction persists inside doubly regular tournaments, with both spectra and scores equal, and yields arbitrarily large strong witnesses.

For an arc i→j of adjacency A, c3(i,j)=(A²)_{ji}, c5(i,j)=(A⁴)_{ji}. A length-four walk j→...→i cannot repeat a vertex: repeat distance 1 or 2 impossible in a tournament, distance 3 requires either j→i as first or final step, and distance 4 would equate j,i. Thus the latter counts actual occurrences, not just supports or repeated walks.

In a DRT of order 4h+3, degree 2h+1, A²=hA+(h+1)A^T and AA^T=(2h+1)I+h(J−I). Hence (c3,c5)=(h+1,h(h+1)(4h+1)) on every arc: expand A⁴=(hA+(h+1)A^T)^2, using regularity to commute A,A^T. Both spectra also depend only on order.

Two explicit DRTs of order 19: Paley with steps the nonzero quadratic residues mod19, and outgoing masks (bit j means i→j)
142282,293148,439617,201588,26533,363271,442802,468014,482944,127174,283243,296668,338161,118120,170157,71067,150615,48690,254489.
Verify each degree=9, reciprocal entries sum to1, diagonal0, every pair shares four outneighbors. Both have all 171 arc profiles (5,340). Hamilton subset DP h[S,v]=sum_{u∈S-v,u→v}h[S-v,u], h[{v},v]=1, H(S)=sum_v h[S,v], H(empty)=1, gives H and F2=sum_S H(S)H(V-S):
Paley: H=1,172,695,746,915; F2=40,498,536,819,492.
Alternate: H=1,172,732,961,771; F2=40,499,273,649,276.
All DP entries exact integers (smaller than 2^53), products/sum accumulated as BigInt. Difference H=37,214,856, F2=736,829,784. The alternative was obtained by fixed-seed regular triangle reversal search, but verification uses only the displayed integer masks.

For every t>=0, append a transitive t-block to either founder by ordinal sum, then wrap resulting T in T→x→y→T. This is strong of order 21+t. Its H is H(T)+F2(T): if x not last it must be followed by y, yielding two ordered inner path chunks; if x last then y starts and one inner path suffices. Ordinal sum preserves H for the TT suffix and multiplies F2 by 2^t because ordered path partitions factor. Thus H difference is 37,214,856+736,829,784·2^t, always positive.

The 3/5 arc profile multisets still tie. For either founder module and identical exterior, adjacency has block form [[A,1r^T],[s1^T,C]]. Its powers have top-left A^l plus scalar J (by induction using A1=d1 and 1^TA=d1^T), off-diagonal uniform across the module, and identical exterior blocks. Each A^l is in span I,A,A^T with coefficients depending only on h, since the DRT relations close the algebra. So on every internal arc, reverse entries of powers 2 and 4 agree between the boards; exterior arcs and their profiles agree by the block formula. The two distributions are identical. This proves failure of the archived reconstruction principle in strong tournaments at every order >=21, and even in DRT order19. It does not assert equal profiles for longer cycles where repeated walks can occur.
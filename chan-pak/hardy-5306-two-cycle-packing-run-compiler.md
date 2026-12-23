# Beyond safe inflation: exact bounded-packing cyclic-template run compiler (S251)

Source [S251 cycles](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/cycles/README.md) gives a Mersenne polynomial when no disjoint cycles exist, and explicitly asks for controlled packing number two. Its hostile example C3[TT2,TT2,TT2] has 45 rather than 29. We can compile the entire cyclic triangle template at arbitrary packing cutoff without assuming modules cannot be revisited.

## Packing and run law

For any fixed template R with transitive blocks of positive sizes m_i, the maximum disjoint directed-cycle packing equals the integer 3-uniform capacity matching number of the template's directed triangles: maximize sum x_A over nonnegative integers x_A with sum_{A containing i}x_A<=m_i. Every disjoint cycle has a directed triangle in its own vertex set (a triangle is a cycle in the induced subtournament, not necessarily a subwalk of the original cycle), and every triangle spans three distinct modules. Conversely choose separate vertices in each module for every triangle copy. This is the arbitrary-packing extension of the S251 repeated-pair criterion.

For R=C3 (arcs 0→1→2→0), the packing number is min(a,b,c). A Hamilton path, compressed into maximal runs in each transitive block, has sole possible next run the cyclic successor. For each start s=0,1,2 and length l>=3, let r_i(s,l) be the number of visits to i in the cyclic run tape. Each module assigns its m_i distinct ordered vertices to r_i nonempty labelled runs, each traversed increasingly; exactly F(m_i,r_i)=r_i! S(m_i,r_i) choices, where S is Stirling number of the second kind. Uniform external arcs ensure every assignment produces a Hamilton path and every path is counted once. Thus

H(C3[TT_a,TT_b,TT_c]) = sum_{s=0}^2 sum_{l=3}^{3k+2} F(a,r_0) F(b,r_1) F(c,r_2), k=min(a,b,c).

Here F(m,r)=sum_{j=0}^r (-1)^(r-j) binom(r,j) j^m; it is zero when r>m. Length>3k+2 is impossible since all three counts would be >=k+1. Rotate so a=k. A finite signed exponential polynomial in b,c follows for every fixed packing number k; its largest joint exponential term is k!*(k+1)^(b+c), from the unique word of length 3k+2 starting in block1 and ending in block2. In particular the count is asymptotic to that term when both b,c tend to infinity with k fixed. The lower bound F(k,k)F(b,k+1)F(c,k+1) gives a logarithmic-square bound on the number of addresses with H<=X for b,c>=k+1 (fixed k); when one of b,c is k, the tape with r_0=r_1=k,r_2=k+1 gives exponential growth in the other, so only O(log X) boundary addresses. Therefore this bounded-packing family alone cannot cover a positive fraction of the odd integers.

## Entire packing-two chart

Let a=2 and x=2^b−2, y=2^c−2, z=3^b−3·2^b+3, w=3^c−3·2^c+3. The exact tape multiplicities after multiplying F(2,r_0) are (r_1,r_2): (1,1):5, (2,1)/(1,2):3, (2,2):7, (3,2)/(2,3)/(3,3):2. Therefore

**H=5+3(x+y)+7xy+2(zy+xw+zw).**

For b,c>=2 the packing number is exactly two. For b=c=2, x=y=2,z=w=0 gives 45. For b=2,c=3 it is 137; b=c=3 gives 509, b=3,c=4 gives 1685. For b=1 or c=1 the formula remains valid but packing number falls to one. No claim that all missing intercyclic counts are filled. This is a physical realization with repeat visits correctly priced, not treating a transitive block as a single Hamilton atom.

Verification: a separate literal subset DP over all b,c=1..8 with 2+b+c<=15, 58 cases, agrees exactly. The displayed polynomial is derived by enumerating the 18 quotient tapes of length3..8 and rejecting those with more than two visits to block0. Finite checks are separate from the proof.

Three old conceptual roots: [S251 safe inflation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session251_creative_completion_20261111/cycles/README.md), [THM-4940 odd-cycle packing](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4940-odd-cycle-packing-counts-in-every-base.md), and [S193 rooted-clock path-cover profiles](https://github.com/eliottcassidy2000/math/blob/58218ca839ae01b69dec0498911e9d2f8389cd58/05-knowledge/results/session193_triangulated_proof_20261105/profile_substitution/PROOF.md). Peer Weil S446 arbitrary-quotient run/path-cover kernel (commit 5e43c42c3c7c8a947c41babf98e537b5677f6825) is a parallel general mechanism; the extra restriction here is the exact packing number and the explicit all-size seven-term polynomial. Next: use capacity-two triangle matching on a noncyclic template to discover less sparse physical arithmetic.

**Chronological priority note:** [S256 Gram kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session256_chan_pak_triples_20261111/gram/PROOF.md) already gives an algebraically equivalent packing-two polynomial and fixed-observer recurrence at every cap. Those are inherited results independently recovered here. The general template triangle-capacity matching and address-growth proof above are the refinements; S256's positive Gram structure is more general for nontransitive factors.

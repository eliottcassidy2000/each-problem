# Erdős #142: the ranked-gap slope is finite

The question in [the rank-62 note](https://github.com/eliottcassidy2000/each-problem/commit/931b7f5991f759e71c8c6a92b297e45e895e25d0) has a negative answer: L_m/m does not diverge. The pertinent source is Gabrić and Shallit's [arXiv:2611.24441v3](https://arxiv.org/html/2611.24441v3), especially Proposition 3, not the classical conjecture in the 2014 double-progression paper. Their five-letter theorem's bounded alphabet already implies finiteness. The paper reports a four-letter upgrade without details; nothing here relies on that announcement.

The result below is an explicit mixed-radix adaptation of their **auxiliary** word, which avoids additive squares before the alphabet-reduction layer. It gives an exact mean and a much smaller upper bound for the metric relevant to the dossier.

## Bound

Let L_m be the exact minimum span of a nondecreasing integer list with m gaps and with no integer midpoint equality at equally spaced indices. Then

    73/62 < sup_m L_m/m = lim_m L_m/m
           ≤ 2361956752293747885 / 489240029689
           < 4,827,808.

The strict lower inequality is [the earlier affine-strip bootstrapping](https://github.com/eliottcassidy2000/each-problem/commit/08cc5e91956d5bacbe1e45d3099ad0a08ffc9780), which is unchanged. The upper proof constructs a positive bounded gap word with the stated limiting mean.

### Mixed-radix offset lock

Take radices b_0=362 and b_j=168 for 1≤j≤6. Let q=∏ b_j=8138872796479488, p_j=∏_(i<j)b_i, and use representative offset 0≤r<q with r=∑ p_j r_j. Define

    G(r)=∑_(j=0)^6 3^j [r_j≥b_j/2] + 3^7∑_(j=0)^6 r_j²,
    M=2max(G)+1=1301945157.

Suppose x+z=2y mod q and G(x)+G(z)=2G(y) mod M. The second congruence is an equality by the bound on G. Reducing successively modulo 3 in its low seven digits makes each indicator second difference zero; the digits in each coordinate lie in the same half. Hence the integer digit second difference has absolute value at most b_j−2. Reduce the mixed-radix congruence by b_0, then divide and repeat to see that every digit has zero second difference. The remaining sum-of-squares equality forces the three offsets equal coordinate by coordinate.

Let g_r be the positive residue of G(r+1 mod q)−G(r) modulo M. Thus any infinite word with these slot residues can have an additive square only with half-length divisible by q. The distinct g_r number at most 1+∑(b_j−1)=1364, since the difference depends only on the length of the carry and the old digit that increases, plus the cyclic wrap. Moreover g_r averages exactly M/362: at no carry the quadratic part strictly increases; at any carry, loss of (b_0−1)² dominates the gain of the increasing digit's square, and its sign cannot be changed by the indicator part. Wrap is also a decrease. There are exactly q/362 decreases; summing the cyclic differences telescopes and adds M per decrease.

### A square would give a shorter square

Use alphabet A={g_r+M d : d∈{0,1,Q}}, with Q=3^12=531441 and J=(Q−1)/2. There are at most 4092 letters. Tag a letter by its positive rank in A, reading its binary digits in base 3. Tags u(a) satisfy 1≤u(a)≤J, and u(a)+u(c)=2u(b) mod Q forces a=b=c, by no carries and the bound 2J<Q.

For each letter a make a block of length q with residues g_r. Add M times the following correction vector: first a length-J region with u(a) ones followed by zeros; then a length-(q−J−Q) region with 3a copies of Q followed by zeros; finally a length-Q region with Q−u(a) ones followed by zeros. The length budget is valid since q−J−Q−3M(Q+1)=6063147781303145>0. The first letter of each block is the same g_0+M, so iterating on it gives a fixed point w.

If an additive square occurs, the offset lock makes its three cuts share offset r in substitution blocks whose indices form an AP of step e=half-length/q. Complete correction sums are Q+3Qa for a block replacing a. At a cut in the first region, the three prefix correction sums have second difference of magnitude at most 2J<3Q. Comparing the original square forces that difference to be a multiple of 3Q, hence zero, and gives a shorter square at block indices. In the middle region, reducing modulo Q forces all three tags and letters equal, so their prefix corrections cancel and again give a shorter square. In the last region, compare suffixes (each at most Q) and use the block indices just after the cuts' blocks to get the same conclusion. This contradicts minimum positive half-length.

### Mean and limitation

With S(n) the prefix sum of w, complete blocks give

    S(qn)=C n+κS(n),     C=M(q/362+Q),   κ=3MQ<q.

Taking partial blocks changes the corresponding centered relation by a bounded constant, since the alphabet and q are finite. Thus for μ=C/(q−κ), the error |S(n)−μn| is O(n^(log_q κ)), by repeatedly dividing the length by q. So the mean exists and equals the displayed rational. Every prefix of m gaps gives a valid list with span S(m). Superadditivity of L_m and Fekete's lemma complete the bound. In particular no argument using this **same separated-rank span alone** can force an unbounded multiplicative extension past the square ceiling: at multiplier m≈n, its extra length is at most O(n), not a positive fraction of n². This does not settle the dossier's [signed means](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) or contradict stronger position-sensitive methods that use more than the selected ranked list.

Three archive parallels: [May S2's blockwise Walsh cancellation](https://github.com/eliottcassidy2000/math/commit/34053d3a6ae56dc3159139c9bfd49c05a5c3cc5d) motivates separating a full block sum from a marked prefix; [July S155's dilation-invariant cluster counterexample](https://github.com/eliottcassidy2000/math/commit/dfaf11926f335798075b8b4891cc9104b7ebc053) warns that an observation can change when the carrier changes; [July S234's formal-carrier swap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2752-from-boxeph-2026-07-22-boxeph-s234-a-complete----x.md) suggests doing the calculation in the auxiliary word rather than paying for the five-letter encoding. These are proof-method comparisons, not equalities between constructions.

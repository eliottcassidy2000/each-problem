# S80: exact centered-residue prime tariff for staircase tableaux

Actual source read to EOF: math/04-computation/partition_tournament_bridge.py at 7aa86d85a019c1b5744e217af7c38e608234b470. It computes the staircase Young-tableau hook products and discusses partition congruences and 2,3 keys. The standard Ramanujan residue is 24^{-1} mod p (for p=5,7,11), not its negative; the source's prose explores incorrect alternatives. Also dim so(12)=66, not Catalan C6=132.

Let λ_m=(m,m−1,...,1), N=m(m+1)/2, F_m=f^{λ_m} the number of standard tableaux. All hooks are odd; length 2r+1 occurs exactly m−r times for r=0,...,m−1. Thus v2(F_m)=N−s_2(N) (binary digit sum).

For every odd prime p there is an exact local centered-residue formula:
    v_p(F_m)= Σ_{q=p^a, a≥1} floor(A_q(A_q+1)/(2q)),
where A_q=m−q floor((m+(q−1)/2)/q) is the least centered residue in [−(q−1)/2,(q−1)/2]. This is a positive sum, no cancellation among digit scales.

Proof: hook-length formula and Legendre valuation. At q=p^a the hooks divisible by q have r=(q−1)/2+jq; their total multiplicity is t(m+1/2)−q t²/2 with t=floor((m+(q−1)/2)/q). Subtract this integer from floor(N/q). Exactly
    N/q − [t(m+1/2)−q t²/2]=(m−qt)(m−qt+1)/(2q).
Taking floors gives the formula. Terms with q>N vanish. Nonnegativity follows even for negative centered residue since A(A+1)≥0 for integer A.

## Exact shape of the p-free staircase locus

For every odd prime p≥11 define a_p=max{a≥0:a(a+1)<2p}. Then
    p∤F_m iff m∈[0,a_p] or m∈[p−a_p−1,p+a_p] (integral m≥0).
In particular largest allowable m is p+a_p, about p+sqrt(2p), not an unbounded p-adic fractal.

Proof of global cutoff: if m≥4p+2 then the first positive p-power q>2m+1 is ≤p(2m+1)≤N. No hook reaches q but q occurs in N!, so p divides F_m. For m<4p+2 and p≥11 we have m<p²/2, so the centered residue at q=p² is m. If N≥p² its term is already positive. Consequently a p-free m must have N<p² and hence m<sqrt(2)p<3p/2. In that range only q=p can contribute, so the necessary and sufficient condition is A_p(A_p+1)<2p. The centered residue is around 0 or p, not any other multiple, giving the two stated bands. Conversely their largest endpoint m0=p+a_p has N<p²: for p≥13, (p+a_p)(p+a_p+1)<(p+sqrt(2p))²−1/4<2p² (p>2sqrt(2p)+2); p=11 has m0=15 and N=120<121. Thus all members of the two bands satisfy the remaining cutoff.

For p=3,5,7 the same global 4p+2 cutoff and exact formula give maximal p-free m=6,6,9 respectively. Exact independent comparison of the original hook valuations with the centered formula checked every m≤4p+2 for each prime p≤47 (including p=3,5,7). Maxima for 11,13,17,19,23,29,31,37,41,43,47 were respectively 15,17,22,24,29,36,38,45,49,51,56, all agreeing with the two-band result.

The centered-square tariff makes a familiar hook product a physical residue criterion, analogous to marked boundary correction and carrying a genuine global cutoff. It is separate from the open parity distribution of ordinary partitions p(n), and no tournament realizability claim for F_m is made.

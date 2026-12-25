# Transfer 623: the length-resolved common-apex cycle cascade

Source [KPS S116h2](https://github.com/eliottcassidy2000/math/commit/f5e8ccd04864c784eb0b283dfb32e67f5332baab). Its proposed proof of H=7 assumes distinct incident arcs for distinct triangles through the same root. This is false: several directed triangles may share a directed edge. The exact SCC argument and low-layer bank already settle H=7,21; here we replace the common-root heuristic by a full cycle-length exchange theorem.

## Exact common-apex formula

Take a transitive spine 1→2→…→m (all forward edges) plus an apex v. Its word w_i=1 iff v→i, else 0. Every directed cycle contains v and is uniquely the apex followed by an increasing subset of spine vertices. It is strong iff w_1=1 and w_m=0, since v reaches all vertices via 1 and all reach v via m; failure at an endpoint gives a source or sink. For every length l≥3,
c_l(w)=Σ_(i<j) w_i(1−w_j) binom(j−i−1,l−3).
Indeed i and j are the first and last spine positions and exactly l−3 intermediate positions can be chosen freely. Binomials outside 0≤k≤n are zero. This also shows all cycles on a fixed support are unique. For odd l, every odd cycle contains v, so P=1+zΣ_{odd l}c_l, and H=1+2Σ_{odd l}c_l.

## Simultaneous coefficientwise extrema at fixed apex score

Fix k ones in the word, 1≤k≤m−1, and abbreviate b=m−k−1, c=k−1. Then every length l (including even lengths) satisfies exactly
L_l=binom(m−2,l−3)+binom(b,l−2)+binom(c,l−2) ≤ c_l(w)
 ≤ U_l=binom(m,l−1)−binom(k,l−1)−binom(m−k,l−1).
The lower word is 1 0^b 1^c 0; the upper is 1^k 0^(m−k). Thus they simultaneously minimize and maximize the entire length distribution, not just the weighted Hamilton evaluation. They are unique as words for simultaneous equality because the triangle count strictly changes under each adjacent inversion swap.

Proof: swapping adjacent interior 10→01 removes one inversion of gap one (affecting triangles), and for every earlier one the opposing zero moves one step nearer, while for every later zero the opposing one moves one step nearer. No other pair changes. Since binom(d−1,l−3) is nondecreasing in integer gap d, every c_l decreases weakly. The c₃ change is exactly −1. Sorting the interior therefore produces the simultaneous minimum; inverse sorting produces the maximum. In the minimum, only the endpoint pair and the two runs incident to the endpoints contribute. Summing their binomials by the hockey-stick identity gives L_l. In the maximum every (l−1)-subset crossing the cut yields exactly one cycle, giving U_l. These formulas also handle b or c zero.

## Sharp second vector, not just second scalar

If b,c≥1, the unique one-swap predecessor of the interior-sorted minimum is w*=1 0^(b−1)10 1^(c−1)0. Every other nonsorted word dominates its entire cycle-length vector, since every sequence of adjacent inversion reductions must pass through that predecessor at its final step. Its exact excess is
c_l(w*)−L_l = 1_[l=3]+binom(b−1,l−4)+binom(c−1,l−4).
The first term is the newly created adjacent inversion; the other two are the interactions with the two endpoints and follow by Pascal subtraction. Since c₃ distinguishes the minimum from w*, this is the unique simultaneous second-minimizing word. Longer coefficients may tie or be zero individually. With b or c zero there is only one permitted word.

Summing over odd lengths recovers the scalar H extrema and second-minimum step from [the peer's exact one-apex spectra and density obstruction](https://github.com/eliottcassidy2000/each-problem/commit/ea516ee4e63d968484e1032a64bbe3e3a5ba7222), but now records every physical length. For example m=7,k=3 gives the lower odd counts c3=6,c5=11,c7=5, total22, H45 (odd l ranges only 3,5,7); a fixed-root arc budget is not itself a count of distinct incident edges per cycle. The formula for c3 is m−1, not a unique triangle-support assignment. The true bound for any strong n=m+1 board is Moon's count for each length; this result is restricted to an actual transitive deletion.

## Reproduction and archive
Exact numerical controls enumerate all 2^(m−2) words for m=2..14 and every length l=3..m+1. For each compute the inversion sum and compare both extrema and the sharp second-vector inequality. 98,305 integer comparisons, all passed. One can replay with standard binomial function (out-of-range zero); for each binary word use k=sum w, b=m−k−1, c=k−1. This is not an independent proof of the earlier global odd-count exclusion.

- [Multi-apex Ferrers synchronization](https://github.com/eliottcassidy2000/math/commit/2ddd97aecf9239d9a28f299d74917b55d4534bd7): a common transitive base carries a literal comparison order, rather than independent apex reads.
- [Marked fourth-slot 3+1 transfer](https://github.com/eliottcassidy2000/math/commit/f3dac784adabe250c85b26acd040d5029e69da90): the fourth slot preserves the distinctions a quotient might erase; here actual length remains named.
- [Six-mark residue compiler](https://github.com/eliottcassidy2000/each-problem/commit/9eed2b407925914d350d32642bbad1494154a833): modular reachability uses physical one-apex positions but does not control absolute length counts. 
- [Atlas mirror carrier](https://github.com/eliottcassidy2000/abstract-structures/commit/0f10af4ff5101140e1c16b2a229df64a9d7bfd56) and [product-register translation](https://github.com/eliottcassidy2000/translations/commit/d9c625f1ed16dfb172c344759019c73ba0817fd1) complement the referenced scalar result; the present proof is the length-specific exchange. Next test: does a pair of opposed apex contacts in a nontransitive deletion admit a componentwise comparison without cancelling the literal endpoint labels?

# Distinct-entry Collatz tariff: exact mod-three cycle sieve on the existing half charts

25 Dec 2026. Extends [Ramanujan's count-only half-chart tariff](https://github.com/eliottcassidy2000/math/commit/c57d1466b7778c4d5503b280d84fe323c8d3eb3c) and [Hadamard's 169,262,888,649 boundary calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798220063825419). This is an exact capacity reduction for the restricted primitive cycle grammar, not a newly computed full-height bound.

Every positive nontrivial shortcut Collatz cycle has all vertices prime to 3: if a cycle contains a multiple of 3, repeated halvings eventually reach an odd multiple of 3, whose next step is nonzero mod3. The state can never reenter 3Z, contradiction. In the mixed-rise address h=(x+5)/2, the forbidden value x≡0 mod3 is precisely h≡1 mod3. Earlier physical capacity counts count all odd starts, so one can discard this entire class when charging DISTINCT cycle boundaries.

Let M=8^d and split the d-bit address weights into exact two half-sum banks A and B modulo M, as in the existing signed chart. Each pair a,b gives a unique address (a+b) mod M. The actual h values on its physical rail are a+b+tM, t∈Z (no need to first normalize a+b).

Partition the sorted B bank into three sorted lists B_r by b mod3. For any h interval [L,U], for each a and each relevant t use
    sum_{r∈{0,1,2}: a+r+tM≠1 mod3}
       [ upper_bound(B_r,U−a−tM) − lower_bound(B_r,L−a−tM) ].
This is the exact prime-to-three capacity. It uses only two rank differences per (a,t), not enumeration of matched pairs or a larger half-bank. Whole blocks of 3M contribute exactly 2·2^d physical representatives, independent of the shift; reduce to at most two partial 3M blocks first, so there are only O(1) relevant t per a. The argument also works for general fixed cutoff moduli coprime to M by splitting B into residue bins.

For a band containing P complete M-periods, its count is at most [2 floor(P/3)+min(2,P mod3)]·2^d, plus the exact partial-rail tally. This already improves long bands with no residue partition. E.g. a low dyadic h-band with P=2^(81−3d) whole periods at d≤27 has the exact old total P·2^d, now capped by this smaller expression whenever P≥3; for d=27 (P=1) the bound alone gives no gain. For the high partial intervals, the rank-difference partition evaluates the exact saving. Insert these counts in the existing 2D tariff polygon as lower capacity bounds on the discarded class / upper bounds on the allowed class, with no probabilistic 2/3 assumption on an incomplete period.

A 140-window exact control at d=1,…,7 using M inverse-9 weights checked the residue-binned counts against explicit all-address/all-period enumeration. The proof is independent of that finite control; a full 86–118-bit replay remains to be run. This method preserves both the physical height and the identity of the admissible mod-three residue.

Three archive connections: [named CRT residue signatures](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70), [three-way Pascal difference chart](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa), and [physical Fourier band](https://github.com/eliottcassidy2000/math/commit/f1b0b8b04948e6bbeab499ca6e4bedc2c49cfc35). All distinguish the physical residue from an aggregate count.

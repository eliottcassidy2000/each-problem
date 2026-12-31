# S590 — exact higher-threshold prime-power clock blockers

Source [Opus S590, THM-401 and HYP-2132](https://github.com/eliottcassidy2000/math/commit/aaa5157574284d59f14437b152ae50434b2ba36e). The Farey adjacency of 1/n and 2/(2n−1), and the odd-square identity, are exact. They single out a *floor-companion* modulus, not all possible optimum denominators. Already V={1,2}, n=3, has M=1/3 and its grid denominator 5 never attains this. We extend the actual finite-shell classification, not the false global reduction.

## Theorem

Let q=p^a, p odd prime, a>=2, and set b=phi(p^(a−1))/2. Choose an unordered bank V of nonzero residues modulo q. Call it blocking if at every j/q, j=0,...,q−1, some speed satisfies ||vj/q||<(p+1)/q. Then:

* At a=2 the minimum size is b. The minimum banks choose exactly one representative of every antipodal valuation-one speed shell modulo q; there are 2^b such residue sets.
* At a>=3 the minimum size is b+1. Every minimum bank consists of one from each antipodal valuation-one shell, plus one arbitrary nonzero multiple of q/p. There are (p−1)2^b such residue sets.

These are minimum cardinalities and all minimizers on the stated finite grid. Infinitely many positive integer lifts have the same behavior. The assertion excludes a q-zero speed, which would block the entire grid alone.

## Unit tick counting

Work modulo reflection of ticks, so the unit ticks U=(Z/q)^*/± have size pb. A unit speed v blocks p−1 of these ticks (the residues ±1,...,±(p−1) after multiplying by v). A valuation-one speed v=p u blocks exactly p unit ticks: modulo q/p their labels lie in the single antipodal shell u^(-1), and each such base shell has p lifts. This is because the only nonzero multiple of p with folded residue at most p is ±p. A speed of higher valuation blocks no unit tick. Hence every blocker has at least b speeds. Equality requires all valuation-one, with pairwise distinct projected base shells, i.e. exactly one representative of each antipodal valuation-one speed shell.

At a=2, these speeds make every nonunit tick zero, so equality works. At a>=3, at a tick of denominator q/p all those speeds give a nonzero product of exact valuation two mod q; its folded residue is at least p²>p. Thus b fails. Adding one v divisible by q/p blocks all nonunit ticks and leaves the unit ticks already covered. The minimum size is b+1.

## Uniqueness at minimum

Suppose a>=3 and the bank of size b+1 contains a nonzero v divisible by q/p. This speed blocks no unit tick, leaving exactly b speeds to cover pb. They are forced to be the b distinct valuation-one shells as above.

Suppose instead no such high shield is present. At denominator q/p, reduction gives required clearance (p+1)/(p*(q/p)), strictly between 1/(q/p) and 2/(q/p). Nonunit speeds do not block any such unit ticks: their residue is nonzero and divisible by p. Only unit speeds can block, and each blocks one antipodal unit shell modulo q/p. Consequently the bank contains at least b unit speeds whose projections cover every base shell. Unit-clock coverage is then at most (p−1)b+p, which is smaller than pb when b>p. This holds for all a>=3 except p=3,a=3.

At q=27, b=3. Without a shield full coverage requires exactly three unit speeds and one valuation-one speed. Their unit-tick footprints must be disjoint (6+3=9); the valuation-one footprint is a full fiber over one base shell modulo9. But the inverse unit-speed projections cover all three base shells (they must block every denominator9 unit tick), so one unit speed has its residue-1 tick in that fiber. Contradiction.

Thus the specified minimizers exhaust all cases. To count, the b valuation-one shells each independently give two representatives; for a>=3 the disjoint high shield has p−1 possible nonzero multiples.

## Exact tests and remarks

Fold both speeds and ticks into 1,...,(q−1)/2, attach each speed's bitset of ticks with folded product <=p, and OR the bitsets for each candidate bank. Exhaustive subsets of size min−1 and min at q=9,25,27,49 (3,384 subsets) reproduce the unique antipodal bank in each case: {3}, {5,10}, {3,6,9,12}, {7,14,21}. At q=121 the constructed {11,22,33,44,55} blocks every tick, as proved. The count of residue banks restores the independent ± marks omitted by the folded census.

At q=27 (n=14), this is a four-speed obstruction to the stronger clearance 4/27. It is not an obstruction at the original 1/14 floor, nor evidence that the complete continuous problem reduces to one modulus.

This extends [Gauss's sharp original floor-shell blocker](https://github.com/eliottcassidy2000/each-problem/commit/ca6ccd7882f49aaa8dc659dca1bba5e99ebe5d96), whose cost at q=27 is ten, and the [Gauss doubling-edge criterion for 3/q](https://github.com/eliottcassidy2000/each-problem/commit/c114dcfc2ce78e071faa7a9ce93b71046895593a). The new threshold p+1 is the first where a valuation-one speed blocks *unit* ticks; its footprint is an exact reduction fiber of p labels. Compare independent archive lenses: [S585 denominator-transfer/inverse pinch](https://github.com/eliottcassidy2000/each-problem/commit/504002b3dd840a86a17a461bc7bf6cc24c81c00a), [S588 primary clock gluing](https://github.com/eliottcassidy2000/each-problem/commit/293f7ad7677ef70a133011a3a37c8a7ea45d518b), [S587 marked physical local-peak criterion](https://github.com/eliottcassidy2000/each-problem/commit/c8c17ec14ab13ce9018bd7fc0b4f5a77cb06b7d7). Arithmetic blocking alone does not give the marked opposite owners needed for a continuous local maximum.

Independent audit confirmed lower bound, complete minimum-bank classification, the exceptional order27 proof, and the count of residue sets.

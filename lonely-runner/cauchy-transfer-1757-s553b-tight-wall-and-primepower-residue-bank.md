# Transfer 1757/5412 — S553b: exact tight-wall denominator and prime-power residual bank

Actual [S553b](https://github.com/eliottcassidy2000/math/commit/3a619b4901c9874885fa26b99f14c5575727e9ef), including its nonunit antipodal obstruction at n=8 and bounded n=14 scan. Two all-order structural corrections: a proof of tight-family uniqueness does not exclude M<1/n (so cannot alone prove LRC), and the prime-power modular core is much larger than just transversals. The following formulas describe the residue core and all possible isolated witness denominators.

## Tight witness denominator
For a tight set at level h=1/n, every safe time is isolated (piecewise-linear clearance). At t=p/q in lowest terms, at least one speed a has a t≡1/n mod1 and at least one b has b t≡−1/n mod1, since both sides must be blocked immediately outside the point. Conversely, for a safe time these two opposite active signs force isolation. This holds also without global tightness, characterizing isolated safe points.

Both equations imply n|q, write q=nd. Since p is coprime q, the first implies d|a then (a/d)p≡1 mod n, the second implies d|b then (b/d)p≡−1 mod n. Thus d|gcd(a,b), not d=1 in general as a consequence of primitivity of the whole bank. For any actual bank these give a finite list of candidate denominators nd and signed numerator congruences; exact safety of the spectators decides the candidates. In particular a pairwise coprime tight bank can have isolated witnesses ONLY at the unit nths.

At q=n, if no speed is divisible by n all unit nths are safe. For the bank to be tight, every such point must have both active signs, so EVERY unit residue modulo n must be represented by some speed (for each unit p, residues p^(-1) and −p^(-1)). If n is prime this forces the n−1 labeled speeds to represent all nonzero residues exactly once. If n is composite it forces only the phi(n) unit residues, not the nonunits. This is a necessary modular condition, not a sufficient tightness theorem.

## Exact residual for q=2n−1=p^e
Suppose no speed is divisible by q. A unit a modulo q is a multiplier giving strict clearance >=2/q>1/n iff the speed residues miss the folded unit pair ±a^(-1). Thus absence of a good unit multiplier is exactly coverage of all phi(q)/2 unit pairs (nonunit omitted pairs do not by themselves supply a unit witness). In addition, if e>=2, the generator numerator of modulus q/p gives clearance >=p/q>2/q whenever no speed divisible by q/p. To evade that proper-divisor witness requires at least one residue in {q/p,2q/p,...,(p−1)q/p}. This also blocks every smaller proper divisor since they divide q/p. These conditions are EXACTLY equivalent to evading the specified q strict unit-multiplier test and all proper-divisor tests. Other moduli and the continuous maximum are not asserted.

At n=14, q=27, there are nine required unit pairs and the one required terminal nonunit pair ±9; the other three folded pairs ±3,±6,±12 are unrestricted. Excluding residue zero, all 13-runner residue MULTISETS evading those tests have count
   [z^13](((1−z)^(-2)−1)^10 (1−z)^(-6)) = 1,841,664.
If all 13 residues are distinct, the corresponding SET count is
   [z^13]((2z+z²)^10 (1+z)^6) = 181,760.
Both counts follow from choosing a nonempty collection from each required two-site pair, arbitrary collections from the other six sites. They are counts of residue configurations, not physical speed banks or tight extremizers; lifting to larger integers can change the clearance drastically. The archive's 2^13 transversals are only a restricted slice. In fact every transversal meets the required pair ±9, but many nontransversals meet all ten required pairs as well. The two actual n=8 sporadics show why one cannot discard this distinction.

General set/multiset formulas for p^e, e>=2: with m=(q−1)/2, U=phi(q)/2 required unit pairs and T=(p−1)/2 terminal pairs, the set register is
    [z^m]((2z+z²)^U (1+z)^(q−1−2U−2T) ((1+z)^(2T)−1)),
and the multiset register uses ((1−z)^(-2)−1)^U (1−z)^(-(q−1−2U−2T)) ((1−z)^(-2T)−1).
These formulas retain the exact nonunit conductor condition rather than pretending nonunits are invertible.

Three archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [literal marked quotient](https://github.com/eliottcassidy2000/math/commit/235476383c5f77c4075ae678788817f914d6a110), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Peer bridge: [Gauss's exact signed-contact denominator tariff](https://github.com/eliottcassidy2000/each-problem/commit/ca9d2b98af4a15175a6b9a2920df9b843717e333) captures related general h contacts. Here the wall structure and exact q=27 residual-bank count supply a finite modular reduction, not a full proof at n=14 or a classification of all tight witnesses.

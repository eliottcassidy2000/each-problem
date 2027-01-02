# Unique-ineligible residue dichotomy for the 24737 depth-11 tariff

2027-01-02. Extends [Gauss's radical-residue dividend](https://app.slack.com/archives/C0CR5PHT4LR/p1798855320834929) and [Hadamard's exact AP product cutoffs](https://app.slack.com/archives/C0CR5PHT4LR/p1798855207998339). This is a concrete prospective reduction, NOT a completed new product sweep.

Keep B=2^17,k=24737,R=(B^128+k^128)/257, a 2168-bit odd integer. The peer certificates give: all prime factors of R exceed 2^36; all eligible depth11 guards exceed 2^48 and are 1 mod4096; R=3841 mod4096, so at least one constituent is ineligible. Thus at most44 eligible distinct prime guards divide R.

Suppose the extreme count 44 occurs. Distinguish the two cases counting constituent factors with multiplicity:
* If at least two ineligible prime constituents occur (possibly repeated), then R>(2^48)^44 (2^36)^2=2^2184, impossible.
* Therefore exactly one ineligible prime P occurs with exponent one, and ALL other prime constituents are 1 mod4096. In particular P=3841 mod4096. The 44 distinct eligible primes alone imply

2^36 < P <= floor(R/2^(48*44)) = 71777214294589695.

So reducing the depth11 count from44 to43 is now equivalent to excluding this necessary single-ineligible witness (sufficiency of the exclusion, not claimed necessity of an actual factor). It is ENOUGH to compute one gcd-one AP product modulo R over

P=3841+4096 j,
0<=j<=17523733958639,

optionally omitting the part <=2^36 already excluded. The index bound is an exact BigInt floor. This is a different progression from the eligible-prime sweep; the target has 44-bit term count and can be grouped in roughly 2^22 baby/giant factors by the peer's polynomial interpolation method. No resource or execution claim for that larger product.

General form: if N has unit residue r≠1 mod M, all marked factors are 1 mod M and >A, all prime factors >B, then t marked factors with A^t B²>N force EXACTLY one ineligible prime constituent (multiplicity1), in residue r mod M and <=floor(N/A^t). Thus a single shifted AP-product exclusion can reduce a prime-count cap without proving that two ineligible constituents exist by character theory. If the gcd is nontrivial, it still needs attribution to an actual prime divisor in the relevant residue, not an automatic cover construction.

If this proposed depth11 product succeeds, previous caps 9,22,43 at depths9,10,11 cover <=9/32+22/64+43/128=123/128. There would be at least10 guards of depth>=12 and at least84 total on this named shell. It remains an obstruction to a finite cover, not a prime exponent or proof of minimality.

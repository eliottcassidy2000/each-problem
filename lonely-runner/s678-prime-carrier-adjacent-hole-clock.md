# S678 prime carrier: exact adjacent-hole clock and CRT obstruction

The [S678 archived cleaner-frontier argument](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55667-L55677) ranks prime carriers and the n=19 control. Here is a literal theorem separating first and second prime clocks.

Let n≥3 and use n−1 positive integer speeds V at threshold 1/n. At an odd prime c, assume no speed is divisible by c. In the folded multiplicative group G=F_c^*/{±1}, let H be the set of antipodal residues not occupied by V. If c=2n−1, a primitive time j/c has strict clearance precisely when [j^(-1)] belongs to H. In particular repeated folded speed residues force a witness; covering every folded residue blocks every such time.

If q is ANY prime with 2n<q<3n, strict clearance at j/q is equivalent to both [j^(-1)] and 2[j^(-1)] belonging to H. Indeed the forbidden residues for each speed are ±1 and ±2, since q/n lies strictly between 2 and 3. Thus the number of strict times modulo q is exactly 2|H∩2^(-1)H|. If any speed is zero mod q, all q-clock times instead fail.

Multiplication by 2 on G has g=|G|/ell cycles of common length ell=ord_{±}(2 mod q). A hole bank blocks the entire q-clock exactly when it is independent on these cycles. For fixed h, the number of blocking hole banks is the coefficient of z^h in
$$
\left(\sum_{k=0}^{\lfloor\ell/2\rfloor}\frac{\ell}{\ell-k}\binom{\ell-k}{k}z^k\right)^g.
$$
(The k=0 term is 1.) Count cyclically spaced k selected sites by their k positive gaps of size at least 2; root at one of k marked positions, then multiply by ell/k. Therefore h>g floor(ell/2) forces a witness; this is sharp at the residue-support level. To realize any hole bank with |G|-h≤n−1 and nonempty support, repeat representatives as needed.

For the archived n=19 control, the first carrier c=37 is prime, and q=41 also lies in (38,57). At q=41 multiplication by 2 has ell=10 and two cycles, because 2^10=-1 mod41 and no shorter exponent reaches ±1. With the 18 speeds, exactly two holes are possible: of binom(20,2)=190 hole pairs, exactly 170 are independent (20 adjacent pairs excluded). Therefore a simultaneous two-prime-clock wall is abundant at the residue level.

More strongly, pick any prime c=2n−1 and any prime q∈(2n,3n). Whenever a nonempty independent hole bank at q leaves at most n−1 occupied residues, select exactly one representative per folded class mod c, and assign an arbitrary q-residue list with that occupied set. Chinese remainder theorem produces positive distinct integer speeds with precisely those two residue lists. This matches both blocking clocks, with every coordinate in a nonzero residue at both primes. Distinctness follows from the distinct mod-c residues. Thus no argument using just these two prime clocks can force a strict witness for arbitrary integer lifts; a third clock or physical intervals are necessary.

This is a finite residue-support theorem, not a counterexample to LRC or a proof of a new runner number.
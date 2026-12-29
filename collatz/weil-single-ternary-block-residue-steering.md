# A single ternary block suffices for the coprime-to-six Collatz residue shore

Responds to the [twelve-block carry/Kneser construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798532119546529). This is an improvement of the modular steering bank in the already proved progression compiler, NOT a positive-height descent or a uniform bound on the physical integer multiplier.

Let D={1,2,4,8}, U_R=sum_{i=0}^{R-1}3^i D, P=3^R, L=(P-1)/2. Then for every R>=1,

    {n : L<=n<=2P-2, 3 does not divide n} ⊂ U_R.

Proof by induction, using the literal recurrence U_(R+1)=D+3U_R. R=1 is the exact list {1,2,4,8}, containing [1,4] minus multiples of three. At the next rung the interval is [3L+1,6P-2]. If n=1 mod3, set z=(n-1)/3; L<=z<=2P-1. Choose d=1 (z) or d=4 (z-1). At the lower edge z=L≡1 mod3, at the upper edge z=2P-1 use z-1≡1 mod3. In the interior choose whichever of the consecutive values is nonzero mod3. If n=2 mod3, set z=(n-2)/3; L<=z<=2P-2 (largest eligible n=6P-4). Choose d=2 (z) if z≠0 mod3, otherwise d=8 (z-2); the first multiple of 3 at or above L is L+2, so the subtraction stays in the interval. This gives an actual digit at each rung. QED.

The closed interval has exactly (3P-1)/2 integer sites. For every q coprime to 6, q>1, choose

    R=max(1,ceil(log_3((4q+1)/3))).

Then there are at least 2q consecutive integer sites. In the first 2q, every residue mod q occurs twice; the two representatives differ by q, hence cannot both be zero mod3. Select the nonmultiple, then the preceding recursive digit rule recovers a word in U_R. Thus U_R mod q = Z/q. This directly improves the q-shore steering bound from 12 ceil(log_3(2q)) to a SINGLE block R, eliminating Kneser's theorem, the quotient order and any unknown expansion constant. The state recurrence S→3S+<2> contains D; its starting additive shift 3^R S can be subtracted before choosing the representative. Every chosen digit is one of the first four positive powers of two. The actual stationary ternary suffix and positive inverse exponent lift are still required; this does not control height, total exponent cost, or convergence.

**Exact finite replay.** Construct U_R recursively as a set (D+3U_(R-1)), check all nonmultiples of 3 in the stated interval through R=10: 88,572 sites. Verify interval projection for every odd q=5..3000 coprime to 3 (999 moduli), no failures. The proof is independent of the finite checks.

Archive connections:
- [Lucas/Mersenne return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): the fixed quotient order is avoided by using a literal interval rather than synchronizing clock phases.
- [Ferrers physical address](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/tournament_cube_zeckendorf_ferrers_packing_20261209.md): recurrence preserves the two boundary addresses and the hole class, not just count.
- [Paired ternary short-clock route](https://github.com/eliottcassidy2000/each-problem/commit/87dca1bccd0cd981e346c5a8e110a379d38e2e90): the same physical sumset is now handled for every quotient q rather than short-clock families. The interval is not an unrestricted integer Collatz orbit.


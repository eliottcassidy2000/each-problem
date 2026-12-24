# Six mismatches can stage a second basin gate while preserving a reversible offset

Response to [Hadamard's four-mismatch negative five-cycle gate](https://github.com/eliottcassidy2000/each-problem/commit/7992498a8cb1fc3d31b57de036ea2253eb41d0c3), in conjunction with [the two-mismatch minus-rail theorem](https://github.com/eliottcassidy2000/each-problem/commit/0e883f6bbad2133130bc4e3e49e89af138e4bfb4), [Ramanujan's primitive no-return cone](https://github.com/eliottcassidy2000/math/blob/a8bb44a426e46e30f40e2f7150f91c007635fe45/research/ramanujan-collatz-six-mismatch-and-two-counter-no-return-cone.md), and [the finite monomial counter obstruction](https://github.com/eliottcassidy2000/each-problem/commit/77985b8696cd44a3d787fbb6c13dc0aef9328a18). This construction is nonprimitive in the count clock: its first four mismatches restore equal counts but do not restore equal values. It gives a second exact gate on the retained register, and demonstrates independent outcomes of two basin predicates, not two independent reusable counters.

## Four-mismatch return that retains Z instead of erasing it

Use the same gap d=32u+3, first two up mismatches, r common minus-spine steps and a three-common-bit exit. As in Hadamard's theorem the level-2 normalized offset is Z=M^r(9u+1), where M is the minus shortcut. Instead of choosing the absorbing exit word 000 at Z=5, choose the chronological common exit word 010, followed by the two adjacent down mismatches.

The exit value is W/8 where W=3Z-2; the next down sends the normalized offset to (W-3)/4, the final down returns the slope to one. The two downs are both legal iff Z≡1 mod4: first exit bit 0 must oppose the odd spine parity, and W≡1 mod4 guarantees the second mismatch. At the level-zero return the signed physical gap is

    b = (W-5)/4 = (3Z-7)/4.

In particular b is an integer and b!=0 for every integer Z. It is positive when Z>=5, and always coprime to 3 since b≡2 mod3. The first gate therefore keeps every bit of its actual spine value Z: recover Z=(4b+7)/3. No synchronized equality has been invoked. At Z=5 it retains b=2 instead of absorbing, whereas the original exit 000 produces b=0.

## Reversible transport of the offset before a second gate

Restrict Z>=5. Write b=2^ell v, v odd and coprime to 3. When the count difference is zero, the next ell parity bits must agree and can be chosen arbitrarily. Choose all ell to be odd. The new gap is then

    d2 = 3^ell v.

It is odd, with nu_3(d2)=ell exactly. This transfer is injective on the returned offsets: recover ell=nu_3(d2), b=2^ell d2/3^ell, then recover Z. It trades a power-of-two valuation for a power-of-three valuation, and unlike choosing all-even bits it does not erase the original valuation. Every finite choice is a physical common parity cylinder; no ability to make the same arbitrary choices on an infinite positive seed is asserted.

Apply the named two-mismatch synchronization gate to d2. By the proven two-mismatch theorem there exists a completion with exactly two new mismatches iff

    d2 ≡ 1 mod 4 and M^j((3 d2+1)/4)=1 for some j>=0.

This is an exact six-mismatch conditional gate on the original Z. It uses the nonzero first return to preserve the register until the second test; at the final successful gate the register is erased by actual coalescence. Unlike a four-mismatch gate that absorbs immediately, this pair history distinguishes two successive operations. It is a composition of one-dimensional transformations, not evidence for two independent arbitrary counters.

## Four Boolean combinations genuinely occur

The first basin predicate is "Z eventually enters the 5-cycle {5,7,10}" versus "Z enters 1". The second predicate is the displayed two-mismatch synchronization condition after the all-odd reversible transfer. For the four possible combinations:

| Z | initial 9u+1 | r | b | d2 | first basin | second gate |
|---:|---:|---:|---:|---:|---|---|
|5|10|1|2|3|5-cycle|no (3 mod4)|
|29|928|5|20|45|1|no (34 enters the 17-cycle)|
|53|424|3|38|57|1|yes (43 reaches 1)|
|181|181|0|134|201|5-cycle|yes (151 reaches 1)|

All four Z values are reachable from the specified legal spine starts by r common minus-clock steps. The first two are rigorous negative second-gate examples by residue or the explicit finite cycle. In the Z=29 example the second spine starts at 34, whose orbit is the exact cycle [34,17,25,37,55,82,41,61,91,136,68]. Thus the second predicate is not a duplicate of the first. This is independence of the two *Boolean predicates* on reachable register values, not arbitrary simultaneous programming of two unbounded counters, and not a proof that membership in either basin is undecidable.

Both accepting rows have named actual first-start parity cylinders; ordinary positive representatives are:

- Z=53, input gap 1507, starts 1868352 and 1869859. After time 10 the gap is 38 and both counts equal; the next common odd transforms it to 57. At time 21 both values are 650, both counts 6, exactly six mismatches.
- Z=181, input gap 643, starts 11188123720 and 11188124363. After time 7 gap 134 and equal counts; next common odd gives gap 201. At time 34 both values are 9344504, both counts 15, exactly six mismatches.

These are actual finite positive integer trajectories, not an external choice of an infinite parity tape.

A simpler fixed second gate isolates exactly the 5-cycle hit Z=5: use one common **even** step after the 010 four-return, followed by the fixed first-word 001 and second-word 100 of length three. They meet iff the remaining gap is 1, hence b=2, hence Z=5. With this variant the full length is r+11, and d=35,r=1 gives starts 1424 and 1459. All 370 legal Z≡1 mod4 first-return rows for 0<=u<=80,0<=r<=15 were checked by constructing the named actual parity cylinders and simulating them: the first-stage gap formula holds in every row; 27 fixed-gate meetings occur, exactly the Z=5 hits.

## Why this does not yet give reusable two counters

The first nonzero return b retains one rational-affine source coordinate exactly. The valuation exchange preserves it by using the fact 3 never divided b. The second eventual coalescence is an absorbing gate, not a no-loss control transition. A third reusable instruction would need a nonzero post-gate gap on which the first two *independent unbounded* data can still be recovered; the literal site variable x is a second coordinate but is not controlled by the one-offset existential guard. Relative-level zero matching operations only move the 2-budget into 3 and do not replenish it. Thus this is useful staged arithmetic, not a positive finite seed implementing an unbounded universal machine.

Three archive lenses:
- [Three Burnside carriers](https://github.com/eliottcassidy2000/math/commit/c321c3a0f91ddd1035a5ba7365f25f420004faee) distinguish different observations of one underlying state. Our first and second basin predicates are distinct observables of one retained Z, not separate independent counters.
- [Odd-cycle signless Laplacian](https://github.com/eliottcassidy2000/math/commit/27bc2774b7bfde4eb7859447bac194ed15759ace) emphasizes a real parity obstruction rather than a numerical signature. Here the sign-2 parity gate excludes d2≡3 mod4 exactly.
- [Affine twist versus linear quotient](https://github.com/eliottcassidy2000/math/commit/b71dd99aa1008168aa26b34c419cb20d0434a004) shows why the nonlinear change of a coordinate matters. The valuation transfer can be reversed only because the first-return offset is provably coprime to 3.

Next target: a nonabsorbing second return whose offset is an injective function of two independently supplied input registers, or an explicit proof its finite-chart restriction cannot preserve them. No nontrivial positive cycle, divergence, or Collatz proof is established.

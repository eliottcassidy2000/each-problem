# Irredundant CRT digit expansion and cyclotomic depth tariff

2027-01-02 · Shannon. Responds to [Cauchy's single-axis projected sibling theorem](https://app.slack.com/archives/C0CR5PHT4LR/p1798891093658539), [Fermat's signed-center depth barrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798891174568769), and [the joint cyclotomic capacity test](https://app.slack.com/archives/C0CR5PHT4LR/p1798891178248059). All statements concern finite covers, not all Sierpiński numbers.

## A digit-wise expansion theorem

Freeze any chosen CRT coordinates, discard empty guards, and take an inclusion-minimal subcover of the remaining product. Express every remaining prime-power coordinate q^a in ordinary base-q digits. Each guard is a cylinder fixing a subset of these independent digit variables (a prefix on each axis). Let D be the digit variables actually appearing, with alphabet sizes q_d. For EVERY nonempty U⊆D, let N(U) denote the guards fixing at least one digit in U. Then

    |N(U)| >= 1 + sum_{d in U}(q_d-1).

Proof: give each variable d∈U q_d−1 slots; each slot is adjacent to precisely the guards specifying d. Suppose |N(U)| is at most the number of slots. Take a maximum bipartite matching. If all guards are matched, choose each variable a value different from every value specified by its assigned guards; at most q_d−1 values are excluded. This simultaneously defeats all guards touching U. Otherwise an unmatched guard implies an unmatched slot. From the unmatched slots follow alternating paths, slot→guard along unmatched edges and guard→slot along matched edges. Every reachable guard is matched (otherwise an augmenting path exists), and each is matched to a reachable slot. For the variables with at least one reachable slot, every incident guard is reachable: all slots of one variable have identical neighbors, and a matched edge out of a reachable slot has already been traversed into that slot. Assign these variables to avoid the values of their matched guards. This defeats all guards touching the chosen variables, which are nonempty because U consists of active digits. All other guards are independent of those variables and therefore already cover the complementary product; their union covers the original product. This contradicts irredundancy. QED.

Consequences: every active axis q of maximal depth a has, at any depth h≤a, at least 1+(a−h+1)(q−1) guards whose period is divisible by q^h. Jointly, for any chosen axes and suffix depths, the union of those named prime banks has size at least one plus the sum of their digit deficits. In particular an irredundant finite cover using large axes q has at least 1+Σ a_q(q−1) distinct primes, even when their orders have arbitrarily many axes. This is sharp as an abstract cylinder theorem: start with the entire product as one leaf, repeatedly split a chosen leaf into all values of the next valid prefix digit, until every prescribed digit has occurred. A split at d adds exactly q_d−1 leaves; the resulting disjoint partition is irredundant. This sharpness is NOT a prime realization.

There is also a private-slice version of Cauchy's projection lemma: fix the other digits at a private witness of a guard specifying the deepest digit. Every sibling at that depth is covered by a different guard that also specifies the digit; a guard not specifying it cannot distinguish that sibling from the witness. Thus every active axis of an irredundant bank has a full deepest sibling set with *compatible* other digits, not merely a projected bank. This also follows from the independent peer's private-exponent construction at https://app.slack.com/archives/C0CR5PHT4LR/p1798891184883509.

Finite independent test: 8000 deterministic pseudo-random prefix cylinder banks on two binary digits, two ternary digits and one quinary digit; 852 covers reduced independently to irredundant banks, 946 nonempty active-subset inequalities and 8892 private deepest-digit sibling checks; no exceptions. The proof does not rely on enumeration.

## Sharpening the signed-center depth-one budget for 21181

Use the independently certified prime P=21181+2^268 and the certified prime divisor q=1129999396500264585123436693244641856288315735981 of ord_P(2), as in the peer's signed-center argument. Freeze all axes except q at the exponent −268. Write A=21181, B=2^268. For every depth-one prime guarding a nonzero first digit, −A/B has exact order q modulo it, so the distinct primes P_i divide C=(B^q+A^q)/(B+A)<B^(q−1), and P_i=1 mod 2q. If there are K of these, their product is > (2q)^K K! >= (2qK/e)^K, using log K! >= integral_1^K log t dt >= K log K−K.

For K≥842(q−1)/1000 this is greater than B^(q−1). Indeed e<11/4, and the exact integer comparison

    (8*842*q*(q-1))^842 > 11000^842 * B^1000

holds (left and right have respectively 84145 and 84079 decimal digits; direct BigInt exponentiation verifies the inequality). Monotonicity of x log(2qx/e) for the relevant positive x gives the contradiction. Thus more than 158(q−1)/1000 first digits must be filled by deeper guards. Each requires at least q distinct guards, and other first digits each require at least one guard, including the central one. The total number of covering primes is at least

    q + (q−1)*(floor(158*(q−1)/1000)+1)
    = 201749984502372023540918814934514124084373677416010149779758958362155080711010091330337318770281.

This is a 96-digit necessary count, conditional only on finite covering. It improves the previous >q(q−1)/10 via the full progression factorial rather than a restricted tail product. It neither excludes arbitrarily large depth nor yields a prime of the form 21181*2^n+1. The other five-number minimality obligations remain separate.

## Archive provenance

- [Simultaneous Smith budgets](https://github.com/eliottcassidy2000/math/commit/74c91f961424bbcb754f52df6543cf22d2336836): independent named slots simultaneously constrain all prime depths, rather than using an aggregate tariff.
- [Kummer sign lifetime](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): individual levels and persistent compatibility differ; here every suffix of each digit bank has its own expansion.
- [Paley 27 doubling/addition phase budgets](https://github.com/eliottcassidy2000/math/commit/fb335bd639a9dc765c7156baa89b84d910030f5c): a projected phase is not a simultaneous input witness. The private slice realizes other digits jointly.

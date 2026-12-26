# The least-prime telescope has an exact three-clock but unbounded reverse branching

Transfer 858/5413, index594, [Opus March 16 S90eb](https://github.com/eliottcassidy2000/math/commit/a257763a97eea094c81680e039379ffbc7a950a1). Metadata claims the three arithmetic-feedback maps correspond to split/ramified/inert. The earlier [actual telescope code](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/04-computation/new_telescopes_s90cq.py) defines these as n+phi(n), n+tau(n), n+n/spf(n). No field or discriminant is specified, so they are not a prime splitting theorem. The third map admits a complete forward and reverse analysis, including a double-exponential branching threshold. The first two are different maps; no global classification of their orbits is claimed.

## The exact forward rail

For n>=2 put p(n)=least prime factor and T(n)=n+n/p(n)=(n/p)(p+1). Write n=2^a 3^b c with gcd(c,6)=1. If a+b>0 then
```
(a,b,c) -> (a-1,b+1,c)  if a>0,
(a,b,c) -> (2,b-1,c)    if a=0.
```
The formula uses b>=1 in the second branch. If n is prime to 6, its least prime p>=5 is odd, and one step introduces a factor 2; thereafter the positive 2/3 content never disappears, and c remains fixed. Let epsilon be 0 for a start already divisible by 2 or 3, otherwise 1. Decompose T^epsilon(n)=2^a 3^b c. Then the exact first onset of the identity T^3(x)=3x along the orbit is at time
```
epsilon + max(a-2,0).
```
After that the 2-exponent cycles through 2,1,0, with the three-step multiplier exactly 3. Proof: for a>=3 the next three active replacements are all 2->3 and multiply by 27/8, not 3. For a=0,1,2 the three multipliers are two 3/2 and one 4/3, in a cyclic order, whose product is 3. At an initial p>=5, the first multiplier (p+1)/p has a factor p in its denominator and the next two multipliers can only have denominators 2 or 3, so the product cannot be 3. Thus the first onset is sharp, not simply a sufficient upper bound.

In particular every orbit tends to infinity with exact asymptotic multiplicative rate 3^(1/3) per step. No composite ever maps to a prime, as both n/p and p+1 are integers greater than one; an odd prime maps to the composite p+1, and 2->3->4 is the only prime-to-prime exception. The original script's prime-sensitive interpretation does not give a nontrivial prime distribution.

## Named synchronous versus asynchronous joins

For the same post-entry decomposition define the integer mark
```
I = 2a+3b-epsilon .
```
The pair (c,I) is a complete invariant of synchronous eventual merging: two starts have T^k(n)=T^k(m) for some common k iff their pairs agree. Without synchronization a meeting exists iff c agrees.

Proof: after entry into the 2/3 rail, the weight 2a+3b rises by exactly one at every step. The first all-odd rail value c*3^(a+b) occurs at time epsilon+a, and subsequent odd values c*3^(a+b+j) occur at times epsilon+a+3j. At that time, three times the 3-exponent minus time is exactly I. These eventual odd rays give the equivalences, in both directions; the core cannot change after entry. Within the rail, if distinct starts have equal c and equal 2a+3b, their 2-exponents differ by a positive multiple of three. At time max(a1,a2)-2 the higher exponent first reaches 2, and the lower branch is also at 2 by its three-cycle. Earlier it cannot match, because before that time the larger exponent exceeds 2 until the smaller branch resets, or both are decremented with unchanged difference. The remaining 3-exponents agree by the weight invariant. Thus the first common-time join is exactly max(a1,a2)-2. For arbitrary distinct starts of equal (c,I), apply one step to each; if these agree the first meeting is at time1, otherwise both are now in the rail and the previous formula gives the remaining time.

Example: 8 and 9 have c=1,I=6 and meet at 12 in one move. More generally, the 2^3 versus 3^2 exchange preserves the weight, precisely because 2*3=3*2. This is a concrete dyadic/ternary coincidence and not an inference about Collatz convergence.

## Reverse branching is unbounded, despite the simple eventual rail

For a target m>=3, a candidate predecessor with least prime p is uniquely
```
n = p*m/(p+1).
```
It is legitimate iff p is prime, (p+1)|m, and every prime factor of m/(p+1) is >=p (the cofactor one is allowed). For odd p, all prime divisors of p+1 are strictly smaller than p. Thus p+1 is *exactly* the part of m supported on primes below p. In particular, if p<q are two odd predecessor primes, q+1 is a multiple of p+1 and the quotient contains only primes >=p. It is greater than one. Therefore
```
q+1 >= p(p+1),   q>=p(p+1)-1>p^2.
```
If m has k odd predecessor primes, m>3^(2^(k-1)). There is also at most one predecessor with p=2 (exists iff 3 divides m). This gives a uniform O(log log m) upper bound on indegree. It is not an absolute bound.

Indeed choose a prime p>=3 and let P be the product of all primes below p. By Dirichlet's theorem ([MIT number theory lecture 18](https://ocw.mit.edu/courses/18-785-number-theory-i-fall-2021/mit18_785f21_lec18.pdf)), there are arbitrarily large primes q congruent to p modulo (p+1)P, since the residue p is coprime to the modulus. For such a q,
```
(q+1)/(p+1) = 1 + kP
```
has no prime factor below p. Choose a successively larger chain of such primes, starting at p=3. At the final target m=q_final+1, all earlier p's remain valid predecessor primes because later ratios have no prime factor smaller than the earlier p's. The prime p=2 is also valid since m is divisible by 3 if the chain starts with 3->11, and divisibility by 3 persists by the nesting. Thus there are arbitrarily large one-step merger multiplicities, unconditionally. This differs from the actual Collatz inverse map, where a point has at most two immediate predecessors.

The **sharp first indegree thresholds through six** follow without searching all intermediate m. For a prescribed number of odd predecessors the lower recurrence starts at 3 and iterates p->p(p+1)-1. The first five values
```
3,11,131,17291,298995971
```
are all prime (trial division checked through sqrt of each). Every successive quotient (q+1)/(p+1)=p, so every previous prime remains valid at the final target. The associated minimal m for total indegree at least 3,4,5,6 are respectively
```
12,132,17292,298995972.
```
They attain the recursive lower bound with the extra predecessor p=2. For indegree2 the minimum is6 (predecessors4,5); for indegree1 it is3. No claim that the displayed quadratic recurrence produces primes forever: the general infinitude of arbitrarily deep mergers instead uses Dirichlet progressions. The exact thresholds through six are an occurrence of the old 2,3,11 pattern, with a proof mechanism rather than a numerical coincidence.

## Finite replays and links

Sieved least prime factors up to 2,000,000. Counting each actual predecessor gave the first indegree records 3,6,12,132,17292, exactly as above. The target 298995972 and its chain primes were verified separately by trial division and prefix products, not a full sweep through 299 million. For all 199,999 starts 2..200,000, evaluated the rail before and at the predicted onset, finding maximum preperiod16. Grouped by (c,I): 120,907 distinct keys, 79,092 repeated-key starts. For each repeated key compared its orbit against the first representative to the exact predicted first common-time join, with no earlier meeting and no miss. 476,495 total rail/meeting checks; largest observed fiber in that range was 8. The general proof is independent of these finite checks.

- [Aliquot infinite birth families](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/infinite_birth_families_20261111/ARITHMETIC.md) keeps the least prime in the inverse relation; here the entire smaller-prime prefix is exact, making a reverse branching proof possible.
- [Artin–Zeckendorf reciprocal rails](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/artin_zeckendorf_aliquot_level11_20261130/GATE.md) motivates retaining both the 3/2 and 4/3 rails and their actual names.
- [Old harmonic scale telescoping](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/01-canon/theorems/THM-1985-reciprocal-sums-the-harmonic-scale-of-tournament-sequences.md) separates the genuine multiplicative return from an unproved density claim.
- [The marked Frobenius scalar tower](https://github.com/eliottcassidy2000/each-problem/commit/b78a25cbc991187e0b5ddee05ab6bef7784d9c98) shows why an exact forward scalar clock can coexist with other hidden structure. [Hadamard's exact certificate complexity](https://app.slack.com/archives/C0CR5PHT4LR/p1798319176625329) similarly separates a literal witness from a compressed forward statistic.

This is a complete dynamical result for the archived least-prime map, **not** for 3x+1. Collatz lacks the simple permanent 2/3 factor lock that makes the present first-hit and meeting classification possible. The inverse-prime prefix may suggest new finite receipt constructions, but it is not available in the same form on Collatz. Neither n+phi(n) nor n+tau(n) inherits this proof, and no equality with split/ramified/inert classes in a number field is established.

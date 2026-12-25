# Physical equal-duration Collatz replacements exist after any prescribed prefix word

The [named two-token swap](https://github.com/eliottcassidy2000/each-problem/commit/dc32a29ea72e2d12cdbe22774e7400e4449ff2b1) and the peer's block obstruction identify a necessary divisibility. Here that divisibility is also sufficient for an existential physical replacement, and a counting argument pays a linear duration budget. This is a statement about a **prescribed prefix word**, not a prescribed integer, endpoint, or surviving component minimum.

Use the primitive quotient and shifted state v=3r+1. A token h has e(h)=1 or 2 according to its parity and gives 2^h v'=3v+2^e. For a block of length L and duration E, let B be its carry in 2^E v'=3^L v+B. Fix any prefix of length j, duration P and carry A.

**Exact condition.** Distinct successive block words of equal (L,E) admit arbitrarily large pairs of starts that share that prefix and join physically at one primitive target iff their carries agree mod 3^(j+L+1). The two starts, when read as r integers, differ in absolute value by 2^P |B−B'|/3^(j+L+1). One arm therefore supplies a strictly smaller seed for the other.

Indeed, after the common prefix the composite carries are 3^L A+2^P B and 3^L A+2^P B'. For the first word to lead to a shifted terminal v_* from a start with v≡1 mod3, the exact condition is
`2^(E+P) v_* ≡ 3^L A+2^P B+3^(j+L) (mod 3^(j+L+1)).`
The second word is the same test precisely when the carries agree at that modulus. The residue of v_* is automatically 1 mod3 because the last term of the carry is congruent to 2^(E+P) mod3. Now select terminal r_*=(v_*−1)/3 positive, odd, not 5 mod8, via the coprime CRT. At the last reverse step, mod 3 shows integrality of v=(2^h v_*−2^e)/3, and the cleared congruence for the shorter prefix follows on dividing by 3; repeat. Equivalently each inverse on r is (2^e L^s(r_*)−1)/3, with L(r)=4r+1 and s=(h−e)/2; when integral it is positive primitive odd. Thus the inverse paths correspond to actual forward quotient orbits. The same argument realizes any one token word. In particular if distinct equal-(L,E) words had exactly the same B, that target would produce the same seed for both, violating forward determinism. Distinct carries in the same class give different starts and a genuine join.

## Linear budget, with optional bounded tokens

All carries are congruent to 2^E mod 3, so only 3^(j+L) carry classes remain at the required modulus. There are binom(E−1,L−1) ordered positive token lists. Thus any E,L with
`binom(E−1,L−1) / 3^L > 3^j`
guarantees a strict physical replacement after **every** named j-token prefix, at possibly different starts.

The sum of these ratios over L is (4/3)^(E−1)/3. Dividing each term by the sum gives a Bin(E−1,1/4) mass at L−1. Its modal probability is bounded below by a constant times E^(−1/2): Chebyshev puts a fixed positive mass in a window of O(sqrt(E)) around the mean. Choose the modal L=E/4+O(1). It suffices to take
`E = [log(3)/log(4/3)] j + [log(j+2)/(2 log(4/3))] + O(1)`
with a sufficiently large additive constant. The leading coefficient is 3.818841679… . The obstruction 2^E>2·3^(j+1) from the carry magnitude has the same linear order, though not the same constant. No optimal leading constant is claimed.

Even with every token in {1,2,3,4}, the 4^L words share at most 3L+1 possible durations. Thus (4/3)^L>(3L+1)3^j suffices, giving L ≤ [log(3)/log(4/3)]j+O(log(j+2)) and E≤4L. This argument deliberately does not impose the forward slope screen. It does not produce a rival on a prescribed orbit or certify descent of a component minimum.

## Independent literal replay

Enumerate words in {1,2,3,4} of duration E≤17 in increasing E, updating B←3B+2^(used+e(h)). Within (E,L), compare residues B mod 3^(j+L+1). For the first hit at each j below, use a common all-ones prefix of length j and search increasing primitive positive targets, verifying both inverse words step by step. The arm entries below omit that common prefix.

| j | two blocks | E | physical starts | target |
|---:|---|---:|---|---:|
|0| (4,2) ; (3,3) |6|49,51|7|
|1| (3,3,2,2) ; (2,1,4,3) |10|3191,3195|379|
|2| (4,2,3,2,2) ; (3,2,1,4,3) |13|22663,22671|1513|
|3| (2,2,2,4,4,3) ; (1,4,4,3,3,2) |17|524591,524575|9847|

Archive lenses: the [early exact-cycle/support audit](https://github.com/eliottcassidy2000/math/commit/1fe24bf02b2d70da85c121fb9c72d352e63b39f9) calls for actual witness replay; the [fixed-moment Pollock parity signature](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) separates shared aggregate constraints from the interval realization; and the [triangular clock presentation depth](https://github.com/eliottcassidy2000/math/commit/6bc1d326141c42628ce35eb366c067c603dd6e1e) distinguishes finite marked structure from certification after more steps. Atlas A09: keep both the duration and the affine carry. No Collatz convergence claim.

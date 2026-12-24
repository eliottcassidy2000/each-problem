# Literal ordinary-Collatz inverse first-hit language is context-free immune

24 December 2026. Pursues the user's computational-complexity direction, distinguishing a finite-state or pushdown obstruction from Turing completeness. Related [nonregular rounded return language](https://github.com/eliottcassidy2000/each-problem/commit/ec2194db20d440bd78d9aa27379452a3a90eaf1b) is a different auxiliary object; the present language uses ordinary shortcuts and actual positive integer ancestors, but existentially quantifies the target.

Define inverse symbols E(y)=2y and O(y)=(2y−1)/3, the latter legal when y≡2 mod3. Let L be the set of finite nonempty E/O words w with the following property: at arbitrarily large positive integer targets y the word is legal, all its proper nonempty prefixes stay at or above y, and its final ancestor is strictly below y.

## Exact physical/arithmetic characterization
For prefix length h and odd-inverse count J, write its ancestor as (2^h y−C)/3^J, with C≥0. The residue condition is exactly one congruence mod3^J: by induction, E introduces no new ternary digit; O adds a single invertible linear congruence on the free next digit. Equivalently terminal divisibility implies all intermediate odd divisions by clearing powers of3. Choosing large enough y in that progression ensures positivity of every state. For any fixed nonempty prefix 2^h≠3^J by unique factorization, so its comparison to y for all sufficiently large legal y is determined solely by the sign of 2^h−3^J. Therefore
w∈L iff for every proper prefix i, 3^(J_i)≤2^i, and at the final prefix, 3^J>2^h.
This is exactly the linear-multiplier first-shrink language, but stated through physically realizable ordinary-inverse first hits at arbitrarily large targets. It excludes first hits caused only by the affine intercept on bounded targets. It is not a property of any single fixed y.

Put α=log_3 2 (irrational). Every word in L has
0<J−αh≤1−α.
The right inequality is because the final step is odd and immediately before it J−1−α(h−1)≤0. There are arbitrarily long such words: take E^u O^v with v the least integer satisfying (3/2)^v>2^u; all proper prefixes have not crossed, and u can be arbitrarily large.

## Strong language obstruction
L is infinite but has **no infinite context-free sublanguage**. Suppose a context-free sublanguage K⊂L is infinite. Choose a word in K longer than its context-free pumping length. By the pumping lemma it has a decomposition allowing arbitrarily many repetitions of two substrings with total length Δh>0 and total O count ΔJ. The linear expression J−αh changes at each repetition by ΔJ−αΔh, which is nonzero since α is irrational. Arbitrarily many repetitions therefore leave the fixed bounded strip (0,1−α], contradicting K⊂L. This also follows from [Parikh's 1966 theorem](https://dl.acm.org/doi/10.1145/321356.321364), since no infinite semilinear set fits that irrational strip, but the direct pumping proof supplies the stronger sublanguage statement with minimal overhead.

The very same argument applies to first crossing a fixed shrinking factor R≥1: shift the strip by log_3 R, using strict multiplier crossing. The arbitrarily-large actual-root characterization at R=1 avoids equality complications at exact rational multipliers.

## What this does and does not say about computation
Membership in L is decidable with O(h) exact multiplications/comparisons of O(h)-bit integers 2^i and 3^J_i; e.g. straightforward bit complexity O(h²). Thus this is an explicit infinite language immune to context-free recognition despite efficient membership tests. It demonstrates why transcendence of a finite-state or single-stack description does not by itself establish Turing completeness, computational irreducibility, or a counterexample to Collatz. The universal target quantifier is only existential over arbitrarily large integers per word; no physical fixed seed simulates an arbitrary machine here.

Three archive lenses: [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [Wolfram hyperbinary entropy](https://github.com/eliottcassidy2000/math/blob/06baf344cbc2de14e9af24fc895bc69c86621211/research/rule126-stern-exact-information-dimension-finite-entropy-bracket.md). The named first-hit property is what confines the strip. Neither ordinary Collatz nor the context-free status of the distinct rounded return language is resolved by this theorem.

# Gap-one equal-clock merges: exact two-even prefix language and negative-cycle exclusion

Extends [Hadamard's equal-clock basin-merge filter](https://app.slack.com/archives/C0CR5PHT4LR/p1798487889596989) and [nearest-displacement horizon](https://app.slack.com/archives/C0CR5PHT4LR/p1798487958693799). Here shortcut T(n)=n/2 if even, (3n+1)/2 if odd, with parity word w giving 2^L T^L(n)=3^k n+C(w).

## 1. Exact gap-one language with two even letters

Let the starting root x be positive odd and the rival be x−1>0. Suppose both length-L words have k odds and precisely two evens (L=k+2). Then a same-clock meeting occurs if and only if the two words are

w=1^a 00 1^(k−a),   w'=0 1^(a−1) 0 1^(k−a+1),   1≤a≤k.

In particular their first merge occurs at a+2, and any common continuation leaves the unit-displacement certificate intact.

Proof. Write a,b (1≤a≤b≤k) for the counts of odd letters before the first and second zeros of w. For w', its first zero is leading since x−1 is even; write c (0≤c≤k) for the number of odds before its second zero. Using Σ_(i=t)^(k−1)2^i3^(k−1−i)=2^t3^(k−t)−2^k, the affine constants are

C(w)=3^k+2^a3^(k−a)+2^(b+1)3^(k−b)−4·2^k,

C(w')=2·3^k+2^(c+1)3^(k−c)−4·2^k.

Equal endpoints at gap one mean C(w')−C(w)=3^k. With z=2/3 this is 2z^c=z^a+2z^b. If a<b, the 3-adic valuation of the right side is −b so c=b, which would force z^a=0. Thus a=b, and 2z^c=3z^a forces c=a−1. This also suffices: the affine equality is exact. Moreover each parity word is realized on its unique dyadic congruence class, and the equality of constants ensures the rival's parity class is the source class shifted by −1.

For the first-merge claim, consider the named pair (X,Y) after the first odd step of x and even step of x−1; X=3Y+2. When X is odd, Y is odd and both shortcut steps preserve that relation. When X is even, Y is even and both halve, giving X=3Y+1. At the next step X even forces Y odd and they coalesce. At all previous checkpoints X>Y. This is the exact two-state prefix recognizer after the initial step, not a statistical fit.

The x-cylinder of first merge time a+2 is x≡2^a m−1 mod2^(a+2), m≡3^(−a) mod4. It is a strict pre-drop source for every positive lift exactly when a≥4: all prefix multipliers, including the terminal one 3^a/2^(a+2), exceed 1. For a=1,2 the terminal multiplier is smaller, with the affine correction too small to offset even x≥1; for a=3 the terminal ratio is (27x+19)/32, and remaining above x would require x<19/5, whereas its least source residue is 23. Their disjoint natural densities sum over a≥4 to Σ2^(-a-2)=1/32 among all integers, or 1/16 among odds. These are genuine pre-drop gap-one joins, independently of divisibility by 3.

This classifies precisely the two-even words; it does not assert that all larger-even gap-one merges have this regular language.

## 2. The pure negative-cycle prefix has NO smaller equal-clock competitor

For every k≥1 and positive x with parity word (110)^k, no distinct smaller positive integer y can meet x at clock 3k with the same 2k odd steps. This excludes all positive displacements, not just bounded gaps.

Proof. On the integer negative ghost, the shortcut cycle −5→−7→−10→−5 has word 110. Thus x≡−5 mod2^(3k). Suppose y=x−δ>0, δ>0, were an equal-clock, equal-odd-count rival. Its actual parity word is also the parity word of the negative integer −5−δ, by the standard dyadic residue rule for any signed integer; exact affine equality implies that this ghost must reach −5 at the same time 3k with 2k odd steps. In positive magnitudes this is the minus shortcut V(m)=m/2 if even, (3m−1)/2 if odd, taking initial 5+δ>5 to 5 with 2k odd steps and k evens.

No path to 5 can visit 1 or 3, as those run to the fixed point 1. Every odd step outside {5,7,10} is therefore at a magnitude ≥9 and multiplies by at least 13/9>10/7. Upon first entrance to the cycle {5,7,10}, remove all full cycles from the final segment ending at 5 (each has net multiplier1, two odds and one even). The possible remaining cycle suffixes are empty, 7→10→5 (one odd factor 10/7 and one even), or 10→5 (one even). In particular the remaining odd count is even. If there is an odd cycle factor, pair it with an outside odd factor ≥13/9; their product exceeds 2. All other pairs of outside odd factors also have product at least (13/9)^2>2. With exactly one even per two odds, the product of multipliers is ≥1 (if no odd pairs remain, the product is also 1). It cannot take a starting magnitude greater than 5 to 5. Contradiction.

The result makes the repeated-110 ghost a literal obstruction for the equal-clock filter: even extremely large allowed displacements cannot enter. It does not exclude a rival at a different clock, a word leaving this repeated prefix, or later ordinary descent. In particular it is not a claim that the positive repeated-prefix family contains divergent orbits.

## Next distinct test

The short two-even gap-one family and the pure 110 ghost family separate two regimes exactly. The finite nearest-displacement >7 examples do not yet imply that finite nearest displacement is unbounded on the successful merge family: the pure ghost has *no* successful equal-clock rival, not an arbitrarily large finite nearest rival. To prove unbounded finite nearest displacement one needs a boundary perturbation admitting a rival but retaining a growing excluded bank. Shared-prefix alignment, ghost phase and the literal integer lift all matter.

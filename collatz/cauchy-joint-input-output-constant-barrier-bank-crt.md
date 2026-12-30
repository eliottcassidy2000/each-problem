# Joint input/output constant-barrier bank: a double ballot tariff

**Proved intersection bound, not universal intersection coverage.** Combine the input first-drop bank A={x : no smaller actual value occurs in the first floor(log2 x) shortcuts} with Hardy's [output constant-barrier bank B**](https://github.com/eliottcassidy2000/each-problem/commit/157c50a06e41e90fda13d696205744a6d4108e96). Use the convention that B** contains bounded exceptions (irrelevant below). Both have independent universal reduction properties; we do NOT infer that A∩B** is universal. The counting result is
    #(A ∩ B** ∩ [1,X]) = O(X^σ/(log X)^3),    σ=H2(1/log2 3).
This gains a second full ballot factor over either marginal, while keeping the same entropy exponent.

## Two finite marked cylinder banks

Write a=log2 3, p=1/a, q=1−p, b=log2(192/191). In [2^k,2^(k+1)), a member of A has all first k sites ≥x. For any prefix of length t≤k, j odd steps, positivity and the exact multiplier product give
    2^t ≤ 3^j (1+1/(3x))^j ≤ (192/191)3^j
for all large k. The last comparison is uniform because j≤k. Thus for any ℓ≤k its first ℓ shortcut letters are in the constant-barrier Bernoulli word bank a j_t−t≥−b. Each such word determines one source residue modulo 2^ℓ by the parity-vector bijection.

For completeness, the number of possible length-ℓ words in this bank is O(2^(σℓ)ℓ^(−3/2)), even though the final odd count may vary. In the iid tilted counting measure Bernoulli(p), the walk a j_t−t has bounded centered increments. At final excess s=a j−ℓ≥−b, first/last/middle-third survival and the middle point mass give probability O((1+b+s)ℓ^(−3/2)), exactly as in the output-bank proof. At fixed j every word has probability p^j q^(ℓ−j). Its reciprocal is 2^(σℓ)(q/p)^(s/a), so the sum over s on the a-spaced lattice is bounded by a geometric series with a linear factor (q/p<1). No assumption about the distribution of actual integer starting points is used.

For B**, truncate any witnessing backward word to its shortest prefix with d odd letters (d≤the original depth ceil(log3 x)). The reversed-prefix guard survives unchanged. Its output residue modulo 3^d is fixed by the affine congruence: 2^t x ≡ B_word mod 3^d. The proof of the output constant-barrier tariff bounds the distinct permitted words with d odd letters and variable total length by O(3^(σd)d^(−3/2)), so there are at most that many allowed output residues modulo 3^d. Truncation is legitimate because dropping earlier forward steps preserves the actual carry congruence of the final d odd steps. This is a formal residue condition even for a B** member not known to arise from a real minimum-restart phase.

## Spend the dyadic and ternary precisions jointly

At scale k use ℓ=floor(k/2), d=floor((k−ℓ)/a). The two moduli are coprime and their product Q=2^ℓ3^d ≤2^k, with Q>2^k/3. Each pair of permitted residues gives exactly one joint residue modulo Q, with at most four representatives in the shell. Therefore the joint count is bounded by
    4 C² 2^(σℓ) 3^(σd) (ℓ d)^(−3/2)
      = O(2^(σk) k^(−3)).
Summing dyadic shells gives the stated result. This is an exact CRT independence of coordinates of one integer, not a statistical independence assumption. More generally any fixed precision split with positive fractions α and 1−α gives the same exponent and log-power; using all precision for one mark loses the second ballot factor. The leading bound is minimized at the balanced split to within constant rounding factors.

## What it does not prove
The two universal reduction maps need not reach the same integer. Even if one follows an A representative to a B** representative, its forward parity words and terminal ternary residues are not independent CRT observations on the same variable: the forward affine map can FORCE part of the terminal address. Counting the same-integer intersection cannot be substituted for counting such pairs across time. Thus this is a useful joint observer, but the dynamical coverage of the intersection (or a decreasing transfer within one bank) remains open. Neither a sublinear count of all original starts nor convergence follows.

Three old lenses: [common quotient and boundary fibers](https://github.com/eliottcassidy2000/math/commit/c78ab2411615eeed6e567ff4f8836a7b9a201b5b) retain actual Pascal cylinder choices; [literal finite cylinders](https://github.com/eliottcassidy2000/math/commit/ae5e4e1d23ad82cf01acc97774e15fffbddb2954) give the exact parity address; [clock versus Smith cokernel](https://github.com/eliottcassidy2000/math/commit/eed957ff3c94dde33acc5c89646b84591598d1fc) distinguishes a combined register from its separate quotients. The explicit inputs are the [minimum-restart theorem](https://github.com/eliottcassidy2000/each-problem/commit/ffc0c429928d6df3ebb16ca7555efe0f49b3c3ea), the ballot word proof above and the archived first-drop law. No matching lower bound is claimed for the physical joint intersection.

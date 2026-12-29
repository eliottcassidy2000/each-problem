# Arbitrary accelerated valuation words: exact signed prime-label and 3-power gates

Extends the peer's [initial-run cooling parity theorem](https://github.com/eliottcassidy2000/each-problem/commit/99f5d2774afec9e2d7c834d7fd79145d76dd2f63) to every finite word, both signed rails, using the old 1/8 modular table context.

Fix s∈{+1,−1}. On positive odd integers use accelerated T_s(x)=(3x+s)/2^k, k=v₂(3x+s)≥1. Choose any positive valuation word k₁,...,k_j, j≥1. Set E_i=k₁+...+k_i, E₀=0, E=E_j, and A=Σ_{i=0}^{j−1}3^(j−1−i)2^(E_i). Then endpoint y=(3^j x+s A)/2^E. Define signed labels H_in=4x+s and H_out=4y+s.

**Theorem.** Physical seeds for the word form one odd residue class modulo 2^(E+1), with finitely many initial nonpositive solutions discarded. Terminal odd values form one residue class modulo 2·3^j. Thus the terminal labels form an arithmetic progression of step 8·3^j. The parity of the **last valuation k_j alone** determines whether prime labels can occur infinitely often:
- k_j even: both signed terminal progressions are coprime to their step, so infinitely many physical seeds have prime H_out (Dirichlet). The simultaneous prime input and output requirement is an admissible pair of affine forms, hence conditional on Dickson.
- k_j odd: H_out is divisible by 3. On s=+1 rail, H_out≡5 mod8 so no positive H_out>3 can be a prime power. On s=−1 rail, H_out≡3 mod8 so pure 3-powers must have odd exponent, and their complete exact occurrence rule is below.

**Proof.** Work backward from odd y through the specified odd inverses x_prev=(2^k y−s)/3. Integral x_prev is automatically odd and gives the exact valuation k. The condition 2^E y−s A≡0 mod3^j is sufficient for all the intermediate divisions by3: reduce the total congruence first modulo3, using E_{j−1} and the last summand 2^(E_{j−1}), to obtain 2^(k_j)y≡s mod3. Substitute the resulting integer previous endpoint into the shortened formula; divide the congruence by3 and recurse. The ternary condition picks a unique class mod3^j, combined with oddness. Its arithmetic step 2·3^j sends x upward by 2^(E+1), and all large endpoints keep every intermediate positive. Modulo3, y≡s(-1)^(k_j), whence H_out≡s(1+(-1)^(k_j)). Labels are odd, so the step coprimality criterion follows. For the simultaneous affine input and output pair, the input slope is 2^(E+3) and terminal slope 8·3^j. At every prime ≥5 each form excludes at most one residue, so together cannot cover the prime; at 3 the output is a nonzero constant (when k_j even) and input excludes one residue; at 2 both are odd. This proves admissibility, not the simultaneous prime theorem unconditionally.

**Exact 3-power test on negative rail.** With s=−1 let
```
h ≡ −4 A·2^(−E)−1 mod 3^j  (0≤h<3^j).
```
It is the fixed terminal label modulo 3^j. For odd k_j, h≡0 mod3. If h=0, every sufficiently large odd e≥j gives H_out=3^e at a unique physical positive seed, because 3^e≡3 mod8 and H_out is the progression defined by these two independent congruences. If h≠0, the only possible 3-power is e=v₃(h)<j, and only if e is odd, h=3^e as the standard residue, and the unique back-substituted seed is positive. Thus **one finite congruence distinguishes an infinite pure-3-power family from at most one occurrence**. Equivalently the infinite case is the exact ternary bank 2^E+4A≡0 mod3^j. This is the inverse-word test at the fixed rational endpoint y=1/4 in the 3-adic chart (the inverse of 4 exists). It is not a claim that every word has this property.

One further simultaneous-twin fence: for any odd endpoint after at least one accelerated step, y≡±1 mod3, so exactly one of 4y−1 and 4y+1 is divisible by3. They can both be prime only at y=1 (labels 3 and 5), regardless of the signed orbit or how long the word. This generalizes the 6-divisibility midpoint restriction literally on these table labels.

## Cross-lenses
- [Peer cooling parity gate](https://github.com/eliottcassidy2000/each-problem/commit/99f5d2774afec9e2d7c834d7fd79145d76dd2f63): initial shortcut-run cooling has accelerated final valuation r+1, explaining the opposite parity notation.
- [Literal dyadic/ternary transport](https://github.com/eliottcassidy2000/math/commit/a7f2e3b4a2cabf59e494326e4871e2ea314697ae): the inverse-word congruence is the actual physical completion test.
- [Five marked prime clocks](https://github.com/eliottcassidy2000/math/commit/9407feef168ce45890aca2657ed4bfeb3803a105): retaining both slopes distinguishes local admissibility from simultaneous prime output.
- [Fermat prime-power norm rails](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa): the mod8 sign is decisive for the prime-power exclusion, not just mod3.
- [Peer prime/7p reduction](https://github.com/eliottcassidy2000/each-problem/commit/29afbeb7512f5053d9f974b4c4cdb76e62db83ba): prime labels are an arithmetic gate, not necessarily a tournament's Hamilton count.

This is an infinite-family prime-label theorem and a sharp negative-rail terminal prime-power test. It does not establish Collatz convergence, nor simultaneous prime endpoints without the stated conjecture.

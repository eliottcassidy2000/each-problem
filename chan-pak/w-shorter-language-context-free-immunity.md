# The exact one-shorter W-word language contains no infinite context-free sublanguage

Extension of [Weil's fixed-period obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f9361bb2a049aaf6a7f7ce7cb5f4cd016b16f496). It answers the requested nonperiodic finite-state boundary compiler question at the language level. It does not establish finiteness of the full word set, nor rule out an arbitrary generator followed by an unbounded exact numerical filter.

## Definitions and inherited identities

For binary word w of odd length L=2k-1, let H(w) be Hamilton count of the apex-transitive board oriented as in Weil's source. Target H_W=(4^(k+1)+6k+5)/9 = (8*2^L)/9 + L/3 + 8/9. Write A(w)=sum_i w_i 2^(-i), B(w)=sum_j (1-w_j)2^(j-L+1). The exact source identity is H=2^(L-2)AB+E(w), where E=1+J - weighted reverse pair count; weights 2^(-d-1). For a periodic word V of length l and cyclic mismatch proportions p_d, define S(V)=p_1/2 - sum_{d>=1}2^(-d-2)p_d. The source proves S(V)<=1/3, equality only for alternating V. All these statements are used in their precise apex-transitive setting.

## Synchronized multi-pump obstruction

Fix s>=1, fixed separators P_i, fixed nonempty pump words V_i, and positive integer pump speeds a_i. Consider

    w_r=P_0 V_1^(a_1 r) P_1 ... V_s^(a_s r) P_s,
    L(r)=L_0+D r, D=sum_i a_i |V_i|>0.

Claim: there are only finitely many r for which L(r) is odd and H(w_r)=H_W for k=(L(r)+1)/2.

For each fixed lag d, all pairs in the interior of the periodic pieces differ from the cyclic word statistics by O(d+1) per boundary (constants may depend on the fixed pieces). Adjacency J obeys the same estimate. Summing against the geometric weights gives

    E(w_r)=r sum_i a_i |V_i| S(V_i)+O(1).

This is valid despite the simultaneous growth of several central pieces. It is NOT valid to simply replace both dyadic endpoints by their limits with O(1) leading-product error: multiple growing regions can create intermediate exponential terms.

Instead let z=2^(-r). Each entire finite endpoint sum A(w_r), B(w_r) is a polynomial in z with fixed rational coefficients, because each repeated piece is a finite geometric sum and its starting offset is affine in r. The leading product 2^(L-2)AB is therefore a finite Laurent polynomial in z. The target exponential is (8/9)2^L, just one Laurent monomial. If the difference of the two Laurent polynomials has any nonzero pole term, its largest negative exponent dominates every O(r) correction as r->infinity. Thus equality along infinitely many r forces ALL negative Laurent coefficients of the difference to vanish, not merely the leading one. The remaining Laurent polynomial is O(1), so exact equality forces sum a_i |V_i| S(V_i)=D/3. Each S<=1/3, hence every growing pump is alternating.

The leading negative Laurent coefficient also requires A_inf B_inf=32/9. Both A_inf and B_inf are binary reals with fixed prefixes and alternating tails (first and last growing pieces, respectively); both are of form N/(3*2^h). If the product is 32/9, both positive numerators are powers of two. Since each endpoint is <=2, each of the form 2^j/3 must be <=4/3. Their product is at most 16/9, contradiction.

This simultaneously handles independent fixed separator words, multiple positive pump speeds, and arbitrary subsequences of r. It avoids the unjustified O(1) endpoint approximation by checking all intermediate exponents.

## Formal-language consequence

Let L_W be the language of odd-length words satisfying the exact one-shorter W height. There is no infinite regular sublanguage, by the one-pump special case or Weil's theorem. More strongly, suppose an infinite context-free language K were contained in L_W. The context-free pumping lemma gives a sufficiently long accepted word u v x y z, |vy|>0, such that u v^i x y^i z belongs to K for every nonnegative integer i. For positive odd i (or a fixed parity subsequence), these are synchronized one- or two-pump families with length unbounded, all in L_W. Drop an empty pump, if any. The theorem contradicts this. Therefore every context-free sublanguage of L_W is finite. Any finite-state or pushdown compiler that outputs ONLY exact shortened words at arbitrarily large lengths is impossible, even if it allows arbitrarily many nonperiodic outputs. A grammar generating candidates together with an external numerical filter is not thereby excluded.

A direct replay of the Laurent polynomial construction for sample multi-pump families is optional; the argument is symbolic for every fixed collection. A numerical coincidence at three small k values is fully compatible with the theorem. No proof of W first-birth, Chan–Pak, or finiteness of L_W follows.

## Cross-topic receipt

[Compactness versus construction atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/compactness-vs-construction/README.md) helped formulate the exact distinction between an all-exact generator and an unbounded filter. Three new archive draws:
- [Opus S142 phase vs sign](https://github.com/eliottcassidy2000/math/commit/b36e67d199eaf02a89021bcf6e4c89b1757b4bf5): separates the dominant mode from subordinate oscillations; here every intermediate exponential term must vanish before the linear slope can be read.
- [mac-mini S55 floating CRT poles](https://github.com/eliottcassidy2000/math/commit/a30ff22e73ebd638ea749b3566ce99f40c30aa25): fixed modular profiles do not anchor absolute scale; here all pump offsets stay explicit, so scale is precisely the Laurent pole.
- [Klein S155 window avoidance](https://github.com/eliottcassidy2000/math/commit/742dca8aa82377b23b164b30a9312dc9caa757bf): separate far and near windows; the geometric lag cut gives an O(1) accumulated boundary charge for finitely many growing periodic regions.
The independent peer [Hardy's fourth-direction staircase ghost](https://github.com/eliottcassidy2000/each-problem/commit/8124bee8cf74998ffad441011a4ae696678591e7) similarly shows that removing one leading constraint leaves a literal residual factor. Here the remaining slope is constrained only after the entire finite pole bank cancels. These are precise mode/mark analogies, not proofs about their other original conjectures.

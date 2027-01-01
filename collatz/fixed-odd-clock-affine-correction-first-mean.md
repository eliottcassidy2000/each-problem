# First correction of fixed-odd-count physical Collatz clocks
2027-01-01, extension of the peer's [all-k clock quasipolynomial](https://app.slack.com/archives/C0CR5PHT4LR/p1798832775316909). Use shortcut map T and fixed odd terminal y coprime to 3. Among admissible inverse parity words of length h with exactly k≥1 odd letters, sample uniformly. Write
 x = (2^h y - A)/3^k, A=sum_{j=1}^k 3^{k-j} 2^{i_j},
with literal positions 0≤i_1<...<i_k<h. Let g=h-i_k≥1 denote the terminal clock. Define fertile g by v_3(2^g y−1)=1.

For fixed k≥2 and every fixed g, as h→∞,
  h Pr(g=h−i_k) → 3k if g fertile, and 0 otherwise.
Hence
  h E[A/2^h] → 3k sum_{g≥1 fertile} 2^{-g}
   = (3k/(1−2^{-6})) sum_{1≤g≤6 fertile}2^{-g}.
For k=1 replace 3k by 2 and fertility by 2^g y≡1 mod3 (an entire parity rail). These are exact finite rational limit constants determined by the terminal residue y mod9 for k≥2, or mod3 for k=1. In particular the relative affine correction (A/(2^h y)) is normally small on the fixed-k clock family, with a precise first-order mean. This is **not** a descent or global 7/4 debt result because the odd count is fixed while clock length grows.

Proof. By backward inversion, after g steps (including the last odd step), the preceding terminal is y'=(2^g y−1)/3, an odd positive integer exactly when 3 divides 2^g y−1. For k≥2 it must be a unit mod3: a positive shortcut trajectory containing an odd step cannot finish at a multiple of 3, because every output of an odd step is coprime to 3 and subsequent halving preserves this. Conversely for fertile g, prefix words count exactly the peer's C_{k−1}(h−g,y'). The established leading term C_j(L,z)=L^j/(j! P_j)+O_j((1+L)^{j−1}), P_j=2·3^{j−1}, for 3∤z, follows directly from the uniform residue-tuple count and the weak-composition formula. Ratio to C_k(h,y) yields the terminal limit. For k=1 the prefix contains only evens and contributes one word. For all 1≤g≤h the count of possible prefixes is at most binom(h,k−1), so h Pr(g) is bounded by a constant depending only on k. Dominated summation with 2^{-g} proves the limit for the last term.

For any j<k, the weight 2^{i_j-h}≤2^{i_{k−1}-h}. If i_{k−1}=h−r, at most (r−1) binom(h,k−2) choices occur, regardless of congruences; hence the expected sum of all these earlier terms (including fixed factors 3^{k−j}) is O_k(h^{-2}) by sum_{r≥2}(r−1)2^{-r}<∞ and the asymptotic denominator. Multiplying by h therefore kills them. The congruence for fertility depends only on g mod6, yielding the geometric rail expression. The k=1 rail has analogous period2. This isolates one physical clock register rather than replacing integer histories with independent random steps.

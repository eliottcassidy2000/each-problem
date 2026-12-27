# Transfer 178 — S240: exact characteristic-p digit transfer for constant-term generating functions

Source [Boxeph S240 historical heading](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/SESSION-LOG-HISTORICAL-2026-07-22-23-UNBOUNDED.md#L466). The characteristic-zero generating-function implication is elementary; in characteristic p the moment sequence has a different, exact finite carry architecture.

Let F have characteristic p (prime), f(z)=Σ c_q z^q, charges in [-M,N] with M,N≥0. For 0≤b<p define a (M+N+1)-state matrix T_b indexed by carries c,c'∈[-M,N], with entry [z^(p c'−c)] f(z)^b. For m=Σ b_i p^i, Frobenius gives
 CT(f^m)=e_0^T T_{b_0} T_{b_1}^{(p)}···T_{b_(l−1)}^{(p^(l−1))} e_0,
where superscripts apply Frobenius to every entry, and digits are read least significant first. Indeed expand f^m as ∏ (f^b_i)^(p^i); a choice of exponent q_i in digit i must satisfy ∑p^i q_i=0. Set c_0=0 and c_(i+1)=(c_i+q_i)/p. Exactly the integral carries ending at c_l=0 give total charge zero. Each integer carry stays within [-M,N] because each q_i lies in [−(p−1)M,(p−1)N]. This is a literal finite state transfer, including cancellations, not a model of the nonzero coefficients as independent. Over F_p the matrices are untwisted.

This is an exact base-p automaton analogue of the archived generating function. In particular CT(f^(p^i))=CT(f)^(p^i), so powers of p are not a general detection bank. Example in F2: f=z+z^-1 has all positive moments zero, although the support straddles zero; the central binomial coefficients are even. The characteristic zero theorem does not extend unchanged. The next note gives a finite universal characteristic-p *decision* bound.

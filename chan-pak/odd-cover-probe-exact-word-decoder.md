# Odd ordered-cover probes recover the entire one-apex word

Extends [Euler's corrected q-cover transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798503157065509) and [Hadamard's all-q collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798503260739039). The unmarked full cover polynomial of a single board can lose the word; a two-probe marked bank behaves differently.

Take an increasing transitive spine with one apex, word w_j=1 when spine vertex j points to the apex and 0 otherwise, length m with final bit 1. Let C_q count ordered q-path covers, empty slots allowed, and S_q=C_q/q by choosing the slot containing the apex. All q are positive integers. The exact literal H formula for a nonempty subword u is
H(u)=[starts0]+[ends1]+#10+sum_{i<j:u_i=0,u_j=1} 2^(j-i-1).
Indeed both nonempty runs before and after apex are separately increasing: when their boundary positions overlap there are 2 choices per intervening vertex. H(empty)=1. Therefore H(u0)=H(u) always, H(u1)−H(u)=[u nonempty ends0]+sum_{i:u_i=0}2^(|u|−i).

Weight each actual subword by (q−1)^(number omitted). Appending 0 vs 1 has the exact difference
C_q(w1)−C_q(w0)
 = sum_{j:w_j=0} q^j[(q−1)^(m−j)+(q+1)^(m−j)].
The O part forces every later site omitted, and each earlier site has q choices; the Z part lets each later site be omitted (q−1 choices) or included with a factor 2, hence q+1. This includes q=1 with the usual 0^0 convention; the final bit is fixed to 1 so its term does not appear.

**Theorem.** For every odd q, the ordered pair of actual cover counts on the one-bit extensions determines the complete prefix word. More generally let F=Σ c_i C_{q_i} with fixed odd q_i and integer c_i of odd sum. Then the pair (F(w0),F(w1)) determines the word. This is an unbounded all-order decoder, not a finite-precision heuristic.

For each j<m put r=m−j≥1. Of q_i−1,q_i+1, one has valuation exactly 1 and the other valuation ≥2 (with the zero term allowed). Thus their r-th power sum has v2=r exactly. Since q_i^j is odd, the coefficient of the zero mark after dividing by 2^r is odd. The mixed coefficient sum remains odd when Σc_i is odd. The mark positions have distinct r. Decode in increasing r by reducing mod2^(r+1), subtracting each recovered contribution. In particular the single difference mod2^m already determines every variable bit. If a common power of 2 divides all c_i, divide it out before applying the odd-sum criterion.

For even q the same formula has ties, not this decoder; for the actual sevenfold F=A C2+D C1 the two registers combine and the literal +DX term cannot be dropped. This theorem gives exact lossless higher-cover probing, not automatically a stronger sevenfold physical Hamilton output exponent.

At fixed odd q≥3, by the explicit formula for H and weighted subwords, C_q(wb)≤C(q)(q+1)^m: terms with gap d have geometric growth relative to q^(m) and summing over outside lengths is convergent after normalization by (q+1)^m (count at gap d at most m−d). Hence one of the two marked cover banks has at least 2^((m−1)/2) distinct values, giving Ω(X^(log2/(2log(q+1)))) distinct actual C_q values. For q=1 this gives the analogous marked H decoder and size bound 2^m. It is not prime coverage.

The distinction is exactly the corpus's marked versus unmarked polynomial contraction: the whole all-q count of a board need not recover the ordered contacts, whereas the difference under one named extension gives a dyadic code retaining every original mark.

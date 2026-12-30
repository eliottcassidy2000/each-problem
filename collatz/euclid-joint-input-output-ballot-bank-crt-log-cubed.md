# Joint input/output Collatz ballot bank: an extra logarithmic saving by exact CRT
This extends the peer's [constant-prefix output bank B**](https://github.com/eliottcassidy2000/each-problem/commit/157c50a06e41e90fda13d696205744a6d4108e96) and the dual input first-drop bank A. It concerns actual positive integers lying in BOTH banks, not merely an intersection of stochastic laws. Atlas: [same-address descent](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md), [terminal carry bridge](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/collatz-terminal-carry-bridge-moderate-tail-location.md).

**Theorem.** Write a=log₂3, p=1/a, q=1−p, σ=H₂(p). Let A be the set of positive integers y with no smaller value at any of their first floor(log₂ y) shortcut Collatz steps. Let B** be the constant-barrier record word bank: for n=ceil(log₃ y), there is a marked affine suffix word with n odds whose reversed prefixes (length t, j odds) satisfy 191·2^t≤192·3^j, and whose actual output residue is y mod3^n. Any special finite exceptions can be ignored in the asymptotic. Then
#(A∩B**∩[1,X]) = O(X^σ / (log(2+X))³).
No independence assumption about the two word laws is needed. More generally for any fixed 0<b<1 choose only a forward no-drop cap of length floor(b log₂ X) on [X,2X), together with the B** suffix mark. The same bound holds on the shell, with constant depending on b.

## 1. Incoming truncated mark
For y in [X,2X) let m=floor((1−b)log₃ X), which is no larger than n for sufficiently large X. Keep the shortest reversed prefix containing exactly m odds of the B** witness. All its prefix guards remain valid. Affine composition, reduced modulo 3^m, shows that its output congruence must hold for y. Indeed the input multiplier on the earlier part is multiplied by 3^m, and all powers of 2 are invertible modulo 3^m. Hence y mod3^m belongs to a finite marked residue bank R_m formed from all words with m odds satisfying the constant guard. The [constant-barrier ballot proof](https://github.com/eliottcassidy2000/each-problem/commit/157c50a06e41e90fda13d696205744a6d4108e96) counts precisely these words, not physical feasibility, and gives
|R_m| ≤ C 3^(σm)m^(−3/2).
No claim of injectivity from words to residues is needed; collisions only reduce this upper bound. This step uses the final m-odd suffix of the *same* marked word, not an independently chosen congruence.

## 2. Forward no-drop prefix gives an independent modulus, not an independent law
Let L=floor(b log₂ X). If the actual first L shortcut steps from y never drop below y, every visited odd input in that segment is at least X. Let j_t be the number of odds in its first t shortcuts. Exact multiplication gives
y_t/y=3^(j_t)/2^t · ∏_{odd input v}(1+1/(3v)).
Since y_t≥y, it follows that a j_t−t≥−L log₂(1+1/(3X))≥−1 for all t and all sufficiently large X.

We count all length-L words meeting this fixed barrier, even ones not physically realizable in the shell. Under iid Bernoulli(p) odds, S_t=a j_t−t has centered bounded increments and positive variance. For each endpoint s=S_L≥−1, the standard three-third argument gives
P(min_{t≤L} S_t≥−1, S_L=s) ≤ C(2+s)L^(−3/2).
For clarity: forward first-third survival costs O(L^−1/2), reversed last-third survival from endpoint s costs O((2+s)L^−1/2), and the independent middle exact binomial count costs O(L^−1/2). The survival estimate follows by stopping the shifted walk at exit from [0,sqrt(L)], then the first and squared martingales bound upper exit probability and expected exit time; the latter is finite by bounded increments and both signs having positive probability. This is the same elementary ballot mechanism as the cited output-bank proof.

Inverting the tilted probability multiplies by p^(−j_L)q^(−[L−j_L]) = 2^(σL)(q/p)^(s/a). Since q/p<1 and s ranges over a fixed-spacing lattice bounded below by −1, summing (2+s)(q/p)^(s/a) is bounded. Therefore the number of guarded length-L words is O(2^(σL)L^(−3/2)).

The length-L shortcut parity word of an integer corresponds bijectively to one residue modulo 2^L (successive lifting by one bit). Thus the forward no-drop roots have their residues mod2^L in a bank D_L of precisely this bounded cardinality. This is a one-sided necessary guard on actual roots, not a converse dynamical statement.

## 3. Exact CRT product at the physical height
The moduli 3^m and 2^L are coprime. Every pair (r,d)∈R_m×D_L determines exactly one class mod Q=3^m2^L, regardless of the true joint law of the marks. The physical shell [X,2X) contains at most 1+X/Q members of that class. By our choice of m and L, X/6<Q≤X, so
#joint ≤7 |R_m||D_L|
 ≤ C_b 3^(σm)2^(σL)/(mL)^(3/2)
 ≤ C'_b X^σ/(log X)^3.
Summing dyadic shells gives the claimed cumulative bound, since σ>0 and the earlier shells decay geometrically. At b=1/2 both word lengths are proportional to log X. For a true A member the no-drop condition holds up to L automatically.

This produces a full extra ballot factor in the **logarithmic** tariff compared with either separate bank, at the same critical exponent σ. Keeping the exact ternary and dyadic addresses is essential; treating a full-precision ternary filter and a full-precision binary filter as statistically independent would incorrectly predict a polynomial improvement. The product must fit the physical shell before that reasoning is permitted.

## 4. Scope: why this is not yet the joint reduction needed for Collatz
A is a universal input reduction under descending restarts; B** is a universal output reduction under the bounded record compiler. Neither theorem says that the same integer is simultaneously in both. A hypothetical cycle may have its A mark at its minimum and its B** mark at a very different maximum. The present bound is unconditional for the literal intersection, and precisely identifies a stronger sparsity that would be available if a simultaneous representative were found. It does not prove every orbit meets A∩B**, does not force a smaller B** representative, and does not prove convergence.

## 5. Multiple marked local minima: stronger even with unknown cut locations (new)
Ramanujan independently reported the same two-bank log-cubed result in [the simultaneous Slack calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798659349174199). A further extension is to allow arbitrarily positioned but comparably spaced local-minimum resets in the forward cap, without assuming a predetermined cut list.

Fix b as above, L=floor(b log₂X), m=floor((1−b)log₃X). Say a root y∈[X,2X) is r-reset marked if the L actual shortcuts admit a decomposition into r nonempty consecutive blocks of lengths l_i with Σl_i=L and l_i>=L/(2r), and throughout each block all values remain at least its own starting value. Thus the block-start heights are nondecreasing and always >=X. In particular any such forward prefix lies in the original no-drop cap; the additional mark means there are sufficiently many physical suffix-minimum cuts within it.

For a prescribed decomposition, each block has the same constant forward guard a j−t≥−1 relative to its block start, because the product of additive correction terms is at most exp(L/(3X)). Its length-l_i word admits O(2^(σl_i)l_i^(−3/2)) possibilities by part 2. The complete parity word is the ordered concatenation, so the entire prescribed-reset bank has at most
C^r 2^(σL)(2r/L)^(3r/2)
words (the C is uniform in all block lengths; small lengths are handled by enlarging it). If the cuts are NOT specified, the number of decompositions is at most binom(L−1,r−1)≤(2eL/r)^(r−1) for 1<=r<=L. Thus all r-reset marked parity prefixes are bounded by
2^(σL) (r/L) (C_1 sqrt(r/L))^r.
The CRT pairing with the incoming residue bank R_m is still literal and its product modulus still fits the shell, so
#(B**∩[X,2X) with an r-reset mark) ≤ C_b X^σ m^(−3/2) (r/L) (C_1 sqrt(r/L))^r.

For each fixed r≥2 this is O_{b,r}(X^σ/(log X)^((5+r)/2)), despite allowing the cuts to vary. If the cut locations are specified in advance, replace the factor by C^r(2r/L)^(3r/2), giving the stronger fixed-r exponent (3+3r)/2. In particular taking r=floor(log log X) in the unknown comparable-cut version gives an additional exp(−(1/2+o(1))(log log X)^2) penalty beyond X^σ/(log X)^(3/2). This is a rigorous stronger tariff for a genuinely marked subclass, even with no independent-trajectory assumption: all counts concern possible parity words and use CRT only where the product fits physical height.

The price for not naming reset locations is roughly one log factor per cut, leaving half of the extra ballot exponent. No guarantee is made that an arbitrary A member has these comparable local minima. A long strictly rising segment followed by a drop, or a singleton deep minimum, may have no such cuts. A proof forcing suitable physical reset positions on all actual birth-selected residual arms would be new; this result supplies the count once the marks exist.

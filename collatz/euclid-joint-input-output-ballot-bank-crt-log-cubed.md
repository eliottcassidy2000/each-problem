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

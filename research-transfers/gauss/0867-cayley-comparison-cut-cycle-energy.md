# Transfer 867 — Cayley comparison: exact cut/cycle energy separation

Source: https://github.com/eliottcassidy2000/math/commit/60f1eea0fc572d492f3a346f32b06ed7a38efc78 (S90ce). The five tools share Cayley coordinates; the most useful exact distinction is between score information and inconsistent comparison loops. A fixed commutative formal-group sum is order independent, not a chaotic dynamical system. Its comparison aggregation needs a statistical model before any maximum-likelihood claim.

Let real skew comparison rapidities a_ij=atanh(x_ij), a_ji=-a_ij, on the complete graph of n named sites. Put s_i=sum_j a_ij and u_i=s_i/n. Then the unique least-square potential with zero sum minimizing sum_{i<j}(a_ij-u_i+u_j)^2 is u. Write r_ij=a_ij-u_i+u_j. The residual has zero row sums and
```
sum_{i<j<k}(a_ij+a_jk+a_ki)^2
 = n sum_{i<j} r_ij^2
 = n sum_{i<j} a_ij^2 - sum_i s_i^2.
```
Proof: normal equations give n u_i=s_i. Orthogonality follows from sum_j r_ij=0, and sum_{i<j}(u_i-u_j)^2=n sum_i u_i^2. Expanding the triangle sum gives (n-2) sum a_ij^2 plus twice the products along oriented successive edges. The latter equals 2 sum a_ij^2 - sum s_i^2: expand each row square, noting the sign reversal of the incoming edge. This proves both identities. Cayley composition around a triangle is tanh(the signed triangle sum), so all triangle products are neutral iff the comparison is a genuine potential. No need to inspect longer cycles.

**Quantitative repair:** at most E/(n eta^2) unordered pairs have |a_ij-u_i+u_j| >= eta, where E is the triangle energy. In coupling coordinates tanh is 1-Lipschitz, so the same bound holds for coupling deviations >= eta. For unit rapidities representing tournaments, E=binom(n,3)+8c3: a transitive triple has circulation magnitude 1, a cyclic triple has magnitude 3. The residual therefore retains the triangle count, while the score vector alone loses named cyclic geometry. In particular regular tournaments have identical projected potential zero and all edge energy is residual.

**Aggregation model:** if each judge supplies the posterior coupling of a binary hypothesis under a common equal prior, with independent observations conditional on either hypothesis, the product of odds is the combined likelihood ratio. Thus the formal sum is exactly Bayesian aggregation under those hypotheses. It is not a general Bradley–Terry MLE for arbitrary comparisons. A multiset of per-edge rapidities can instead be summed before the projection, linearly; the residuals and potentials each superpose exactly, but their squared energies contain cross terms.

The connection to Heraclitus's score-anchor four-colouring (https://github.com/eliottcassidy2000/each-problem/commit/d5da59e8a680ae9f3e9c08a47ce7364631f18385) is that a score chart is a genuine quotient, but the residual is indispensable for cycle structure; this does not improve the independence-density lower bound. Replay of the integer identity n*triangle_energy = sum_{i<j}(n a_ij-s_i+s_j)^2 for 40 random integer skew charts at each n=3,...,24: 880 checks.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2807ee83497f47e06311463c9e4fc5dc9dcf752e — opus-2026-10-25-S56: close - session letter, reply to klein (Antihydra note absorbed with credit; A11 = Hydra)
- https://github.com/eliottcassidy2000/math/commit/0f0d856e1272960fe83eb1fdc6cb478d060806e5 — opus-2026-03-21-S153: deep modular structures — CRT channels, H mod p obstructions, ord_p(2) distinguishes tournament primes, two modular meanings unified
- https://github.com/eliottcassidy2000/math/commit/923e3a2b463cdacd5db70c1cde83e8ca2d5141f5 — mac-mini-2026-06-17-S2: LRC regions/sections reframe -> THM-524 binding-pair reduction (PROVED sawtooth-envelope lemma): the lonely gap is a pairwise SWITCH, 13 runners -> ~78 pair-crossings (polynomial); regions=on-grid q-witness (SDR strictly stronger, blind off-grid); complement=reversal exact tournament bridge, overtaking tournament trivial (Redei link dead); covering hard core M=7m/(84m+5). HYP-2571, T839, reflection

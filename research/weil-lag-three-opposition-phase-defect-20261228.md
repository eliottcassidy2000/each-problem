# Lag-three opposition: exact ambiguity, defect and cycle spectrum

A finite sequence of binary polarities x_0,...,x_{n-1} is constrained by opposite values at distance three (x_{i+3}=1+x_i). This is an abstract combinatorial model. It makes no assertion about real developmental stages.

## Lag-three opposition alone

For n≥3 every assignment of the first three bits extends uniquely, so there are eight exact solutions. Every infinite solution is 6-periodic, because applying the rule twice restores the bit. Exactly two solutions have period two; the other six have least period six. Period 1 or 3 is impossible because of the opposition constraint. Thus pure three-step alternation cannot furnish arbitrarily many distinct intrinsic levels. An explicit integer level counter is extra structure. In the sign chart s_i=(-1)^{x_i}, the infinite solutions obey s_{i+3}=-s_i; the only Fourier frequencies on Z/6 are odd indices 1,3,5. Pure adjacent alternation is the frequency-3 line; lag-three reads do not remove the other plane.

A single adjacent opposition observation x_{j+1}=1+x_j joins two of the three initial phase registers after the change y_i=x_i+i mod 2. That leaves four exact solutions. Two observations linking different pairs of residue classes modulo 3 suffice, and are necessary, to force full alternation.

## Exact local defect and weighted disagreement

Take both lag-one and lag-three edges, with arbitrary binary specified edge labels a_i on i→i+1 and b_i on i→i+3. The edge register is a gradient iff
b_i=a_i+a_{i+1}+a_{i+2} for all 0≤i≤n-4.
Necessity telescopes. Sufficiency reconstructs x from x_0 and all a_i. These n-3 independent constraints are a cycle basis of the graph (each lag-three edge lies in exactly its own named fundamental cycle with respect to the adjacent path tree). In particular the defect register is complete and every defect pattern occurs. For uniform independent edge signs, the syndrome is uniform; only a fraction 2^{-(n-3)} is globally consistent.

If lag-three opposition is exact, all y_i are constant on the three residue classes. For adjacent disagreements let w_r count indices 0≤i<n-1 with i≡r mod3. The number of disagreements with full adjacent opposition is sum_{r : y_r ≠ y_(r+1)} w_r. A nonconstant binary 3-cycle has exactly two unequal adjacent pairs. Hence the eight solutions have disagreement histogram: two at 0, and two at each of w_0+w_1, w_1+w_2, w_2+w_0 (coalesce equal values). In particular the smallest positive distance from exact adjacent opposition is floor(2(n-1)/3), for n≥4. The count is computed by a three-vertex weighted cut, not by independent parity errors.

The appropriate distinction is between a label's polarity and a genuine ordinal level. This simple constraint model is not a theorem about human psychology or an open-conjecture proof.

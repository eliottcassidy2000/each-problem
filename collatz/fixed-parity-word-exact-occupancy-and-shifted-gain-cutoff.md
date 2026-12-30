# A fixed Collatz parity word gives exact low-visit bands and a linear 7/4 cutoff

This supplies a finite per-word input to the [mod-six occupancy tariff](https://github.com/eliottcassidy2000/each-problem/commit/3bf1d75e3c2eac60872432d2ae8395326c316306) and the [shifted-gain bounds](https://github.com/eliottcassidy2000/each-problem/commit/56b5f8f57a48215471a1f53e8ef23dbef89af778). The Principia comparison is read-only; this is elementary ordinary shortcut arithmetic, not a new Lean verification or a proof that the capped word bank is exhaustive.

Fix a length-h parity word and its ordinary positive source cylinder x_0=a+2^h t, t>=0, with least positive a. Put o_j for the number of odd steps before time j, b_j=3^o_j 2^(h-j), and a_j=T^j(a). All paths with this word have x_j=a_j+b_j t for 0<=j<=h. The identity follows by induction, and every b_j is positive. The b_j are distinct, since equality forces h-j to agree by the 2-adic valuations.

**Physical residue histogram.** Fix q=3^k and t=r+qv for 0<=r<q. For each j<h put c_j=a_j+b_jr. The visited residue modulo 2q is fixed over this entire progression (b_j even for j<h). The site counts as a low input <=M precisely when
```
v <= floor((M-c_j)/(q b_j)).
```
Thus at most h integer breakpoints give the exact vector of low-residue occupancies, for *all* lifts in the named progression, without independence or any assumption that the low visits form a time interval. After o_j>=k its ternary residue is independent even of r. In particular, modulo 3 the first odd step lands at 2 and every later even step switches 1 and 2; another odd step resets to 2. For consecutive odd inputs, the later is 2 mod3 exactly when the intervening number of even inputs is even. This gives all the later mod-six marks of a word before pricing any histogram. The initial portion can be priced separately in the three starting residues.

**Injectivity and exact gain.** If the tariff requires a repeat-free trajectory, each equation x_i=x_j excludes at most one integer t, by distinctness of the b_j. Compute and delete only these O(h²) exceptional possibilities (restrict i,j to inputs if that is the requirement). For shifted Y=4x+1 and shifted gain G=Y_h/[(3^o_h/2^h)Y_0], direct cancellation of the t-coefficients gives
```
G(t) = 1 + Δ/(4a+1+4·2^h t),
Δ = (2^h/3^o_h)(4a_h+1)−(4a+1).
```
For a positive nonempty block Δ>0 by the usual gain product. The exact bound G<=7/4 is therefore the single rational inequality 3(4a+1+4·2^h t)>=4Δ. It is a half-line in t, not a floating product test. A block with an exact named parity-word bank can thus be audited by integer breakpoint and crossing arithmetic. Length h alone does not bound the number of possible words in a campaign or furnish a global stopping argument.

Replay: 88,980 visited-height checks, and 17,736 marked low-histogram checks modulo 6 and 18 against literal forward orbits through length 12. No claim is made that the tested words are the actual ATG frontier.

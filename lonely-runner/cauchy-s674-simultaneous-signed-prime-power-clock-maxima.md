# Simultaneous signed prime-power pair clocks: exact maximum and all optimizers

Source [S674 archived session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55725-L55735) asks to formulate signed pair clocks as an Ising/MaxCut residue problem. Negative speeds are an exact gauge of ordinary loneliness (||vt||=||-vt||). The pair clock is a different observable. Here is an all-order solution for any prime-power tower, and the exact compatibility criterion across arbitrary odd moduli.

For named integer speeds v_1,...,v_n, sign choices epsilon_i∈{+1,-1}, and odd m, let C_m(epsilon) count unordered pairs with epsilon_i v_i congruent epsilon_j v_j modulo m. Partition labels by antipodal residue class {r,-r} mod m; let z_m count labels with zero residue and b_R count each nonzero class's labels. Then
```
max_epsilon C_m = binom(z_m,2)+sum_{R nonzero} binom(b_R,2).
```
Indeed a nonzero class splits into signed residue r versus -r; its equal-pair contribution is binom(k,2)+binom(b_R-k,2), maximized exactly when every member aligns in the same residue. Pairs of distinct antipodal classes never collide; zero class collides independently.

**Prime-power simultaneity.** Fix odd prime p and tower p,p^2,...,p^e. Independently group each nonzero label modulo p^e by its exact p-adic valuation t<e and its first nonzero digit antipodal class modulo p, i.e. {p^-t v_i mod p, its negative}. For each of these groups choose either orientation of the first nonzero digit, and pick each epsilon_i to realize it. Labels divisible by p^e have arbitrary signs. This attains ALL the level maxima simultaneously. To see this, if two signed speeds can coincide up to sign modulo p^k and are nonzero there, their valuations and first nonzero digit class are identical. The lower digit alignment chooses the correct relative signs for equality at the finer level. Conversely if all maxima are attained, level t+1 already forces that alignment in every occupied group. Thus the construction describes EXACTLY all simultaneous maximizers, and their number is
```
2^(number of occupied valuation/first-digit-antipodal groups + z_(p^e)).
```
For p=3 the first-digit antipodal class is unique; there is one binary choice per occupied valuation below e. Cumulative C_(p^k) counts should be distinguished from exact valuation bands C_(p^k)-C_(p^(k+1)). Simultaneously maximizing cumulative counts need not independently maximize every difference.

For the three LRC14 founders, exact enumeration of all 8192 sign masks per row gives:
```
row       max C_3  max C_9  max C_27  simultaneous masks
AP        42       12       0         8
Vstar     42       12       1         8
2AP       42       12       0         8
```
This explains the source's eleven exact gcd-nine clocks in Vstar when the unique mod27 collision is retained; there are 12 cumulative mod9 collisions. The eight masks arise from the three occupied valuations 0,1,2. All ordinary loneliness clearances are unchanged by any such gauge. No LRC proof follows.

**General odd-modulus simultaneous criterion.** For every requested modulus m and every nonzero antipodal class, impose the pair relation epsilon_i epsilon_j=+1 if v_i≡v_j mod m and -1 if v_i≡-v_j mod m. Build a signed labeled multigraph of these constraints. A simultaneous maximizer exists iff every cycle has product +1 (including two-edge cycles of parallel constraints). Necessity follows by multiplying the equations. Sufficiency: choose one sign at each component root and propagate along paths; the cycle condition makes the choices independent of path. If feasible, there are exactly 2^(number of connected components, including isolates) maximizers. This is the actual parity-constraint compatibility problem; if infeasible, a weighted sum objective becomes a signed cut optimization, not independent per-modulus alignment. Small physical counterexample: speeds 1,4, moduli 3 and5. Mod3 maximum requires equal signs; mod5 maximum requires opposite signs. Each separately is possible, jointly impossible. Merely matching the individual shell counts fails.

Source [S674b companion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55736-L55749), [S672 exact finite carry recursion](https://github.com/eliottcassidy2000/each-problem/commit/f475895977f328f3d8802975881449200a127db9), [signed Gaussian guard](https://github.com/eliottcassidy2000/each-problem/commit/7567bf94d6f5b455ddd69fd6a8e00077e5a1be79). The recently discussed P5 signed support compatibility has the same cycle obstruction, but the precise arithmetic pair labels here come from actual residues. No claim about an unrestricted universal loneliness witness is made.

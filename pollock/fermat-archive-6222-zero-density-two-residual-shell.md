# S6222 — the conserved-sum two-residual shell is provably sparse

Read [five-active and two-residual inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_chanpak_five_active_and_two_residual_20261127/README.md). Its exact move lowers anchor F(k+1) to F(k), retains two positive residual terms, changes a sorted positive pair (x,y) to (x+a,y−a) at the same index sum, and requires a S D=k(k+1), S=x+y,D=x−y+a. The original remainder r lies in [0,binom(k+2,2)). We now price the entire feasible remainder set, not just the existence of one factorization.

**All shells upper.** There are at most d₃(k(k+1)) ordered positive triples (a,S,D) before inequalities. The source's inverse gives x,y uniquely from those. For each triple, both retained indices are less than 2(k+1)^(2/3), by positivity and F(j)≥j³/8. Thus each admissible triple supplies at most O(k^(4/3)) different r, irrespective of collisions. Since d₃(M)=O_ε(M^ε) (prime factor formula and geometric domination), we have
```
# repaired r = O_ε(k^(4/3+ε))
fraction of entire shell = O_ε(k^(−2/3+ε)).
```
This is unconditional for the constrained move, even for very smooth k(k+1). In particular this whole construction cannot repair a positive fraction of a growing shell; the prime-factor obstruction is only the extreme zero-output case. It is NOT a nonrepresentation bound for unrestricted Pollock.

**Stronger lower on the selected infinite shells.** The archived t≥11 family fixes an active pair and lets both retained indices range through [2,M], M=floor(t²/2), all yielding in-shell r. Restrict possible sums S=u+v to primes in [M,3M/2]. For each such S, there are at least M/4−2 unordered pairs 2≤u≤v≤M. The value R=F(u)+F(v) determines uv once S is given, since 6R=S(S²−3uv−1), so these pairs have no internal collision. For any fixed R, every such prime S divides 6R≤2M³; at most three distinct primes ≥M can divide it once M>2. By the prime number theorem there are (1/2+o(1))M/log M primes in that interval. Consequently at least
```
(1/24−o(1)) M²/log M
```
distinct retained sums, hence distinct exact remainders, occur in each selected shell. Since k=t³ or t³−1, this improves the previous k^(4/3−ε) lower to Ω(k^(4/3)/log k), an explicit near-matching rate. Combining with the universal upper proves that 4/3 is the exact limsup power-law exponent for this type of repair. It does not settle the logarithmic factor. The prime-sum gate is on retained indices, distinct from any requirement that k,k+1 be prime.

Three archived lenses: [small-edit rigidity](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_chanpak_small_edit_rigidity_20261127), [first exact noncube matches](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pollock_chanpak_first_non_cubic_overlaps_20261127), [divisor F1 interface](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session66_root27_aliquot_graph_interfaces_20261026/session66-root/DIVISOR_F1_BRIDGE.md). Weil's [nonsemiprime touchable targets](https://github.com/eliottcassidy2000/each-problem/commit/37dbcdf6b187d7de799a1866fabcb34e86e65ced) likewise distinguishes a growing bank of suppliers from a uniform integer conclusion: here the prime sum ensures bounded collision multiplicity, but the entire physical repair carrier is asymptotically sparse. No Pollock or Chan–Pak proof.

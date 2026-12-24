# Off-diagonal Walsh energy by degree

Historical [S35c6](https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093) states component-independent amplitude. The next archive session corrects that claim. Our independent [block proof](https://github.com/eliottcassidy2000/each-problem/commit/9f0eeffaf4b79c6c3d140a10bc98201d194ef4b4) gives the necessary factor 2^r for r unmarked nontrivial paths.

For fixed distinct marked endpoints a,b and Walsh degree d, put B=n−d. If B is odd or B<2 the shell vanishes. Otherwise the exact energy of off-diagonal position (a,b) is

E_d = (n−2)!(B−2)! / 4^(n−2) · [z^d] (1−z)^(−2) ((1+z²)/(1−z²))^(B−2).

Proof. Root components have arbitrary lengths L_a,L_b≥0; each unmarked nontrivial path has length 2j_i, j_i≥1, and their total length is d. The remaining B−2−r blocks are singleton sites. For a fixed ordered length list, choose the labels in sequence; divide by reversal of each unmarked path, the r! permutations of these paths (when summing all length lists), and singleton factorial. This gives (n−2)!/[2^r r!(B−2−r)!] times the number of ordered length lists. The list generating function is (1−z)^(−2)(z²/(1−z²))^r. Multiply by the squared amplitude 4^r(B−2)!²/4^(n−2) and sum r using the binomial theorem. This proves the claimed shell formula at every n.

For n=5, d=1 and d=3 both yield energy 3/8 (6 terms of magnitude 1/4 and 24 terms of magnitude 1/8). For n=7,d=3 the exact value is 45/16, reflecting the newly permitted unmarked wedge channel, which the historical missing factor erased.

This bank describes absolute transfer energy on the uniform tournament hypercube, not a fixed-score distribution. Compare [diagonal position Krawtchouk](https://github.com/eliottcassidy2000/each-problem/commit/348ba397b44ff706ce7faaf7e0aa0a7016a6c0c2), which multiplies the same Hamilton forest coefficient by an alternating rank read rather than imposing two endpoints. The [signed Walsh energy](https://github.com/eliottcassidy2000/each-problem/commit/da0be6acc47323239a4a6f7c13578ca60dccc72d) retains a sign mark that the present squared amplitude drops.

Replay: 21 exact squared coefficient shells at n=2..7, direct permutation split expansion. Zero discrepancies.

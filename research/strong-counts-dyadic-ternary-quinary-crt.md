# Strong tournament counts realize every odd residue mod 2^a 3^b 5^c

Extends the [dyadic–ternary endpoint-wrap construction](https://github.com/eliottcassidy2000/math/commit/f17575dfafa3d2e9db6f3cb5b4bbe4f6c49158b4). The new problem is that the ternary and quinary powers of 2 share a parity constraint. Two real stock boards with exactly the same Hamilton count and opposite seam parity remove it.

**Theorem.** For a,b,c≥1, every odd residue modulo 2^a3^b5^c is the Hamilton path count of arbitrarily large strong tournaments. One can realize it on O(2^a+3^b5^c) vertices. This is finite congruence coverage, not exact integer coverage.

**Stock.** Define Z(X)=Σ_S H(X[S])H(X−S), with H(empty)=1. The following use the lexicographic orientation mask (bit 1 means the lower label points to the higher label):
    
| order | mask | H | Z |
|---:|---:|---:|---:|
|5|41|13|104|
|6|16|17|224|
|6|20|19|256|
|6|81|23|272|
|6|24|23|296|

These pairs follow by the exact ordered-subset path recurrence in the companion proof: start one singleton path at its vertex; for each mask and end vertex append any unvisited out-neighbor; sum over last vertices for each mask and then over complementary masks for Z. On an ordinal sum, both H and Z multiply. Appending t singleton blocks and the two endpoints a→X→b→a makes the board strong and gives H'=H+2^t Z. To see the wrap identity, a Hamilton path using a,b either puts the arc b→a next to itself in the path, separating an ordered pair of complementary old paths (Z), or has endpoints a,b with one old path in between (H). No other adjacency of a,b is possible because their edges to all old vertices are uniform.

**Set the base count while avoiding the two target values.** Work with a≥4, increasing a smaller exponent if needed. Keep exactly one H=23 board, let ε∈{0,1} copies of H=19 fix H_X mod4, and use s copies of H=17 for s∈{0,1,2,3}. In each case solve 13^r17^s19^ε23=u mod 2^a with 0≤r<2^(a−2): the remaining unit is 1 mod4 and 13 generates that group, since v₂(13^(2^j)−1)=j+2. Since 17=1 mod16, r mod4 is the same for all four s. The four H_X values therefore vary by 2^s mod3 and by 2^s mod5, up to fixed nonzero factors (13=1 mod3 and 13=3 mod5). Choose a parity of s avoiding u mod3, and within that parity the two choices differ by a factor −1 mod5, so choose one avoiding u mod5. Every Z factor is a unit at both odd primes.

**Remove the parity obstruction and wrap.** For choices Z₀=272,296 at the final stock board, switching does not change H_X at all. Both values are 2 mod3, while 272=2 mod5 is a nonsquare and 296=1 mod5 is a square. Thus (u−H_X)/Z_X is a unit at both primes and switching the board changes only its quinary quadratic character. Choose the board so the ternary unit is 1 mod3 exactly when the quinary unit is a square mod5. The allowed exponents t of 2 for these units then have the same parity. Indeed unit orders of 2 are 2·3^(b−1) and 4·5^(c−1), from the elementary binomial lifts of 4−1 and 16−1. Their gcd is 2. Consequently exponent CRT gives t≥a satisfying both prescribed unit equations while killing the added term mod2^a. Taking the least solution ≥a gives t<a+4·3^(b−1)·5^(c−1); adding its period gives arbitrarily large boards. Total size is 5r+6(s+ε+1)+t+2. The literal stock values and constructive choices were independently replayed for each odd target at 4≤a≤7, 1≤b≤3, 1≤c≤2: 140,400 targets.

**Scope and sources.** [Transpose collision audit](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) motivates seeking a second observer precisely when the coarse count coincides. [Modular tower/Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) motivates keeping the common exponent separately from the local ranges. [Metagraph H-variance identity](https://github.com/eliottcassidy2000/math/commit/849ebd1dc35d97118796a04959fdac7afea4281c) illustrates why a statistic of H cannot replace the named complementary-path sum Z. The next prime requires preserving more than a shared parity; this proof does not imply independent arbitrary conductors or an efficient exact-count compiler.

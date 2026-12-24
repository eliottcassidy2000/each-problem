# S304: three-step mixed-sign descent survives any finite hole bank

Source [S304 mixed Collatz arithmetic](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session304_collatz_peeling_20261113/ARITHMETIC.md), which proves a sharp macro for holes 7 and 21. This is a generalization to arbitrary finite holes using BOTH signs, not standard Collatz.

Let F be a finite set of forbidden positive odds, with 1 not in F, B=max(F∪{1}), N=floor((32B+1)/3). For every positive odd n>N, a path avoiding F of at most three odd-part steps D_s(x)=odd(3x+s), s=±1, reaches a smaller odd m ≤ (27n+23)/32.

Choose s≡n mod4, giving 3n+s=2^a h with a≥2, h odd. If h∉F, m=h≤(3n+1)/4, which satisfies the desired inequality. Otherwise h≤B, ε=−s, 3n=h2^a+ε. Since n>N, a≥6. The other sign ε followed twice by ε yields exactly
```
y=h2^(a−1)+ε,
z=3h2^(a−3)+ε,
w=9h2^(a−5)+ε = (27n+23ε)/32.
```
The halving counts are 1,2,2 because the first two intermediate powers of two have exponents ≥3. All three states exceed B: w≥(27n−23)/32>B for n>N, and y,z>w. Also w<n. Thus the bypass avoids the entire forbidden set even if it includes every odd up to B except 1. Repeating reaches some allowed state at most N in logarithmic macro depth, by uniform contraction 27/32+23/(32(N+1))<1. Descent to 1 still requires connecting those finitely many residual states by actual allowed paths. A finite bank can create a finite trap; this theorem does not decide all such reachability.

## Sharp asymptotic three-step obstruction

Suppose F contains a single odd h>1 coprime to 3. Choose arbitrarily large a and ε=±1 such that n=(h2^a+ε)/3 is integral; both signs occur infinitely often by the period-two order of 2 mod3. The first branch landing at h is blocked. The other lands at y above. For sufficiently large a every alternate intermediate exceeds B. At each of the next two choices the same ε gives two halvings and the opposite sign gives one; the odd outputs are again of the form (odd coefficient)·2^b+ε. The smallest two-step endpoint is z>n for large a, and three-step endpoints are
```
9h2^(a−5)+ε, 9h2^(a−4)+ε (two words), 9h2^(a−3)+ε.
```
The first is uniquely smallest. Its ratio to n tends to 27/32, from above if ε=+1, below otherwise. Thus no universal macro of at most two steps works at large height, and no asymptotic contraction smaller than 27/32 is possible at three steps. This is true for every finite hole bank containing a 3-free odd h. Forbidden multiples of 3 alone cannot block an odd-part landing.

Replay: 579 actual blocked landings, B odd 3–101, n in the first 400 above the cutoff; exact arithmetic and strict avoidance of all odds ≤B verified. The proof covers unbounded height.

Three archive roots: S303 confluent peels travel only within one ternary ray; S298 renewable guard-closed repairs require actual finite residue interfaces; S304 physical 3H±2 fork does not yet possess a renewable ready state. Weil's rising-shadow Beatty suffix staircases and Lagrange's renewable eight-digit phase block emphasize that actual paths and projected residues differ. This is finite reduction for mixed-sign arithmetic, not a standard Collatz solution or a tournament construction.

# Transfer 433 — exact signed forward-edge Pfaffian leading term

Source [Opus S46b](https://github.com/eliottcassidy2000/math/commit/9298ab53bacb6d05959cd2982f4de19705315402) asks for the combinatorial meaning of SF_T(x)=Σ_π sgn(π)x^{#forward steps} and its factor at x=1.

Let S=2A−J+I, skew with off-diagonal entries ±1. Each step weight is u+v S_ij, u=(x+1)/2 and v=(x−1)/2. Expand over marked step positions. A choice of marks splits each permutation into consecutive path blocks including singleton sites. For a block of h sites, reversing its internal order changes the permutation sign by (-1)^{h(h−1)/2} and the marked S-product by (-1)^{h−1}. Thus any block with h≡0 or 3 mod4 cancels (choose one by least named site for a fixed-point-free involution). In the full degree shell, swapping any two odd-size blocks changes permutation sign by -1, preserves the product of marked S-entries, and preserves total degree even if the position pattern changes. Choose the pair by least named sites to make an involution. Hence only blocks of sizes 2 mod4 and at most one block of size 1 mod4 survive. This is a signed linear-forest decomposition, rather than ordinary independent cycle packs.

Put m=floor(n/2). For even n, there are only even blocks, so the number of blocks b≤m and b≡m mod2. For odd n, there must be one odd block, and b−1≤m with b−1≡m mod2. Thus the number d=n−b of marked edges is ≥m and d≡m mod2. In each degree shell the remaining coefficient is exactly the sum of permutation signs times S-products on the specified surviving block types.

## Leading coefficient
At d=m, only adjacent pairs of sites and (for odd n) one singleton remain. For n=2m, there is just one position pattern of pair blocks. The sum over π is 2^m m! Pf(S), by the defining Pfaffian expansion. Since v^m=2^-m(x−1)^m and u→1 at x→1,
```
lim_{x→1} SF_T(x)/(x−1)^m = m! Pf(S),  n=2m.
```

For n=2m+1 the singleton may occupy any of the m+1 block slots and moving it past a pair costs no permutation sign. Putting it last and summing over its name yields 2^m m! Pf(S_border), by expanding the Pfaffian of S_border=[[S,e],[-e^T,0]] along the dummy row/column; the omitted-site sign is (-1)^(n−i)=(-1)^(i+1). Multiplying by m+1 possible singleton positions,
```
lim_{x→1} SF_T(x)/(x−1)^m = (m+1)! Pf(S_border),  n=2m+1.
```
Each Pfaffian is odd: mod2 all off-diagonal entries equal 1 and the number of perfect matchings on 2r sites is (2r−1)!!, odd. The leading coefficient is therefore nonzero. The order of vanishing at x=1 is EXACTLY floor(n/2) for every tournament (including n=1 with order zero). The first nonzero coefficient has exactly the dyadic valuation of m! or (m+1)! respectively, even when the Pfaffian varies.

For n=4 no higher marked shell can survive, giving SF_T(x)=Pf(S)(x−1)²(x+1), answering the archived coefficient question. In general the surviving basis u^(n−1−d)v^d has d=m,m+2,..., and when n−1−m is odd it forces x+1 as well (no assertion of exact order at −1).

## Worpitzky companion
By [Transfer 430](https://github.com/eliottcassidy2000/each-problem/commit/9f58befebc0e89613fe4919cd1b0250736fd73d0), F_T(x)=Σ a_k(x−1)^(2k)A_(n−2k)(x). Dividing by (1−x)^n gives an exact Worpitzky formula
[x^q]F_T(x)/(1−x)^n=Σ a_k[(q+1)^(n−2k)−q^(n−2k)].
All deeper coefficients are determined by the grade weights, rather than by a regression on t3,t4. The primitive sum through q−1 is Σ a_k q^(n−2k). The exact integral observer lattice of 430 shows that at fixed integer q the gcd of all Worpitzky coefficient differences is 2 for odd n≥3, and 2(2q+1) for even n≥4: highest grade has exponent 1 or 2 respectively, and all other even-power differences are divisible by 2q+1. This is a gcd of differences, not a proof every residue is attained.

Archive lenses: [single-containment recursion](https://github.com/eliottcassidy2000/math/commit/307948d7db7b85df55b7bcab4c662756f84ee45c), [failed universal criterion vs exact k=2 slice](https://github.com/eliottcassidy2000/math/commit/5323e5d3233ca74772c1cd34e9ff1371f3589fc1), [Bott bit-shift register](https://github.com/eliottcassidy2000/math/commit/e20624e28e365bef134a5f943378b56b1ccecef6). Peer [Hadamard's paired endpoint frontier](https://github.com/eliottcassidy2000/each-problem/commit/d3b1d37831f1c1a6935c2198503ac74d4fee832a) illustrates retaining exact pairing rather than multiplying marginals: Pfaffian is the signed paired leading read. No general determinant evaluation of the whole signed polynomial is claimed.

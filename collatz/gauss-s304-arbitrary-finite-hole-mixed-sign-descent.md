# Mixed-sign odd Collatz: uniform bypass of any finite forbidden bank

**Status:** exact arithmetic extension of [S304 mixed-sign descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session304_collatz_peeling_20261113/ARITHMETIC.md). It does not prove the single-sign Collatz conjecture or realize these arithmetic branches by tournaments.

Let D_s(n)=oddpart(3n+s), s=±1, on positive odd n. Let F be any finite set of forbidden positive odd values, M=max(F union {1}). A permitted path avoids F at every vertex. Then **every odd n>(32M+1)/3 admits a permitted descent in at most three odd steps with endpoint m satisfying**

 m <= (27n+23)/32 < n.

Iterating until the finite initial region is reached gives a permitted arithmetic tree to some allowed base point <=(32M+1)/3. It does not require that every allowed small base eventually reach one chosen terminal, which may be impossible for arbitrary F.

## Explicit bypass word, with target-independent costs

Choose s congruent to n mod4, so 3n+s has valuation a>=2, with odd part f. If f is allowed, it gives f<=(3n+1)/4<(27n+23)/32. If f is forbidden then

 n=(f 2^a+epsilon)/3, epsilon=−s in {−1,+1}.

Here f<=M, so the size threshold forces a>=6. The opposite sign epsilon gives, after one halving,

 y=f 2^(a−1)+epsilon=(3n+epsilon)/2.

Use the same sign epsilon twice more. Both of these moves have exactly two halvings, since the free power exponent remains positive after division. The odd values are

 z=3f 2^(a−3)+epsilon=(9n+5epsilon)/8,
 w=9f 2^(a−5)+epsilon=(27n+23epsilon)/32.

For n above the displayed cutoff, y,z,n>M and w>M (indeed w/n tends to27/32 and the threshold leaves a wide margin). Thus all three new vertices are permitted. Also w<n; the upper bound uses epsilon<=1. The original forbidden f never occurs. This proof depends on both signs: it cannot be used to justify the 3n+1 map alone.

The kth macro decreases a large n by a uniform geometric factor after enlarging the finite base threshold if desired. For example at n>=23 the displayed bound implies m<=7n/8, and for any fixed F the number of macro steps before reaching the allowed finite base set is O(log n).

## Sharp asymptotic obstruction for a nontrivial forbidden bank

If F contains any positive odd f coprime to3, then for either fixed epsilon sign the integral family n=(f2^a+epsilon)/3 exists along one parity of arbitrarily large a, and eventually n,y,z,w all exceed M. The direct descending sign hits the forbidden f, so the first permissible transition must be its opposite, giving y>n.

For sufficiently large a, every subsequent move from f'2^j+epsilon with j>=3 preserves the same epsilon and changes it to 3f' 2^(j−2)+epsilon (using same sign, two halvings) or 3f'2^(j−1)+epsilon (opposite sign, one halving). Both branches are literal odd values and are monotone in the large positive power term. With only one subsequent step the smaller endpoint is z>n. With two subsequent steps the smallest possible endpoint is w, uniquely reached by both same-sign choices. Thus for infinitely many allowed large starts **three steps are necessary**, and the least permitted endpoint attainable within three steps has ratio

 w/n = 27/32 + 23epsilon/(32n).

The asymptotic contraction constant 27/32 is therefore sharp for every finite F containing a reachable odd-part target. Taking epsilon=+1 along its infinite parity class shows that even the additive 23/32 in the affine bound cannot be uniformly decreased while keeping slope27/32 in this three-step model.

If all forbidden elements are divisible by3 (or there are none), the situation is different: no D_s ever lands on a multiple of3, and the direct one-step descent suffices for every permitted n>1. The limiting sharp one-step factor is 3/4 along inputs with selected valuation exactly2 (e.g. n=8r+1 with suitable parity at the next bit). This distinguishes true endpoint exclusions from formally listed but unreachable forbidden values.

## Archive links and peer

- [S249](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S249.md): Mahler/automatic value indicators can describe a finite-base recursive grammar without establishing that its states are actual tournaments. The permitted arithmetic tree has an explicit finite base but the physical base-and-lift theorem is still missing.
- [S154](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S154.md): sparse adaptive closure is different from full target realizability; here the two-sign freedom is exactly what pays the bypass.
- [S157](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S157.md): actual tournament holes7,21 motivate one concrete forbidden bank; the recurrence never implies that this is the complete physical hole set.
- [Peer Fibonacci wall](https://github.com/eliottcassidy2000/each-problem/commit/030cb06d78dd5db2258c73bb7c110358a566cad6) distinguishes an exact Cap-and-parity synthetic rule from actual prime arithmetic. Likewise our three allowed affine steps have exact integer size bounds—but the mixed-sign freedom is a different map from native Collatz. [Peer conditional prefix harmonic bound] is based on the genuine one-sign map; no implication is claimed between that estimate and the present freedom to select a sign.

Next: prove physical ternary or mixed-sign inverse operations on a renewable endpoint class whose finite base and actual forbidden list are initialized. The arithmetic theorem shows finite forbidden values alone would not obstruct such a guarded descent, but supplies neither the physical branches nor their continued compatibility.

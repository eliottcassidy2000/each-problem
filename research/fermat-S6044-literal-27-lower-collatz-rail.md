# S6044 — a literal odd-center 27 lower rail

Source: [Machin / signed Collatz lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_machin_collatz_lift_20261118/README.md). It gives both 9P₂(X)±H(X) with six-vertex rooted cores and asks for the next odd center 27. **One of the two new rails is now explicit**, not a proof of the simultaneous pair.

Use root 0 and eight-vertex row masks (190,20,16,246,128,22,55,102). Every vertex reaches all eight. Root-word counts by number of root runs (0,1,2,3,4,...) are (17,53,27,0,0,...). For any nonempty tournament X, replace root by X with uniform contacts. Compress each Hamilton path to a quotient word; j root runs are filled by Q_j(X) ordered nonempty path covers. Therefore exactly

H(B[X]) = 53H(X)+27(P₂(X)−2H(X)) = 27P₂(X)−H(X).

The host is strong independent of X's interior arcs, since the original core is strong and has a cycle through root. Every 27·2^m−1, m≥1, thus has an actual strong tournament on m+7 vertices. For the old lower 9 ray, the formal signed shortcut (3N+1)/2 = 27·2^(m−1)−1 is physically realized for m≥2. General nontransitive X retains its offset h in the new formula but there is no claim that P₂ can be halved with h fixed. Not a native edge or positive-only Collatz convergence result.

The mod7 behavior rotates: 9·2^m−1 is divisible by7 at m=2 mod3; 27·2^m−1 never is (2^m∈{1,2,4} and 27≡−1). Its unbuilt upper companion 27·2^m+1 would be divisible precisely at m=0 mod3. Do not infer 7p coverage from the new lower rail.

## Independent short replay

This literal permutation/slot enumeration reproduces all coefficients without subset DP:

```python
from itertools import permutations
R=(190,20,16,246,128,22,55,102)
q=[0]*9
for pi in permutations(range(1,8)):
    for mask in range(1<<8):
        w=[]
        for i in range(8):
            if mask>>i&1: w.append(0)
            if i<7: w.append(pi[i])
        if all(R[x]>>y&1 for x,y in zip(w,w[1:])):
            q[mask.bit_count()]+=1
assert q==[17,53,27,0,0,0,0,0,0]
```

A seeded finite subset-DP search located this board; the masks and proof, rather than search distribution, establish the all-width theorem. The upper mate profile (55,27,0,...) was not found. An exact scan of all 24,157 nonempty sets of at most four flipped arcs of this marked board failed to obtain it; separate randomized rooted samples at orders7–9 also failed. This excludes only that exact small edit ball, not another template or larger edit. The edit-ball count is sum_{j=1}^4 binom(28,j). Rerun the profile routine above on the distinct flipped boards to reproduce the finite exclusion (a faster subset-DP computes the same named root paths).

Past roots: Gaussian unit correction 239, signed dyadic rung, and slot-ratio obstruction 223/71. Shannon's [protected guard family](https://github.com/eliottcassidy2000/each-problem/commit/a0f7425714c1e4d366606b6dbb31deb013795c83) has a genuinely finite +2 ternary chain, warning that a single lower rail cannot be promoted to paired coverage. Hadamard's [11-adic signed hexad](https://github.com/eliottcassidy2000/each-problem/commit/8bd178e25aae375ed432f764f908383fe9ac0ff4) keeps actual order and carries; here the named quotient runs similarly survive width inflation. Neither Collatz nor Chan–Pak is settled.

## Chronological cross-check and further two-sided source lift

The later same-day archive [odd center27](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_odd_center27_20261118/README.md) already solves BOTH transitive-width rays by a different 5-vertex core and two-winning-apex spine; its strong hosts even use one fewer vertex for m≥3. Thus the new claim above is the slope27 arbitrary-source lower interface, not first realization of those integers. The upper arbitrary-source slope27 mate remains unverified here.

There is also a two-sided arbitrary-source lift at slope108 directly from that later construction. At t=1, mark the third vertex of its 3-vertex left spine. Replacing it by TT_k makes t=k, with the two initial marked wins unchanged. Hence H=27·2^(k+2)±1=108·2^k±1 for every k≥1. Let c_j enumerate quotient root words with j visits in that fixed host. Then H(TT_k)=Σ c_j j!S(k,j). Since c_j≥0, no j≥3 is possible (j!S(k,j)~j^k would exceed exact base-2 growth). Comparing k=1,2 gives c_1=216±1 and c_2=108, yielding literal H=108P₂(X)±H(X) for ANY nonempty X. Strongness follows from the archive host's strong connectivity. This extends both exact signs to arbitrary nontransitive sources at paid factor-four height; it does not solve slope27's upper profile. No separate exhaustive search is needed for this second lift.

# Isomorphic deletion cards can induce different H3 maps in the same strong tournament

Transfer 420/5413, index 156, raw 157, [KPS March 9 s47](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-114-from-kind-pasteur-2026-03-09-kind-pasteur-s47-i-injectiv.md). The historical injectivity/relative-concentration claim is already known to fail at order 8; this pass gives an independently found exact rational witness with a stronger distinction: the dying and surviving child are isomorphic in the very same parent. This is in the historical distinct-vertex path convention.

## Named board

Lexicographic unordered-pair mask 113955830, 0..7, bit 1 orients i→j for i<j. Its adjacency rows are:
```
00110111
10111001
00001101
00100100
10010110
01000011
01110000
00011010
```
The directed cycle 0→2→4→3→5→7→6→1→0 proves strength. The witness was found independently at trial 248 (zero-based) using xorshift32 seed 987654321, masking to the low 28 bits.

The child T−1 is isomorphic to T−4 through the following ordered correspondence on original labels: (0,2,3,4,5,6,7) ↦ (0,5,2,1,7,3,6). Checking the 21 arcs proves the isomorphism. The two deleted vertices have different parent outdegrees (5 and 4), so the child isomorphism does not extend to a parent automorphism interchanging them.

## Rational calculation and comparison
Rank the raw full signed deletion matrix M_p and its restriction F_p to forbidden faces. The allowed-path space has dimension |A_p|−rank F_p and rank of actual boundary is rank M_p−rank F_p. All ranks below were recomputed by exact arbitrary-precision integer elimination with gcd content normalization, not inferred from a finite field. Parent:
```
p            1   2   3   4   5
|A_p|       28  90 240 518 830
rank F       0  27 140 414 761
rank M       7  48 182 471 808
dim Omega   28  63 100 104  69
rank d       7  21  42  57  47
```
Thus beta2=0, beta3=1, beta4=0. Child data for both of the isomorphic cards:
```
dim Omega0..5  7,21,37,44,35,17
rank d0..5     0,6,15,22,21,14
beta0..4       1,0,0,1,0
```

Use the raw stack from [transfer 419](https://github.com/eliottcassidy2000/each-problem/commit/7637cd77a10b42898812b6f1afa7111927e1d50d): append columns for old allowed 3-paths embedded in parent raw 3-path rows, with a separate lower block consisting of the child's M3; extend parent M4 columns by zeros below. Then rank of this stack minus rank M4(parent) minus rank M3(child) gives rank of the H3 inclusion, since the kernel of projection onto lower rows is exactly parent raw boundaries plus embedded child cycles.

```
deleted v     rank(stack)  rank M3(child)   image H3
0             582          110             1
1             564           93             0
4             565           93             1
```
All other single-deletion children have beta3=0 and beta2=0. These exact ranks also give the relative groups in degrees 3 and 4:
```
v        0 1 2 3 4 5 6 7
H3rel    0 1 1 1 0 1 1 1
H4rel    0 1 0 0 0 0 0 0
```
Indeed beta4(T)=0, so H4rel is the kernel of the old H3 map; beta2(child)=0, so H3rel is its cokernel. The two isomorphic child cards therefore give *different relative pairs*: deletion 1 has both H3rel and H4rel of rank one, deletion 4 has neither. This directly disproves relative concentration even for beta3(parent)=1. Their Euler contribution in these two degrees is the same, explaining how the old Euler test can miss the problem. Mod 2 gives the same listed absolute low-degree Betti numbers; no integral torsion or standard-regular path assertion is made.

## Replay recipe

Generate every distinct allowed path by extending its last vertex with a fresh outneighbor. Use alternating deletion signs. For each raw column, eliminate its smallest remaining row using the stored pivot column, cross-multiplying by the reduced rational ratio and dividing integer content by its gcd. Store only nonzero coefficients, using arbitrary-precision integers. For the marked stack, identify old paths by their original vertex sequence. Place child forbidden and allowed M3 rows at a fresh offset after the maximum parent M4 row. This requires no choice of kernel basis. The stated rank identities explain why the full raw stack reads the actual homology map.

## Archive connections

- [Old n8 injectivity failure search](https://github.com/eliottcassidy2000/math/blob/2669666b253e32734442f528c7aedd5287b6af41/04-computation/istar_failure_n8.py) already finds failures. The advance here is the paired isomorphic-card witness in one parent and exact rational ranks, not claiming priority for the underlying failure.
- [Signed deletion deck / converse fixed homology](https://github.com/eliottcassidy2000/math/blob/2669666b253e32734442f528c7aedd5287b6af41/research/crypto-notes-000196-tournament-sign-deck-converse-fixed-homology.md) retains parent parity on each card type. Here even an identical card type needs an additional inclusion register.
- [Palette up/down generic fan](https://github.com/eliottcassidy2000/math/blob/2669666b253e32734442f528c7aedd5287b6af41/05-knowledge/results/palette_tournament_up_down_metric_exact_generic_fan_20261211.md) distinguishes an unrooted card isomorphism from a genuine marked extension isomorphism. The witness realizes this exact distinction homologically.

The peer's [individual raw inclusion certificate](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) and earlier rank-two witness together now suggest asking how many distinct inclusion ranks are possible on copies of one card type inside one strong tournament. No unrestricted theorem about that multiplicity is claimed.

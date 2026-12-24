# An explicit strong eight-site rank-two H3 witness with one deletion-invisible direction

Transfer 419/5413, index 155, raw 156: [KPS March 9 s46](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-104-from-kind-pasteur-2026-03-09-kind-pasteur-s46-beta3--1.md). The source's LES induction depends upon the relative H3 bound and a good vertex. Later [THM-110](https://github.com/eliottcassidy2000/math/blob/43762048c7a3708e5c2d5f4e8612721bdf0e9b82/01-canon/theorems/THM-110-beta3-leq-1.md) already withdraws the universal beta3≤1 claim; [THM-123](https://github.com/eliottcassidy2000/math/blob/43762048c7a3708e5c2d5f4e8612721bdf0e9b82/01-canon/theorems/THM-123-beta3-leq-1-proof-architecture.md) records the n=8 failure. This is an independent explicit rational replay, plus a joint marked deletion-image refinement. Also note S46 already records a Boolean odd Betti failure in degree five at n=9, so transfer 418's high-rank ordered-join examples are amplification, not the first Boolean failure.

## Witness and exact ranks

Historical distinct-vertex path convention, coefficients Q. Number vertices 0..7. Let x→y for x<y when the corresponding bit in lexicographic unordered pair order is set in mask 91416024. Equivalently the adjacency matrix is

```
00001101
10110100
10011101
10000011
01010101
00010001
11101100
01000010
```

The directed Hamilton cycle 0→4→1→2→5→3→7→6→0 proves strong connectivity. The mask was found at zero-based trial 1367 of a xorshift32 walk seeded 12345, each output restricted to its low 28 bits. The modular search did not certify rational rank; the independent fraction-free exact elimination below does.

For raw allowed p-path columns A_p, let M_p be their full alternating-face boundary in the union of allowed and forbidden rows, and F_p its forbidden restriction. Then dim Ω_p=|A_p|−rank F_p and rank d_p=rank M_p−rank F_p. Exact data:
```
p            1   2   3   4
|A_p|       28  88 230 484
rank F       0  25 131 382
rank M       7  46 173 437
dim Omega   28  63  99 102
rank d       7  21  42  55
```
Hence (β0,β1,β2,β3)=(1,0,0,2). Every forbidden pivot is a unit; full M4 uses two nonunit pivots after content normalization, with largest intermediate magnitude 32. GF(2) also gives β3=2. No integral torsion or standard regular-convention claim follows.

## Relative H3 and marked images

The child data by removed vertex are:
```
v     dim Omega2,3,4     rank d2,3,4    beta2,3
0     38,48,40           15,23,25       0,0
1     37,41,28           15,22,19       0,0
2     39,49,37           15,24,24       0,1
3     37,41,28           15,22,19       0,0
4     38,48,40           15,23,25       0,0
5     39,49,37           15,24,24       0,1
6     35,33,17           15,20,13       0,0
7     35,33,17           15,20,13       0,0
```
All children have 7 vertices, 21 arcs, rank d1=6. Six good vertices therefore give H3(T,T-v)=Q² by exactness, directly falsifying the relative bound even restricted to good vertices. For v=2,5 the individual inclusion has rank one but their **combined image still has rank one**. Here is a raw rank certificate avoiding selection of any kernel basis.

Let E_v embed the literal allowed 3-paths of the child into the parent's allowed 3-path rows. Let N_v=M3(child) in its full raw boundary coordinates. Form the block matrix
```
        M4(T)  E_2  E_5
           0   N_2    0
           0     0  N_5
```
where E_v is padded with zeros on forbidden parent rows. Projecting this column space to the two lower blocks gives ranks rank N_2+rank N_5. Its kernel contains exactly the image of M4 and the embedded child cycles. Since each embedded child cycle is an allowed parent cycle, rank(M4 + child cycles)−rank M4 is precisely the rank of their combined homology image: intersecting im M4 with allowed parent rows is exactly im d4 (the F4 constraints enforce this). Thus the combined image rank equals rank(block)−rank M4−Σrank N_v. Separately each block rank is 544, while rank M4=437 and rank N_v=106. Joint block rank 650 gives 650−437−212=1. In particular the quotient of H3 by the span of *all* single-vertex deletion images is Q, and the two nonzero child image lines coincide. The relative H3 ranks are (2,2,1,2,2,1,2,2). This is stronger than comparing Betti numbers or even individual image ranks.

## Reproduction

List distinct allowed paths lexicographically by their successive vertices. Form signed boundary columns deleting one position at a time. For each column, eliminate its smallest remaining row using the stored pivot column; cross-multiply with gcd cancellation, divide integer content, and check safe exact integer bounds at each multiplication/subtraction. This gives rational ranks in the tables. The combined rank uses independent lower-row offsets for each child; use original vertex names when embedding E_v. All joint calculations have maximum tracked intermediate magnitude 32.

## Archive links

- [THM-123's Paley deletion connecting-map exception](https://github.com/eliottcassidy2000/math/blob/43762048c7a3708e5c2d5f4e8612721bdf0e9b82/01-canon/theorems/THM-123-beta3-leq-1-proof-architecture.md) establishes why individual marked maps have to be kept. The old universal relative bound is now explicitly false on six named deletions.
- [Adaptive metagraph reformulation audit](https://github.com/eliottcassidy2000/math/blob/43762048c7a3708e5c2d5f4e8612721bdf0e9b82/05-knowledge/results/adaptive_metagraph_reformulation_20261103/HISTORY.md) separates a target-realization read from raw numerical agreement. Here it is the joint-span read that matters.
- [Beta1 cocycle restriction](https://github.com/eliottcassidy2000/math/blob/43762048c7a3708e5c2d5f4e8612721bdf0e9b82/04-computation/beta1_cocycle_restriction.py) motivated keeping the very same old vertices when comparing maps, not just counting their live cards.

Compare the peer's [four raw boundary ranks](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece): the same stack logic now records the intersection of two nonzero image lines. The open next question is whether this joint deletion-invisible rank can grow arbitrarily in actual strong tournaments (or what the sharp bound is). No claim of n=8 minimality from this replay alone.

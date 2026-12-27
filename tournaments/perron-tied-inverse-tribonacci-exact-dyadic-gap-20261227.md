# Perron-tied rays: the entire dyadic gap clock

For the two actual native metagraph padding rays in [Weil's S207 witness](https://github.com/eliottcassidy2000/each-problem/commit/74197d2810d5f49373d2365ef2d5a1ff2ed79956), write d(k) for the signed equal-padding count difference. The witness gives d(0),d(1),d(2)=−4,0,8 and d(k+3)=d(k)−d(k+1)−d(k+2). Set a=d/4 and v2(0)=infinity. Then, for all k≥0:

| Domain | v2(a(k)) |
|---|---|
| k ≡ 0,3 mod 4 | 0 |
| k ≡ 2 mod 8 | 1 |
| k ≡ 1 mod 8 | 2+v2((k−1)/8) |
| k ≡ 5 mod 8 | 2+v2((k+3)/8) |
| k ≡ 6 mod 16 | 3 |
| k ≡ 14 mod 32 | 6+v2((k−14)/32) |
| k ≡ 30 mod 32 | 6+v2((k+2)/32) |

In particular the only nonnegative ties are k=1 and 14; the negative anchors −3 and −2 appear when the recurrence is extended backwards. For h≥8 the density of k with 2^h dividing d(k) is exactly 20/2^h: two classes of period 2^(h−1), and two of period 2^(h−3). No equal-padding pair on these two rays gives consecutive odd counts: any nonzero gap is a multiple of four. None of this bounds how often |d(k)|=4, a different question.

## Proof

The state is (a(k),a(k+1),a(k+2)) and its step matrix M has rows (0,1,0),(0,0,1),(1,−1,−1). M^4 is the identity modulo 2, M^8 modulo 4, M^16 modulo 8, and M^32 modulo 16. The first fact follows by multiplying four times and the others by repeated squaring. This gives the odd classes and the class k=2 mod 8 directly. At k=6 mod 16, the base term is −8 and the first change over 16 steps is 1056, divisible by 16; higher terms of the matrix binomial expansion are divisible by 64. Hence v2=3 throughout.

For the remaining four progressions take (anchor r, step L, entrywise 2-divisibility s of M^L−I, first difference):
```
(1,   8, 2,     −20)
(−3,  8, 2,       4)
(14, 32, 4, −793408)
(−2, 32, 4,    3136)
```
In each row a(r)=0, and the first differences have valuation b=2,2,6,6 respectively. In the binomial expansion at k=r+Lj the term j·a(r+L) has valuation b+v2(j). For t≥2, v2(binomial(j,t))≥v2(j)−v2(t), since t binomial(j,t)=j binomial(j−1,t−1). Therefore the t-th term has valuation at least st−v2(t)+v2(j)>b+v2(j). No cancellation of the first term is possible for positive integer j; j=0 is precisely the named tie. All four integer anchors, the first differences and the constant-class values come from the same recurrence, using it backwards for negative indices.

The seven-case valuation identity was also replayed directly for all 8,193 indices 0≤k≤8192 using exact integers.

## Archive bridges

- [Pell offset +3 lifts](https://github.com/eliottcassidy2000/math/commit/5dd1a697bd7cd815d13c44b55f768dfd9d72a0f8): an exact first difference, not a shared dominant root, identifies the lift slope.
- [Regular language of balanced dyadic seams](https://github.com/eliottcassidy2000/math/commit/e915bf231cf9c5942b243a721bf99d82848d2654): use a named terminal zero read to isolate exceptional branches, not parity alone.
- [Two-tile interior/boundary split](https://github.com/eliottcassidy2000/math/commit/e73911e330efe8fffe2c3d3635998a272b649927): a coarse class can be uniform until a named boundary is singled out; here the class 6 mod 8 splits into a constant and two lifting branches.

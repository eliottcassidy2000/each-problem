# Order-seven Kendall–Wei refinement: sharp seventh-power single read
Pass 101, record 3812, [Boxeph S31](https://github.com/eliottcassidy2000/math/blob/7753aeca76421605bb262f1899a100f07a47d554/agents/broadcast/MSG-2317-from-boxeph-2026-07-16-boxeph-2026-07-16-s31-j6-har.md). The archival question was which entrywise power-invariant separates the 31 surviving cospectral score-of-scores pairs. This exact finite census answers it, and distinguishes independent sorted vectors from preserving vertex alignment.

For each 7-vertex tournament take its integer adjacency characteristic polynomial p, sorted score vector d=A1, and sorted walk-score vectors v_j=A^j1. For jointly marked prefix read use the multiset of seven vertex tuples (v_1(i),...,v_j(i)).

## Results
All 2²¹ labeled tournaments orbit-marked under S7 give exactly 456 representatives. The number of nonisomorphic pairs with equal p and equal d is 256, as in the archive.

|read through depth|1|2|3|4|5|6|7|
|---|---:|---:|---:|---:|---:|---:|---:|
|separate sorted vectors together|256|31|7|0|0|0|0|
|joint vertex tuple prefix|256|30|6|0|0|0|0|
|just one sorted v_j (plus p,d)|256|31|14|8|2|2|0|
|joint pair (d_i,v_j(i)) (plus p,d)|256|30|10|8|2|2|0|

Thus **depth FOUR suffices and is necessary** for the consecutive prefix. More unexpectedly **the seventh walk-score vector alone, appended to p and scores, separates every order-seven class**. It is the first power with this single-extra-read property among j=2..7. All lower single reads have genuine collision pairs. The joint score/second-score marking resolves one more pair than separate sorting, but does not reduce the minimum depth of a complete prefix. This is a census for n=7, not a universal bound on arbitrary n. Regular boards have v_j=d^j1, and full reconstruction in larger n would require an independent argument.

## Explicit depth-three counterexample
Encode bit k=1 for i→j, k in lex order i<j. Masks 9657 and 1329 are orbit-distinct and have common p,d and both independently sorted v2,v3:
d=[2,2,3,3,3,4,4]; v2=[5,7,7,8,10,10,12]; v3=[17,20,22,22,27,29,30].
Their v4 are [49,57,61,68,72,86,88] and [49,52,66,68,77,81,88]. This witnesses the independent prefix cutoff. The joint prefix has six failures at depth3, separately established by the full orbit census.

## Exact reproducible algorithm (language-independent pseudocode)
```
edges = [(i,j) for i in 0..6 for j in i+1..6]
seen = bitset(2^21)
rows = []
for mask in 0..2^21-1:
    if seen[mask]: continue
    A = tournament_from_upper_bits(mask)
    for permutation in S7:
        mark seen[upper_bits(relabel(A,permutation))]
    tr[k] = trace(A^k) for k=1..7
    c[0]=1
    for k in 1..7: c[k] = -sum(c[k-i]*tr[i] for i in 1..k)/k
    v=ones(7)
    for j in 1..7:
        v=A*v
        columns[j]=v
    store(c, sorted(columns[1]), separate sorted columns,
          sorted row tuples across prefix and marked pairs)
bucket by (c, sorted(columns[1]))
for each unordered pair of distinct orbit representatives in each bucket:
    for j in 1..7:
        count if all separate sorted columns through j equal
        count if all named vertex tuple prefixes through j equal
        count if sorted columns[j] equal
        count if multiset(zip(columns[1], columns[j])) equal
```
All operations are integers (division in Newton recurrence exact). The orbit marking, rather than a spectral hash, is what certifies nonisomorphism. In the seven-node range no floating eigenvalue computations are used. Two independent passes reproduced the 456 classes and 256 pairs; the second pass checked all singleton menus and found only j=7 is a separating singleton among j≤7. Actual bit ordering and counterexample supplied above.

## Structure connections
- [S30 exponential strong H-fibers](https://github.com/eliottcassidy2000/each-problem/commit/6d24e7d149113a471f39e4809d5ca78b7c074fc8) proves adjacency spectrum + score + H can share exponentially many strong boards; additional entrywise information is genuinely necessary.
- [S312 score second moment compression](https://github.com/eliottcassidy2000/each-problem/blob/main/research-ledgers/euclid-math-archive-rotation-20261223.md) and [S319 theta projection collision](https://github.com/eliottcassidy2000/each-problem/commit/d4db49414569fd290c4cef07f9b04b247df2d1a8) both separate unmarked distribution from joint mark.
- [S318 Landau corona](https://github.com/eliottcassidy2000/each-problem/commit/48d407e7cd0e2e665d6fa5b4519955a70fea8045) explains why even perfect scalar score admission cannot substitute for a structural read.
- Peer S277's all-ones skew spectral measure is aggregate; here the entire vector v_j is used. Peer S203 requires nine physical coordinates with Smith precision, and peer S5950 hidden signed population modes similarly require retaining named tuple alignment.

The archive's j=6 fragmentation sweep was stopped due to projected runtime; this session does not resurrect or claim completion of that LRC search. Only the order-seven tournament census is closed.
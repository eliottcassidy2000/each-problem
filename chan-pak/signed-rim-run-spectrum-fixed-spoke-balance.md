# Exact run spectrum of the first candidate rim-shape coefficient

For an indexed cyclic binary spoke word s_i∈{−1,+1}, put C_j=Σ_i s_i s_(i+j) and S=2C_2−6C_1. The [random-chord perimeter model](https://github.com/eliottcassidy2000/each-problem/commit/2083ba1931700df81e9dda7fc585b0c30792024c) separates imbalance from shape. Here is the exact, unconditional optimization of S; interpreting S/(N)_4 as the first shape-sensitive coefficient in the actual random-chord mean uses the separately derived perimeter expansion. This note does not establish that expansion or an exact finite-order optimizer of the full mean.

Fix a plus spins and b minus spins, n=a+b, a,b>0. Suppose there are r runs of each sign, and let t count the singleton runs of both signs. Write e_i=1[s_i≠s_(i+1)]. There are 2r changed edges, Σ_i e_i e_(i+1)=t (the intervening vertex is a singleton), and the number of disagreeing distance-two pairs is 4r−2t. Consequently
```
S = −4n + 8(r+t).
```

For a sign with q spins in r runs the exact maximum possible singleton count is r−1[q>r] (put any surplus in one run). The minimum is max(0,2r−q) (send one extra spin to as many runs as possible before using any extras again). The maximum and minimum attainable r+t at fixed r are thus
```
3r−1[a>r]−1[b>r],
r+(2r−a)_++(2r−b)_+.
```
Both are strictly increasing as functions of admissible integer r. With m=min(a,b) this gives
```
S_max = −4n+8(3m−1[a≠b]),
S_min = −4n+8(1+1[a=1]+1[b=1]).
```
Maximum: isolate every minority spin, and concentrate all excess majority in one run. At balance this is strict alternation. Minimum: make one contiguous run of each sign. These descriptions are necessary as well as sufficient because the two per-r bounds are strict across r. There are exactly n labeled minimizing words, and n maximizing words off balance, or two at balance. If a or b is zero, the sole word has S=−4n.

## The whole finite law

Define A_(q,r)(z)=[x^q](z x+x²/(1−x))^r. Then the coefficient generating function for r+t on all indexed cyclic words of this balance is
```
Σ_(r=1)^m (n/r) z^r A_(a,r)(z) A_(b,r)(z).
```
A word gives r choices of a marked plus-run start; conversely choose its physical start in n ways and the ordered plus/minus run compositions. The variable z marks singleton runs, with the extra z^r to register the number of run pairs. The factor n/r is valid for indexed words even when they are periodic; no assumption of free rotation is needed.

An independent literal sweep over all 131068 binary cyclic words at lengths 2..16 matched both extrema and equality counts. In particular many nonextremal shapes can have the same first coefficient. If the normalized mean expansion has a uniform O(n^−4) remainder after its S/(N)_4 term, the sharp first-order interval over all words of the fixed balance uses these two explicit endpoints. One unit of r+t costs only 8/(N)_4, the same order as that remainder; it would be wrong to infer the unique exact finite-order extrema from the expansion alone.

### Three archive links
- [Balanced-cluster entrant/leaver ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10270-L10281): use boundary events instead of retaining every named site, just as changed edges reduce S to the run statistic.
- [Six-runner block and union-density wall](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L30110-L30120): a sharp local count can leave a genuinely coordinated residual; here curves with the same (r,t) need a higher-order read.
- [Endpoint-transfer rank separation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60390-L60396): a marked quotient read need not recover the full fiber; the n/r quotient explicitly keeps the marked start measure.

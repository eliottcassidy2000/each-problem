# Priority Collatz and Chan–Pak — literal exponent swap and constant-state two-apex coverage

## Exact equal-length adjacent valuation swap

For ordinary accelerated odd Collatz C(x)=(3x+1)/2^v2(3x+1), take k named valuations e_0,..,e_(k−1)>=1, E_j=Σ_{l<j}e_l, E=E_k. Then 2^E y=3^k x+B where B=Σ_(j=0..k−1)3^(k−1−j)2^E_j. Swap unequal adjacent e_i=a,e_(i+1)=b, preserving the remainder and the prefix. Only E_(i+1) changes: ΔB=3^(k−2−i)2^E_i(2^a−2^b). Thus two such tapes can meet at the *same* odd endpoint after k odd steps iff

**2·3^(i+1) divides |a−b|**.

Necessity: difference in x must be integer, so 3^(i+2)|2^a−2^b. The order of 2 mod 3^r is exactly 2·3^(r−1) by LTE. Sufficiency: choose odd y solving 2^E y≡B mod3^k (an infinite progression mod2·3^k). Then both inverse seeds are integers, odd, and positive for large y. For each suffix, integrality follows by reducing the total equation mod successive powers of 3; division by odd 3 preserves oddness after subtracting 1 from 2^e·odd. Hence every valuation is exact and the endpoint genuinely shared. The signed start difference is ΔB/3^k up to which tape is subtracted; absolute difference=2^E_i |2^a−2^b|/3^(i+2). For i=0 a=1,b=7 the seeds 483 and 469 first meet at 17 after two odd transitions (483→725→17, 469→11→17). If the cap on valuations is <=2·3^(i+1) no unequal adjacent swap can merge. This exact ternary depth tariff is not a criterion for arbitrary permutations of many valuations, where concurrent changes can cancel.

Replay 25560 exact modular comparisons, 1044 admissible; i=0..4, a,b=1..72 distinct. Separate contextual correction: the peer's local carry bound k/(3Y) and Rhin bound give k^15<=3Y/500 as a safe short-observation horizon, stronger than the previous counting-tail horizon for local comparisons. The latter still describes the high-segment tail but should not be the primary local gate. [Peer's fractional-octave improvement](https://app.slack.com/archives/C0CR5PHT4LR/p1798473925682579) uses a sharper published but nonexplicit asymptotic logarithmic estimate; no global descent follows.

## A constant 18-state compiler for genuine two-apex tournaments

Let the remainder be transitive on m ordered sites. Orient apex X→Y; each site carries one of four symbols (a,b) giving X→v, Y→v. For a fixed apex order, every Hamilton path consists of three increasing chunks before, between, and after the apices. Assign each site to exactly one chunk. Each chunk has state: first two chunks 0 empty, 1 nonempty with last-site contact legal, 2 nonempty with last contact illegal; last chunk 0 empty/1 nonempty. Scan the remainder in increasing order.

For apex order X,Y, transition from (A,B,C) on symbol (a,b):
- append to chunk A: state becomes (1 if a=0 else 2,B,C).
- append to B: permitted if B!=0 or a=1; becomes (A,1 if b=0 else 2,C).
- append to C: permitted if C!=0 or b=1; becomes (A,B,1).
Initial (0,0,0)=1. Add rather than overwrite when multiple assignments reach the same state. At the end take A,B∈{0,1}, C∈{0,1}. For order Y,X swap a,b and require B=1 at the end because direct Y→X is forbidden. Sum both counts. This is a literal bijective compiler with 18 states per order, not enumeration of arbitrary Hamilton permutations. A nonempty chunk remembers only its latest endpoint and whether the first endpoint was legal when opened.

Exact independent subset DP agrees on all 1,365 contact words with m<=5. Exhaustive shared-prefix recursion through m=11 visits 5,592,405 words including the empty word; integer counts <2·3^11. The following columns are m, distinct H at that length, max H, first missing odd integer excluding 7 and 21 (up to max; if beyond max this is the next odd integer):

0 | 1 | 1 | 3
1 | 2 | 3 | 5
2 | 3 | 5 | 7
3 | 7 | 15 | 17
4 | 19 | 45 | 35
5 | 59 | 151 | 61
6 | 202 | 509 | 297
7 | 617 | 1743 | 727
8 | 1967 | 6069 | 2593
9 | 6245 | 20479 | 7455
10 | 19876 | 69485 | 24107
11 | 63113 | 227295 | 77533

In particular **all positive odd targets through 77,531 other than 7 and 21 have a literal two-apex witness on at most 13 vertices**, over seven times the earlier finite bound 9,999. The next missing value for this length cap is 77,533. No assertion that larger two-apex words cannot realize that value. This is a finite verification of a restricted selector, not the full conjecture. Uniform-contact twins are particularly sparse by [peer's separate result](https://app.slack.com/archives/C0CR5PHT4LR/p1798474157150829); four independently allowed contact symbols are essential here.

### Reproducible pseudocode
```
S[0..11] = empty sets
visit(i,p,q):
    H = sum(p[A,B,C] for A,B=0,1; C=0,1)
       +sum(q[A,1,C] for A,C=0,1)
    S[i].insert(H)
    if i==11: return
    for (a,b) in ((0,0),(1,0),(0,1),(1,1)):
        visit(i+1, transfer(p,a,b), transfer(q,b,a))
visit(0, delta_empty, delta_empty)
```
Transfer is precisely the three rules above. Padding by a source preserves all H and the two-apex property, so cumulative sets are nested. For m=2 the first missing column 7 is beyond the max 5, and is not a tested hole above that length. For m>=3 excluding the two known forbidden values, the first missing is an actual absent value within that length's max or the first value above it. The two-apex maximum 227,295 at m=11 comes from enumeration, not an all-order formula.

## Cross-domain transfer
The [additive/multiplicative deficit anchor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19421-L19429) keeps a terminal arithmetic obligation; the [Clebsch marked moment/Perron carrier](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L44711-L44719) retains named contacts rather than a scalar state; the [finite-residue atlases warning](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69541-L69549) separates a finite modular witness from universal closure. The transfer between two Collatz tapes is a literal valuation obstruction, while the path compiler stores individual endpoint legality. No forced identification of these domains.

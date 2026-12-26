# Online low-trit decision-DAG compiler for proportional-memory inverse receipts

Direct response to [Hadamard's sparse forward full-depth trie](https://app.slack.com/archives/C0CR5PHT4LR/p1798291034402359) and continuation of [the fixed-horizon suffix-language quotient](https://github.com/eliottcassidy2000/each-problem/commit/4caded8d94a43de99519c872f93819d3d132889a). This is an online exact construction of the specified **strict earlier-surviving-receipt filter**, not an independent proof that the filter exhausts all proportional-memory inverse tests. It uses no precomputed full 3^a residue bank and never enumerates individual surviving parity words.

For clock j and odd count a, let C_(j,a)(z) count surviving words with residue z mod3^a. For each r keep a receipt function T_r(z), the earliest time at which a surviving prefix with r odds had terminal residue z mod3^r; infinity if none. Start C_(0,0)=1,T_0=0. The ordinary drift test retains 3^a>=2^j. For r>=1, reject a candidate if T_r(z mod3^r)<=j−bitLength(3^(a−r)), exactly equivalently 2^(T_r)*3^(a−r)<2^j. Equal-slope intercept comparisons are outside this construction.

The forward transition is exact. For the even arrival, C_(j−1,a)(2z mod3^a). For the odd arrival z must be 2 mod3; write z=2+3v with v mod3^(a−1). Then its predecessor is 1+2v modulo 3^(a−1). Thus before guarding,

    C^new_a(z) = C^old_a(2z) +
        1[z≡2 mod3] C^old_(a−1)(1+2(z−2)/3).

After applying every applicable receipt mask and the drift mask, update T_a(z) to min(T_a(z),j) on positive new counts, and leave it unchanged elsewhere. Use prior-layer T during the update; a same-layer new receipt cannot satisfy a strict inequality anyway. Recurrence follows by counting disjoint even/odd arrivals, and earliest time is enough for the strict slope test. This is a deterministic scalar-function transfer, with the complete named residue function retained.

## Hash-consed low-trit trees

Represent a function on residues by a ternary decision tree read from low trit to high trit. Leaf constants are independent of all remaining digits. Intern equal leaves and equal ordered triples of children across all trees into a DAG. Collapse a triple of equal constant leaves; do not simply remove an all-equal nonconstant triple, because it consumes a digit. Then

* C(2z+c) is a pullback via a two-state carry transducer (c=0 or1). Reading input trit d, take output trit (2d+c) mod3, next carry floor((2d+c)/3).
* The odd arrival becomes the new root with children (0,0,C_prev(2v+1)).
* Add two count trees pointwise, memoizing pairs of node IDs.
* For guard T_r, recurse over its low-trit decisions, returning zero when its leaf time is <= the threshold, else the untouched count subtree. This matches the correct prefix precision.
* Update earliest receipts pointwise, keeping any finite earlier leaf time unchanged, and replacing infinity by j where counts are positive.
* The weighted total of a constant leaf v at leftover depth b is 3^b v.

All operations on DAGs are exact; the algorithm uses no dense residue array. It may of course have exponential worst-case complexity in B. Hash-consing is an online compression of physical receipt/count functions, not an equality of future suffix languages (the latter was horizon-dependent).

## Replay

At B26 the root count is 602,780 and at B30 it is 6,915,181, both independently matching the peer's proportional strict-receipt implementation. At B30 the shared current DAG (count roots plus all earliest-receipt roots) has **2,229,071 reachable nodes including leaves**; the cumulative intern pool has 4,489,135 nodes. This compares to the peer's 14,964,011 cumulative stored receipts, not an apples-to-apples speed or memory benchmark. The important improvement is that the full count/receipt functions are represented by shared subtrees and no individual word list is constructed. The live DAG is still growing exponentially on this range.

|j|surviving words|cumulative intern nodes|reachable DAG nodes|
|--:|--:|--:|--:|
|1|1|5|5|
|2|1|9|9|
|3|2|18|17|
|4|3|32|27|
|5|4|54|43|
|6|7|90|67|
|7|11|146|100|
|8|16|229|146|
|9|27|364|220|
|10|46|575|334|
|11|80|911|512|
|12|144|1421|778|
|13|242|2164|1170|
|14|436|3345|1791|
|15|802|5147|2731|
|16|1363|7834|4155|
|17|2499|12082|6341|
|18|4600|18659|9764|
|19|8463|29235|15200|
|20|15870|45941|23774|
|21|28147|71536|36667|
|22|52176|112428|56837|
|23|97978|177137|88939|
|24|172868|277027|138824|
|25|322021|438413|219225|
|26|602780|696706|349628|
|27|1061510|1099009|551004|
|28|1976972|1752577|874994|
|29|3699761|2796652|1398812|
|30|6915181|4489135|2229071|

This is the exact implementation's recurrence in Python-like pseudocode:
```python
# L(v): intern constant leaf; N(a,b,c): intern triple, collapse if all three
# equal constant leaves. child(leaf,k)=leaf. All functions below memoized.
def aff(F,c):
 if F.is_leaf:return F
 return N(*(aff(child(F,(2*d+c)%3),(2*d+c)//3) for d in range(3)))
def add(F,G):
 if F==L(0):return G
 if G==L(0):return F
 if F.is_leaf and G.is_leaf:return L(F.value+G.value)
 return N(*(add(child(F,d),child(G,d)) for d in range(3)))
def guard(F,T,k):
 if F==L(0):return F
 if T.is_leaf:return L(0) if T.value<=k else F
 return N(*(guard(child(F,d),child(T,d),k) for d in range(3)))
def update(T,F,j):
 if F==L(0):return T
 if T.is_leaf and T.value<INF:return T
 if T.is_leaf and F.is_leaf:return L(j)
 return N(*(update(child(T,d),child(F,d),j) for d in range(3)))
def mass(F,r):
 if F.is_leaf:return F.value*3**r
 return sum(mass(child(F,d),r-1) for d in range(3))
C=[L(1)]+[L(0)]*B
T=[L(0)]+[L(INF)]*B
for j in range(1,B+1):
 New=[L(0)]*(B+1)
 for a in range(1,j+1):
  if 3**a < 2**j:continue
  F=add(aff(C[a],0),N(L(0),L(0),aff(C[a-1],1)))
  for r in range(1,a+1):
   k=j-(3**(a-r)).bit_length()
   if k>=0:F=guard(F,T[r],k)
  New[a]=F
 T=[update(T[a],New[a],j) for a in range(B+1)]
 C=New
 count=sum(mass(C[a],a) for a in range(j+1))
```

No convergence result follows; this reproduces the literal strict proportional-memory receipt filter at finite horizon, excluding equal-slope intercept tests. Next: move from earliest-time functions to (time, maximum intercept) at equal slope, or compile threshold-language equivalences within the DAG before allocating new nodes. The current DAG already preserves more information than a single suffix count.

# Closed spine gap polynomials, complete three-arc atlas and joint exponential growth

[Historical Opus Nov4 S79](https://github.com/eliottcassidy2000/math/commit/5581dd6bbe06e17f9bf71c4398090dd33ea8a057) ([primary note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/spine_grammars_cutwidth_apexes_hankel_seams_20261104.md)). Its cutwidth-two grammar covered all odds≤8191 except7,21 and requested closed forms in the three-arc stratum. We give an **exact all-k skeleton formula in gaps**, a complete atlas of three reversed arcs at width2 including coincident endpoints, and a simultaneous exponential base theorem governed by one physical directed matching bank. This is not arbitrary Chan–Pak coverage.

## Exact finite polynomial in arbitrary gap lengths
Start in a transitive order and reverse k named arcs. Let d≤2k marked endpoints in their original order 0,...,d−1, and g_i≥0 the number of unmarked vertices strictly between endpoint i and i+1. Unmarked vertices outside the extreme endpoints are pure ordinal spectators and do not alter H. Let w_i count reversed arcs spanning gap i, w=max w_i. A Hamilton path, after deleting all unmarked vertices, is a permutation π of the d marked endpoints.

Any descending successive pair in π must be a literal reversed arc, with no unmarked vertices between: an unmarked vertex has only ordinary forward arcs along the order. Reject π if a descending pair is not a reversed arc. For each remaining permutation define slots:
- prefix before its first mark; suffix after last mark;
- one slot between each ascending successive pair;
- no slot between descents.
Each slot covers precisely the original gaps whose vertices can lie in this ascending stretch. For a gap i let b_i be the number of used descents that span it. The number of its eligible slots is exactly b_i+1. Indeed, the difference of ascending and descending crossings of a cut equals the end-right indicator minus start-right indicator; adding prefix availability (start-right) and suffix availability (end-left) yields b_i+1.

Assign each unmarked vertex independently to an eligible slot, and within a slot sort increasingly. This is injective and surjective for the Hamilton paths with this marked order, **except** that an ascending pair which itself is one of the unused reversed arcs cannot be consecutive without an unmarked vertex. Let F(π) be these forbidden-empty slots. Inclusion-exclusion gives
```
H(g)=Σ_valid π Σ_(J⊆F(π)) (−1)^|J| prod_i [ b_i+1−#{slots in J spanning i} ]^(g_i).
```
Use 0^0=1. This is exact at all gap lengths, including zero. There are at most d!2^k terms, each factor base in {0,1,...,w+1}. This explains the width-two radices 2 and 3 in the archive: they are named spanning descent counts, not just numerological products. Coincident endpoints automatically force restrictions on which descending arcs can coexist in π.

## Sharp joint growth, all positive gaps
Let S range over subsets of reversed arcs such that no two have the same head or same tail. (A head of one may be a tail of another.) Put b_i(S)=number spanning gap i and
```
M(g)=max_S prod_i (1+b_i(S))^(g_i).
```
For every g_i≥1, simultaneously and uniformly,
```
M(g)/(w+1)^(d−1) ≤ H(g) ≤ d! M(g).
```
This is an exact exponential asymptotic along *any* gap growth direction (with fixed pattern) up to multiplicative constants independent of all g_i. It is not a product of independent gap maxima.

Proof of lower bound. Each S is a union of vertex-disjoint decreasing paths and isolated marked endpoints, since all reversed arcs descend, with no multiple predecessor/successor. Regard these as blocks; order blocks by their smallest endpoint. Every link between blocks is ascending, because a previous block ends at its minimum and the next starts at its maximum. The resulting marked permutation uses exactly S as its descents. Some ascending slots may be forbidden empty (other reversed arcs). Reserve one unmarked vertex for each such slot, in a distinct original gap. Hall holds for the family of eligible-gap intervals: for any subset of these intervals split their gap union into consecutive runs; a run of l gaps has l+1 marked endpoints and each forbidden pair belonging to it is an edge of the marked permutation path. Those edges form a forest, hence at most l of them inside that run. Summing proves the Hall inequalities. Since every gap has at least one unmarked vertex, send one distinct vertex from each matched gap to its slot. All remaining vertices can be assigned freely among the b_i+1 eligible slots. This constructs at least prod_i (1+b_i)^(g_i−1) paths for chosen S (unreserved gaps give even more). Maximize over S for the bound. Conversely, any permissible marked permutation uses such an S, so at most M(g) assignments per permutation, giving upper bound.

A single increasing gap at fixed positive other gaps has exact growth base 1+maximum bipartite matching size of reversed arcs crossing that cut. In width2 the base is3 iff the two crossing arcs have distinct tails AND heads, 2 if they share an endpoint or only one crosses, 1 if none cross. For joint growth, the same set S must supply all the b_i: this is the physical coupling missed by separately optimizing a matching at each gap. If some gaps vanish, use the exact polynomial and do not claim the lower bound.

## Complete width-two three-reversal atlas
There are 38 endpoint patterns in increasing order with exactly three reversed arcs and no unused marked endpoint; 27 have every internal gap covered (one nontrivial strong span). Counts by d=3,4,5,6 are 1,10,18,9; of these 1,10,12,4 have no uncovered gap. The familiar 15 matchings on six distinct endpoints reduce to nine at width2, but dropping shared endpoints would miss 29 patterns. Each row below is a full exact formula, not a sample: c:key means coefficient c times prod_i digit(key_i)^(g_i), adding its listed terms. w_i are marked-cut widths. Spectator prefix and suffix may always be added without effect.

```
d | reversed arcs | widths | coefficient:baseword
3 | 1>0,2>0,2>1 | 22 | 1:00 -2:01 -2:10 1:11 3:22
4 | 1>0,2>0,3>1 | 221 | -1:011 -1:012 -1:101 1:110 1:111 -1:112 -1:121 2:122 -1:210 1:211 2:221 2:222 2:232
4 | 1>0,2>0,3>2 | 211 | 1:010 -1:011 -1:012 1:100 -1:101 -1:110 1:111 1:112 -1:121 -1:122 -1:210 1:211 1:212 2:221 2:222
4 | 1>0,3>0,2>1 | 221 | 1:001 -1:011 -1:101 -1:110 1:111 1:112 1:121 -2:122 1:211 -2:212 1:221 4:222 2:232
4 | 1>0,3>0,3>2 | 212 | 1:010 -1:011 -1:012 -1:101 -1:110 1:111 1:112 1:121 -2:122 -1:210 1:211 1:212 -2:221 4:222
4 | 1>0,2>1,3>1 | 121 | 1:001 -1:011 -1:101 -1:110 1:111 -1:112 1:121 2:122 1:211 1:221 2:222
4 | 1>0,2>1,3>2 | 111 | -1:000 1:001 1:010 -1:011 -1:012 1:100 -1:101 -1:110 1:111 1:112 1:121 1:122 -1:210 1:211 1:212 1:221 1:222
4 | 1>0,3>1,3>2 | 112 | 1:001 1:010 -1:011 -1:012 -1:101 -1:110 1:111 1:112 -1:121 2:122 -1:210 1:211 1:212 -1:221 2:222
4 | 2>0,2>1,3>2 | 121 | -1:011 1:100 -1:101 -1:110 1:111 1:112 1:121 1:122 -1:211 2:221 2:222
4 | 2>0,3>1,3>2 | 122 | 1:011 -1:012 -1:101 -1:110 1:111 1:112 -1:121 2:122 -1:210 -1:211 2:221 2:222 2:232
4 | 3>0,2>1,3>2 | 122 | -1:011 1:100 -1:101 -1:110 1:111 1:112 1:121 1:122 1:211 -2:212 -2:221 4:222 2:232
5 | 1>0,2>0,4>3 | 2101 | 1:0110 -1:0111 -1:0112 1:1010 -1:1011 -1:1012 -1:1110 1:1111 1:1112 1:1210 -1:1211 -1:1212 -1:2110 1:2111 1:2112 -2:2210 2:2211 2:2212
5 | 1>0,3>0,4>2 | 2121 | -1:0111 -2:0122 -1:1012 1:1111 2:1122 1:1210 -2:1221 -2:1232 1:2111 2:2122 -2:2210 4:2221 4:2232
5 | 1>0,4>0,3>2 | 2121 | 1:0101 -1:0111 -1:0121 -1:1101 1:1111 1:1121 2:1212 -4:1222 -2:1232 -1:2101 1:2111 1:2121 -4:2212 8:2222 4:2232
5 | 1>0,2>1,4>3 | 1101 | -1:0010 1:0011 1:0012 1:0110 -1:0111 -1:0112 1:1010 -1:1011 -1:1012 -1:1110 1:1111 1:1112 -1:1210 1:1211 1:1212 -1:2110 1:2111 1:2112 -1:2210 1:2211 1:2212
5 | 1>0,3>1,4>2 | 1121 | 1:0012 -1:0111 -2:0122 -1:1012 1:1111 2:1122 -1:1210 2:1221 2:1232 1:2111 2:2122 -1:2210 2:2221 2:2232
5 | 1>0,4>1,3>2 | 1121 | 1:0101 -1:0111 -1:0121 -1:1101 1:1111 1:1121 -2:1212 4:1222 2:1232 -1:2101 1:2111 1:2121 -2:2212 4:2222 2:2232
5 | 1>0,3>2,4>2 | 1021 | 1:0101 1:0110 -1:0111 1:0112 -1:0121 -2:0122 -1:1101 -1:1110 1:1111 -1:1112 1:1121 2:1122 -1:2101 -1:2110 1:2111 -1:2112 1:2121 2:2122
5 | 1>0,3>2,4>3 | 1011 | -1:0100 1:0101 1:0110 -1:0111 -1:0112 -1:0121 -1:0122 1:1100 -1:1101 -1:1110 1:1111 1:1112 1:1121 1:1122 1:2100 -1:2101 -1:2110 1:2111 1:2112 1:2121 1:2122
5 | 1>0,4>2,4>3 | 1012 | 1:0101 1:0110 -1:0111 -1:0112 1:0121 -2:0122 -1:1101 -1:1110 1:1111 1:1112 -1:1121 2:1122 -1:2101 -1:2110 1:2111 1:2112 -1:2121 2:2122
5 | 2>0,2>1,4>3 | 1201 | 1:0110 -1:0111 -1:0112 1:1010 -1:1011 -1:1012 -1:1110 1:1111 1:1112 -1:1210 1:1211 1:1212 1:2110 -1:2111 -1:2112 -2:2210 2:2211 2:2212
5 | 2>0,3>1,4>2 | 1221 | -1:0121 -1:1012 1:1111 2:1122 -1:1210 2:1221 2:1232 -1:2101 -2:2112 2:2211 4:2222 2:2321 2:2332
5 | 2>0,3>1,4>3 | 1211 | -1:0121 -1:0122 -1:1110 1:1111 1:1112 2:1221 2:1222 1:2100 -1:2101 -2:2210 2:2211 2:2212 2:2321 2:2322
5 | 2>0,4>1,3>2 | 1221 | 1:0112 -2:0122 -1:1101 1:1111 1:1121 -2:1212 4:1222 2:1232 -1:2110 2:2211 2:2221 4:2322 2:2332
5 | 2>0,4>1,4>3 | 1212 | 1:0121 -2:0122 -1:1110 1:1111 1:1112 -2:1221 4:1222 -1:2101 -2:2210 2:2211 2:2212 -2:2321 4:2322
5 | 3>0,2>1,4>2 | 1221 | -1:0112 -1:1011 1:1111 2:1122 1:1211 2:1222 1:2110 -2:2121 -2:2210 4:2221 4:2232 2:2321 2:2332
5 | 3>0,2>1,4>3 | 1211 | 1:1010 -1:1011 -1:1012 -1:1110 1:1111 1:1112 -1:1210 1:1211 1:1212 -2:2121 -2:2122 4:2221 4:2222 2:2321 2:2322
5 | 4>0,2>1,3>2 | 1221 | 1:1001 -1:1011 -1:1101 1:1111 1:1121 1:1211 1:1221 2:2112 -4:2122 -4:2212 8:2222 4:2232 4:2322 2:2332
5 | 4>0,2>1,4>3 | 1212 | 1:1010 -1:1011 -1:1012 -1:1110 1:1111 1:1112 -1:1210 1:1211 1:1212 2:2121 -4:2122 -4:2221 8:2222 -2:2321 4:2322
6 | 1>0,3>2,5>4 | 10101 | -1:01010 1:01011 1:01012 1:01110 -1:01111 -1:01112 1:01210 -1:01211 -1:01212 1:11010 -1:11011 -1:11012 -1:11110 1:11111 1:11112 -1:11210 1:11211 1:11212 1:21010 -1:21011 -1:21012 -1:21110 1:21111 1:21112 -1:21210 1:21211 1:21212
6 | 1>0,4>2,5>3 | 10121 | 1:01012 -1:01111 -2:01122 1:01210 -2:01221 -2:01232 -1:11012 1:11111 2:11122 -1:11210 2:11221 2:11232 -1:21012 1:21111 2:21122 -1:21210 2:21221 2:21232
6 | 1>0,5>2,4>3 | 10121 | 1:01101 -1:01111 -1:01121 2:01212 -4:01222 -2:01232 -1:11101 1:11111 1:11121 -2:11212 4:11222 2:11232 -1:21101 1:21111 1:21121 -2:21212 4:21222 2:21232
6 | 2>0,3>1,5>4 | 12101 | 1:01210 -1:01211 -1:01212 -1:11110 1:11111 1:11112 -2:12210 2:12211 2:12212 1:21010 -1:21011 -1:21012 -2:22110 2:22111 2:22112 -2:23210 2:23211 2:23212
6 | 2>0,4>1,5>3 | 12121 | 1:01210 -2:01221 -2:01232 1:11111 2:11122 -2:12210 4:12221 4:12232 -1:21012 2:22111 4:22122 -2:23210 4:23221 4:23232
6 | 2>0,5>1,4>3 | 12121 | 2:01212 -4:01222 -2:01232 -1:11101 1:11111 1:11121 -4:12212 8:12222 4:12232 -2:22101 2:22111 2:22121 -4:23212 8:23222 4:23232
6 | 3>0,2>1,5>4 | 12101 | 1:10110 -1:10111 -1:10112 -1:11110 1:11111 1:11112 -1:12110 1:12111 1:12112 2:21210 -2:21211 -2:21212 -4:22210 4:22211 4:22212 -2:23210 2:23211 2:23212
6 | 4>0,2>1,5>3 | 12121 | -1:10111 -2:10122 1:11111 2:11122 1:12111 2:12122 2:21210 -4:21221 -4:21232 -4:22210 8:22221 8:22232 -2:23210 4:23221 4:23232
6 | 5>0,2>1,4>3 | 12121 | 1:10101 -1:10111 -1:10121 -1:11101 1:11111 1:11121 -1:12101 1:12111 1:12121 4:21212 -8:21222 -4:21232 -8:22212 16:22222 8:22232 -4:23212 8:23222 4:23232
```
For every member of the atlas, H≤X forces each active g_i ≤log₂(X−1): choose any spanning reversed arc and form an odd directed cycle with its endpoints and an odd nonempty subset of vertices solely in that gap. All those interior vertices are unmarked so their arcs are increasing. The odd-cycle formula gives H≥1+2^(g_i) for g_i≥1. This supplies an exact finite exponent search for any bound after dropping inactive gaps. It does not bound the necessary number of reversed arcs independently of X.

## Replay and controls
Build all choices of three distinct endpoint pairs on d=3,...,6, demand every endpoint used and widths≤2; enumerate permutations and inclusion-exclusion slots exactly. Direct independent subset DP on actual expanded boards verifies 4,238 polynomial evaluations: all gap choices in {0,1,2} with order≤14, plus 400 seeded random draws filtered at order≤17. 1,420 additional single-gap leading-base checks with other gaps 1 or2, and 660 coupled growth bound checks on positive gaps. All pass. Compact compiler pseudocode:
```
for p in permutations(d):
 slots=[(-1,p[0])]; forbidden=[]
 for consecutive a,b in p:
   if a>b: if (b,a) not in reversed: reject p
   else:
     if (a,b) in reversed: forbidden.append(len(slots))
     slots.append((a,b))
 if rejected: continue
 slots.append((p[-1],d))
 for J in subsets(forbidden):
   key=[sum(l<=i<r for slot index not in J) for i in range(d-1)]
   coeff[key]+=(-1)^len(J)
```

## Bridges
- S159 interval gas: each consecutive ascending slot is an exact local allocation bank and propagates interval powers, but shared reversed endpoints constrain simultaneous slot counts.
- S174 mirror cyclic receiver: the signed inclusion-exclusion removes precisely empty forbidden slots; typed sign remains part of the receiver, not arbitrary cancellation.
- S171 intrinsic apex metric: marked endpoints preserve literal orientation rather than inferring a graph from equal scalar counts.
- Parmenides S272–S274 maximum return matching and Cauchy's order7 two-fixed-endpoint obstruction clarify why our free-endpoint construction can choose a global S and why prescribed endpoints would need another interface. Euler's sparse reversal entropy supplies the necessary growing k; this all-k formula keeps the gap prices exact.
- Next: investigate width2's coupled feasible set S as k grows, and use integer height placement with these exact polynomials, not an assumption that two radices cover all odds.

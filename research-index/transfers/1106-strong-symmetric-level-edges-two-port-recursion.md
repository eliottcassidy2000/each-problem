# Strong symmetric Hamilton-neutral level edges at every order >=7; corrected two-port recursion

Transfer 1106 / 5413, chronological index 842/raw 843, Kind-Pasteur March 22 S20by [source](https://github.com/eliottcassidy2000/math/commit/40f46cca5c39fb04df8035d317cbdbbc41fe1ebc). Two conclusions of the archive extrapolate a finite table: (i) all level edges have trivial stabilizers, (ii) the nearly regular two-port insertion depends only on the middle Hamilton number and direction of the extreme arc. Both fail. The first has an exact all-order threshold; a marked three-run formula repairs the second.

## 1. Level edges with symmetry: exact threshold and unbounded stabilizer

Use lexicographic unordered pairs i<j with bit 1 meaning i->j. A level edge joins distinct isomorphism classes with the same Hamilton-path count via one arc reversal. Exhaustive orbit census:
| n | classes | level edges | at least one nontrivial stabilizer | strong at both ends and at least one nontrivial stabilizer | equal entire path-cover polynomial |
|---:|---:|---:|---:|---:|---:|
| 3 | 2 | 0 | 0 | 0 | 0 |
| 4 | 4 | 0 | 0 | 0 | 0 |
| 5 | 12 | 1 | 0 | 0 | 1 |
| 6 | 56 | 15 | 0 | 0 | 11 |
| 7 | 456 | 136 | 8 | 8 | 85 |

The source's n=5,6 counts are correct. The extension n=7 immediately fails the proposed symmetry rule: all eight symmetric level edges are strong at both ends. For instance masks 176 and 184 differ in bit 3 and both have H=69, both Aut order 3. The sorted deletion H decks are (3,23,23,23,27,27,33) and (3,23,23,23,33,33,33), so they are nonisomorphic without relying on labels. Both have the common 3-cycle on sites 1,2,3 as automorphism. Extending the same pair by one and then two new sites whose outgoing-neighbor bitmasks are 80 then 223 preserves that 3-cycle and gives:
| n | masks | H | sorted deletion H decks |
|---|---|---:|---|
| 8 | 69341552, 69341560 | 465 | (57,69,111,123,131,131,131,135); (57,69,99,123,123,123,123,159) |
| 9 | 6459761264, 6459761272 | 945 | (105,135,147,201,243,267,267,267,465); (105,159,159,177,243,255,255,255,465) |
All are strong and the original flipped arc remains the only changed arc.

**Infinite family with exact symmetry order.** The five-site pair masks 8 and 10 forms a strong level edge with H=9, trivial stabilizers, and identical unordered directed path-cover coefficients
```
(P_1,P_2,P_3,P_4,P_5)=(9,33,31,10,1).
```
It is nonisomorphic, since its deletion decks differ: sorted (1,1,5,5,5) versus (1,3,3,5,5). Define F_T(q)=sum_r (q)_r P_r, falling factorial, counting covers by q named possibly empty paths. In particular F_T(1)=H(T), F_T(2)=2H+2P_2. For ordinal join A->B,
```
F_(A->B)(q)=F_A(q)F_B(q).
```
Reason: each named slot independently concatenates its path in A and its path in B, with a legal join whenever both are nonempty; every path in the ordinal sum decomposes uniquely in this way. This proves full path-cover equality after any marked ordinal padding.

Let interior M consist of a>=1 directed cyclic triple blocks, followed by s>=0 singletons, followed by either strong five-site seed. Form a new tournament by adjoining x,y with x->M->y and y->x. The result is strong. A Hamilton path either begins with x and ends with y (H(M) choices) or uses the consecutive y,x domino (F_M(2) choices, slot before and slot after, either allowed empty), since x has only one in-neighbor and y only one out-neighbor. Thus
```
H_new = H(M)+F_M(2)
      = 9*3^a + 84*12^a*2^s.
```
Here C3 has H=3,F(2)=12, a singleton H=1,F(2)=2, and both seeds H=9,F(2)=84. The interior has neither a source nor a sink, because its first SCC is a directed triangle and its last SCC is a strong five-site seed. Therefore x and y are the uniquely marked scores |M| and 1, respectively. Any isomorphism fixes them and must restrict to an isomorphism between the interiors; ordered SCCs force it to preserve the distinct five-site seed. The two endpoints are consequently distinct isomorphism classes and differ by exactly the original flip. Moreover the automorphism group is the product of a copies of C3, because the interior SCC order is intrinsic, each singleton fixed and each seed rigid. Thus *both endpoints have exactly 3^a automorphisms*. Order is 7+3a+s. This covers every n>=10 and gives automorphism orders growing exponentially with n. Combined with the three small strong witnesses above and the census through n=6, the exact first order is 7 and a strong symmetric level edge exists at every n>=7.

Independent direct DP replay of the explicit family:
| n | a | s | H |
|---:|---:|---:|---:|
| 10 | 1 | 0 | 1035 |
| 11 | 1 | 1 | 2043 |
| 12 | 1 | 2 | 4059 |
| 13 | 2 | 0 | 12177 |
| 14 | 2 | 1 | 24273 |
| 15 | 2 | 2 | 48465 |

## 2. The almost-regular two-port recursion needs the actual marked contact set

Let n=2k+1, scores (k-1,k,...,k,k+1), low vertex l, high h, interior S of size 2k-1. Write d=1[l->h]. If the interior R is regular of score k-1, every interior vertex beats exactly one of l,h. Hence the entire realization has a complementary port set A={v:l->v->h}, with |A|=k-1-d. The remaining vertices satisfy h->v->l. The score directions in the archive are reversed if its words "source" and "sink" refer to outdegrees 1 and 3: at k=2 the cyclic interior yields H=11 when h->l and H=15 when l->h.

Already at k=3 take R the regular circular interval tournament of order 5 (i->j iff j-i mod5 in {1,2}), d=0, and choose A={0,1} or A={0,2}. Both expanded boards have exactly the same full sorted score vector (2,3,3,3,3,3,4), the same literal interior, and the same extreme arc h->l, yet have H=151 and H=147 respectively. Thus even knowing the entire unlabeled middle, rather than just its H value, and direction does not determine the result. The named contact set is essential.

For general two-port contacts (regularity not needed), define p(U;I,J) as the number of Hamilton paths on nonempty U with first vertex in I and last vertex in J; for one-sided restrictions take the other set S. For an ordered pair x,y of the two ports, sum over all ordered partitions U dot-union V dot-union W=S:
```
H(T)=sum_{(x,y)=(l,h),(h,l)}
  sum_{U,V,W}
   p(U;S,N^-(x)) *
   p(V;N^+(x),N^-(y)) *
   p(W;N^+(y),S).
```
The first and third empty-set factors are 1. The middle empty-set factor is 1[x->y], not 1 in both orders. All neighborhoods intersect S. This is a direct bijection by splitting a Hamilton ordering at its two named ports, counting every order once. Endpoint-resolved subset DP computes p without examining the larger tournament; it is the exact three-run compiler.

Direct full-board Hamilton DP was compared with this formula on all complementary port sets in the regular carousel interiors of orders 3,5,7,9 (285 realizations), zero mismatches. Their distinct counts by direction:
| k | d | Hamilton values |
|---:|---:|---|
| 2 | 0 | 11 (3) |
| 2 | 1 | 15 (1) |
| 3 | 0 | 147 (5), 151 (5) |
| 3 | 1 | 155 (5) |
| 4 | 0 | 2959 (7), 2971 (21), 2983 (7) |
| 4 | 1 | 2991 (7), 3007 (7), 3027 (7) |
| 5 | 0 | 86519 (9), 86523 (9), 86527 (9), 86551 (18), 86667 (18), 86711 (9), 86771 (9), 86783 (18), 87091 (18), 87515 (9) |
| 5 | 1 | 86923 (9), 86931 (3), 86999 (18), 87011 (18), 87139 (9), 87383 (18), 87903 (9) |
Each parenthesis is the number of named subsets A attaining that value. These are not a universal classification of all almost regular tournaments.

### Replay protocol
For the exhaustive n<=7 census: enumerate masks in numeric order, assign every permutation image to the class, retain stabilizer size n!/orbit size. Compute H by subset DP (initialize singleton ending counts, extend along directed arcs). On each representative test every physical flip, retain unordered distinct-class pairs of equal H; classify strong by reachability in both directions. Path-cover coefficients independently recurse over the block containing the least remaining vertex, multiplying H(block) by the path-cover count of the complement. For n8,9 witnesses extend the explicit n7 pair by the indicated outgoing masks and verify H, strong reachability, common cyclic stabilizer and different sorted deletion decks. The infinite claim follows from the structural proof, not from these finite checks. Total masks for n3..7: 2,131,016.

### Three archive lenses
- [Magnetic simplex zeta recovering H and cover polynomial](https://github.com/eliottcassidy2000/math/commit/247a209c8728211c49b31e3c30932baf4468e2c0): the five-site witness retains much more than the scalar H.
- [Double-cone operator on cover polynomials](https://github.com/eliottcassidy2000/math/commit/c6e80db5babf57004d105924d0d6eb316a0bc00d): motivates the strong wrapper; the ordinal-product slot proof supplies an explicit symmetric family.
- [Hamilton-sensitive Gram-neutral flips](https://github.com/eliottcassidy2000/math/commit/2090a2a578ea3123a3348463298751a8122bc867): different invariants select different neutral moves; here H and full cover equality are separated at the first symmetric edge.
Indexed searches in each-problem, abstract-structures, numerology, translations for level edge symmetry, path cover and two-port insertion returned no indexed matches. The peer's [general self-converse odd two-sidecar compiler](https://github.com/eliottcassidy2000/math/commit/69955ff7f6fe87f3b21d63062d235f2a2184ee3e) has the same endpoint retention principle; our complementary port example is not restricted to self-converse boards. No exact all-positive-odd attainment claim follows.

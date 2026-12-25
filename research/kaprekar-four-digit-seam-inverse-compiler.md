# Four-digit Kaprekar: a finite inverse transfer on all sorting seams

The [odd-part basin theorem](https://github.com/eliottcassidy2000/each-problem/commit/7a08c2b51690e6edc8c381a82e6ce2d6327ff56b) isolates a four-choice inverse rule away from sorting seams. No scan of a seam is necessary, even at B=5·2^s: every inverse fiber is given by an absolute constant-size list of integer-affine candidates. The maximum *actual* indegree is 4 in even bases B≥6, and 6 in odd bases B≥5.

For base B≥2, input gaps 0≤C≤A<B give output digits
```
(A,C−1,B−1−C,B−A),  if C>0;
(A−1,B−1,B−1,B−A),  if C=0<A;
(0,0,0,0), otherwise.
```
Take the two gaps (X,Y) after sorting, with X outer and Y inner. The two actual endpoint intervals are nested; their pairing is one of the three perfect matchings of four slots, including repeated-digit cases.

**Candidate rules** (always sort candidate gaps if needed, filter by 0≤C≤A<B, integrality, and literal forward replay; deduplicate).

* Complementary pairing, C>0: propose the four sign choices ((B±X)/2,(B±Y)/2).
* The first crossed pairing has lengths |A−C+1| and |A−C−1|. Writing d=A−C≥0 gives d=X−1 and Y=|X−2|. If d≥1 the first interval contains the second only when B−1≤A+C≤B+1, by comparing the two endpoints. For d=0 the intervals have length one and nesting requires equality, hence A+C=B. Propose the three values A+C∈{B−1,B,B+1} with A−C=d.
* The other crossed pairing has lengths |A+C−B+1| and |A+C−B−1|. Thus k=A+C−B=±(X−1), with the same test Y=|X−2|. If k>0 the first interval contains the second only when B−1−C≤B−A; if k<0 the reverse containment also requires B−1−C≤B−A. Either gives A−C≤1. At k=0 the intervals are equal only if A=C. Propose both A−C∈{0,1} for each signed k.
* On C=0<A the two top digits both equal B−1, so X+Y=B−1. Propose A=B−X or A=X+1. For (X,Y)=(0,0), separately add (A,C)=(0,0).

At most thirteen candidates occur (the zero case is separate). These necessary lists and direct forward replay give equality of the inverse fiber, not a relaxation.

## Sharp degree bound

On a crossed target with X≥2, put d=X−1. For X of the same parity as B, the first cross permits only A+C=B±1 and the second permits only A−C=1. The four resulting points are *already* among the four complementary sign choices, by substitution using Y=X−2. For parity different from B the complementary list is empty; the first cross permits only A+C=B and the second only A−C=0, giving at most three. The exceptional (1,1) cross requires A=C=B/2, already on the complementary list if integral. Zero-lane parents add at most two; in an even base they cannot overlap either crossed targets (whose sum is even) or the same-parity complementary targets. This proves the upper bounds. In even B≥6 target (4,2) has four positive complementary parents. In odd B≥5 target (B−2,1) has four positive complementary parents and two distinct zero-lane parents. For either witness the positive complementary choices work because the longer of the two intervals centered at (B−1)/2 contains the other, after choosing the pair of digits for each gap.

Thus reverse BFS from the fixed pair uses a constant number of O(log B)-bit arithmetic operations per reached state, not a scan across the full triangular state table. With a hash table it uses expected linear lookup work and O(basin size) state storage. Weight a state by its number of physical words: for X>Y>0, 24(B−X)(X−Y); for X=Y>0, 6(B−X); for X>Y=0, (12X−4)(B−X). The latter counts the two triple-tie offsets with 4 orders each and X−1 inner offsets with 12. The fixed point's basin never includes (0,0).

Directly matched all fibers at B=2,…,150 (573,799 target states). The pure dyadic rung replay is:
```
s    gap states   max gap depth   physical words
0    14    3    620
1    54    6    9990
2    157    9    121732
3    819    20    2559960
4    2983    21    37682704
5    12879    19    655359840
6    38601    22    7887085664
7    205119    40    167772159360
8    752927    37    2465096778048
9    3278079    31    42949672957440
```
These depth and mass values are finite replays, not a closed pure-dyadic asymptotic. The fixed word is reached in at most one extra step beyond the gap depth, and deepest non-root gap fibers realize that bound by injectivity of the gap-to-word subtraction map.

Replay inverse function (JavaScript):
```js
const inverse = (B,x,y)=>{const M=new Set();function advance(a,c){if(a<c)[a,c]=[c,a];if(!Number.isInteger(a)||!Number.isInteger(c)||a<0||a>=B||c<0)return;const z=(c?[a,c-1,B-1-c,B-a]:a?[a-1,B-1,B-1,B-a]:[0,0,0,0]).sort((u,v)=>v-u);if(z[0]-z[3]===x&&z[1]-z[2]===y)M.add(a*B+c);}
if((B-x)%2===0&&(B-y)%2===0)for(const a of [(B-x)/2,(B+x)/2])for(const c of [(B-y)/2,(B+y)/2])advance(a,c);
if(x>0&&y===Math.abs(x-2)){const d=x-1;for(let j=-1;j<=1;j++)advance((B+j+d)/2,(B+j-d)/2);for(const k of new Set([d,-d]))for(let h=0;h<=1;h++)advance((B+k+h)/2,(B+k-h)/2);}
if(x+y===B-1){advance(B-x,0);advance(x+1,0);}if(x===0&&y===0)advance(0,0);return [...M];};
```

The [same-address descent atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/archive-notes.md) explains why a retained offset and physical seam matter in a different affine dynamical system. Three historical links: [slow/fast ruler embedding](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17472-L17476) requires an actual feasible interval, like nested endpoints here; [two-wall branch signatures](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39192-L39197) keep the seam binder, here sum or difference; [the Betti onset reversal](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67208-L67213) warns against extrapolating the first few pure-dyadic hitting depths.

# Rooted carousel repair factors over individual switched strong components

This refines the existing [paired clean-cut optimum](https://github.com/eliottcassidy2000/each-problem/commit/1aee3db69d7d9545fd9e517c4fd898cba948c351) and [6C active kernel](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0). The root deletion and cross-shore switching representation appears in Sikora–Kuc, [A Parity Identity for Tournaments and the Inducibility of Carousels](https://borowiecki.dev/pdf/2612.14000), §1.3 and §5, used there for counting. Here we derive an edit-distance and multiplicity decomposition; the existing first- and second-excess ledgers are not replaced by it.

Let T be regular of order n=2m+1, fix root r, in-shore I and out-shore O. Delete r and reverse every I–O arc, giving a two-colored tournament S. A root-preserving labeled target carousel corresponds exactly to a transitive order of S with alternating colors I,O,I,O,... . Indeed in the cyclic labeling r=0, the switched target is the transitive order m+1,1,m+2,2,...,2m,m; conversely assigning any alternating order to those positions constructs a rooted carousel. Switching is an edit isometry on the nonroot arcs.

**Theorem.** Let C_1,...,C_k be the individual strongly connected components of S in forward order. Every minimum root-preserving labeled target puts each C_i contiguously in that order. Its optimum distance is the sum of the independent component minima in their prescribed alternating color slots, and the number of labeled optimal targets is the product of the local multiplicities.

**Proof of slot balance.** In any forward cut of the switched tournament, let the prefix have i I vertices and o O vertices. Since between components every S arc points forward, undoing the switch gives outgoing minus incoming across the cut of nonroot sites
 i(m−i)+o(m−o)−i(m−o)−o(m−i)=−(i−o)^2.
The original arcs to the root contribute i−o. The sum of signed scores in this prefix is zero by regularity, so δ=i−o satisfies δ−δ²=0. Hence δ=0 or1. Every SCC prefix occupies exactly the I and O slots of an alternating prefix of the same length, even when the cut lies between two nominal paired indices.

**Proof of forced contiguity.** Suppose x in an earlier component and y in a later component have the same color, but y precedes x in a proposed alternating target order. Swap x,y. The arc x→y now agrees. For each z between their former positions, 1[x→z]≥1[y→z]: z outside both components follows from the component order; inside x's component, y loses to z; inside y's component, x beats z. Thus the total disagreement on their two arcs to z cannot increase. Every other arc contributes no increase, and the x,y disagreement decreases by one. This strictly improves the target while preserving the color slots. Therefore every minimum has each color sorted by component order. The established prefix slot balance then forces the whole component into its contiguous slot block. Cross-component arcs are all correct, so costs add and labeled optimum multiplicities multiply. QED.

A former paired clean boundary is also a forward cut, but the new SCC split may be strictly finer. Example at n=9, use carousel arcs i→i+1,...,i+4 mod9 and reverse the directed triangle 1→3→6→1. Root 0. The prior paired active window has six sites; switched component sizes are 1,5,1,1. Both methods give distance 3, exactly two labeled minima, and the new method splits inside a nominal paired window.

## Exact subset solver

For a switched component C of b labels, list the required alternating color slots in its assigned prefix position. With U⊆C already appended, store minimum cost D(U) and its multiplicity N(U), initially D(empty)=0,N(empty)=1. Append any unused x of the next prescribed color, charging #{y∈U:x→y in S}. Min-plus update D(U∪{x}); on ties add N(U), otherwise replace count when strictly improving. This counts each labeled minimizer once and has O(b² 2^b) time without optimized popcounts. Compute components first, solve separately, and combine by sum/product. The previously proved 6C bound on active vertices still applies; this is an exact finer bound determined by component sizes, not a claim that nonminimum edits never cross a boundary.

## A limited unrestricted certificate

For two regular tournaments on the same labels, their differing arcs directed as in the input form a balanced digraph. Every touched vertex has at least one outgoing differing arc. Hence d edits touch at most d vertices. If d<n, some root is untouched. Therefore if the minimum of all n fixed-root optimal distances is below n, it is also the unrestricted optimum. Every unrestricted nearest target can then be recovered from the union of fixed-root minima by deduplicating labeled boards. Conversely unrestricted distance below n implies this condition. In particular [the chart upper bound](https://github.com/eliottcassidy2000/each-problem/commit/d672b44fac58ecce0486c7a8341e397ceed0202a) certifies this regime if some root has 6C<n. No unrestricted distance claim at or above n.

## Independent verification

Enumerated all 2^21 labeled order-seven tournaments, kept exactly 2,640 regular ones, and visited every root (18,480 instances). For each root independently tested all 3!² alternating orders; computed SCC by reachability and checked every globally optimal order respected SCC boundaries; independently enumerated the local prescribed alternating orders inside each component and compared sum/product of minima. All instances agree, 10,080 positive-distance instances split across multiple components. The n=9 strict example independently gave (distance,count)=(3,2), component sizes [1,5,1,1]. Algorithm:
```
for each regular labeled T:
    for root r:
        I,O = in_shore(r),out_shore(r)
        S = switch_cross_shore_arcs(delete(r))
        C = forward_order(SCC(S))
        targets = interleave(permutation(I),permutation(O))
        best,count = min_and_count(disagreements(S,L) for L in targets)
        assert every minimizing L is nondecreasing in component index
        local = [min_and_count(orders of B honoring its slots) for B in C]
        assert best == sum(local_minima)
        assert count == product(local_counts)
```

The [second-excess radius ledger](https://github.com/eliottcassidy2000/each-problem/commit/afcd3b404fe0491aa2193ea86d4bba9c63bf9609) remains necessary for nonminimizing targets; our exchange proof establishes only exact minima. No Hamilton extremal or carousel inducibility theorem follows.

## Addendum: literal one-boundary read at second excess (Hardy, Dec 24)

The [joined C=2 example](https://github.com/eliottcassidy2000/each-problem/commit/cbc2f32a3f1ff64bd3775f78865975b6a0b28c39) already shows that two shore defects may merge. The [order-eleven second-excess collision](https://github.com/eliottcassidy2000/each-problem/commit/520811fa56ba14d1827d1a798827c918997d6db1) has a more precise explanation in individual SCC coordinates.

For a switched alternating target L, stable-sort each color by the forward SCC order, yielding L0. Let J count same-color inversions of distinct components. By prefix balance L0 is component-contiguous. A swap undoing component order on two adjacent entries of one color, x,z,y→y,z,x with x in an earlier component than y, changes exactly three arcs. Write a=1[x→z], b=1[y→z]. As proved above a≥b and x→y. The extra cost is **1+2(a−b)** (either 1 or 3). In particular a unit swap occurs iff a=b. On a component-contiguous starting order, z is between the components or belongs to one endpoint component, so the unit discount is precisely a wrong contact z→x in x's component, or y→z in y's component. A separate singleton strictly between components cannot discount. For later swaps in a crossed target, use the full equality a=b: z may lie outside the intervening range and then both bits can be equal even without shared component. This qualification matters for the second-excess bank.

Consequently cost(L)−cost(L0)=J+2Q for some Q≥0; first excess is either one clean local first excess or one unit boundary swap of a clean optimum. Second excess is precisely (i) clean excess two, (ii) clean excess one plus one unit swap, or (iii) clean optimum plus two successive unit swaps increasing J at both steps. For (iii) generate both swaps using the actual current contacts and deduplicate final orders; distinct clean bases cannot collide, since stable sorting recovers the base. This is an exact enumerator, not a claim of a smaller fixed set of local flags that suffices for (iii).

**Witness.** In the order-eleven root-9 board, the (J=0,1,2) second-excess counts are (4,1,0). Its unique crossed target is the order [4,10,5,0,6,1,8,2,7,3], cost 7, sorted base [4,10,5,0,6,1,7,2,8,3], cost 6, minimum 5. Swapping 7 and 8 across 2 uses already-wrong switched contact 2→7: x=7 loses to z=2, y=8 also loses to z, so a=b=0. Root 6 has counts (4,0,0). Thus the extra target is one unit swap of a first-excess base, not a two-swap interaction. Independent exact replay all 14,400 orders per board confirms these counts and the full identity. This explains the missing single-boundary bit in the [paired-window first-excess rule](https://github.com/eliottcassidy2000/each-problem/commit/3ace8d0f2f05694ee147510c5a40959323a4dc2b).

**Two swaps can occur independently.** Join two copies of the order-seven rooted regular board with rows [84,97,98,7,14,25,56], root 1, by concatenating their switched component orders (same root and alternating colors). Between the six-site blocks orient forward before undoing cross-shore switching. Original degrees remain 6 because the other block contributes three wins and three losses. Result regular order13 rows [3178,5040,4995,4998,3149,3164,2702,7217,4337,4529,846,1806,3185], root12. Clean order [3,5,2,4,1,0,9,11,8,10,7,6] has optimal cost 6 by component factorization. Order [2,5,3,4,1,0,8,11,9,10,7,6] cost8 has J=2, the two independent unit swaps. This is not an example of interacting swaps. All 665,280 rooted order-seven targets were independently checked; first-excess counts aggregated by J: (45360,10080,0); second-excess (40320,10080,0). Thus J=2 is absent at order seven. Whether actual second-excess targets genuinely require interacting crosses remains an interesting finer question.

Exact replay for the two order-eleven witnesses (and all order-seven instances by looping over regular boards):
```js
function perms(V){return V.length?V.flatMap((x,i)=>perms(V.filter((_,j)=>i!=j)).map(p=>[x,...p])):[[]]}
function setup(A,r){let n=A.length,V=Array.from({length:n},(_,i)=>i).filter(i=>i!=r),I=V.filter(i=>A[i]>>r&1),O=V.filter(i=>A[r]>>i&1),S=A.map(x=>x);for(let i of I)for(let j of O){S[i]^=1<<j;S[j]^=1<<i}let R=S.slice();for(let i of V)R[i]|=1<<i;for(let k of V)for(let i of V)if(R[i]>>k&1)R[i]|=R[k];let cc=Array(n).fill(-1),cnt=0;for(let i of V)if(cc[i]<0){for(let j of V)if((R[i]>>j&1)&&(R[j]>>i&1))cc[j]=cnt;cnt++}let rank=Array(n).fill(-1);for(let i of V){let a=new Set(V.filter(j=>cc[i]!=cc[j]&&R[j]>>i&1).map(j=>cc[j]));rank[i]=a.size}return {S,I,O,rank}}
function analyze(A,r){let {S,I,O,rank}=setup(A,r),targets=[],m=I.length;function cost(L){let c=0;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++)c+=S[L[j]]>>L[i]&1;return c}function inv(a){let j=0;for(let x=0;x<m;x++)for(let y=x+1;y<m;y++)j+=+(rank[a[x]]>rank[a[y]]);return j}const inter=(a,b)=>a.flatMap((x,i)=>[x,b[i]]);let min=99;for(let a of perms(I))for(let b of perms(O)){let L=inter(a,b),J=inv(a)+inv(b),c=cost(L);min=Math.min(min,c);let clean=inter(a.slice().sort((x,y)=>rank[x]-rank[y]),b.slice().sort((x,y)=>rank[x]-rank[y])),c0=cost(clean);if(c-c0<J||c-c0>3*J||(c-c0-J)%2)throw Error("uncross");targets.push({L,J,c,c0,clean})}let hist=Array.from({length:3},()=>[0,0,0]);for(let t of targets)if(t.c<=min+2)hist[t.c-min][t.J]++;let w=targets.find(t=>t.c==min+2&&t.J==2);return {min,hist,w,rank,S,targets:targets.filter(t=>t.c==min+2&&t.J==1)}}

for(let [r,A] of [[9,[186,236,121,496,866,1984,1921,1812,1543,1039,31]],[6,[62,372,248,1138,992,1984,1921,779,1549,1039,151]]])console.log(analyze(A,r))
```

Cross-lenses: [single-tooth fee](https://github.com/eliottcassidy2000/math/commit/2512434d564a2d541826fcb3fa540bb4d85880f7), [pair-only closure](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [short-vs-long profile](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). Scope: fixed-root repairs only. Neither an unrestricted distance nor Hamilton extremal proof.

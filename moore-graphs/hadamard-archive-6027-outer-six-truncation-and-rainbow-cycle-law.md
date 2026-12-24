# S6027 — the outer-six transform of Hoffman–Singleton is the truncated K7

Source [Paley 27 hexagon inside Hoffman–Singleton matchings chart](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/paley27_moore_pollock_transport_20261209/README.md). It names the six pentads and 15 synthemes of the rooted six-pin transport. We apply the outer automorphism to the *whole* matching chart, not only to a triangle or square loop. This makes an oppositely curved graph with seven six-cliques, and it recovers every rainbow cycle count through seven branches.

## Whole-chart transform

Root the Hoffman–Singleton graph. Its seven second-shell fibers have six pins each, and any pair has a perfect matching. As in the source, fix fiber 0, gauge every other fiber by its direct match, and write P_ij for the pin permutations. The 15 P_ij for 1<=i<j<=6 are the 15 perfect matchings of K6. For each i>0 the five incident P_ij form one of the six possible 1-factorizations (pentads); any two pentads share one perfect matching.

Let S6 act naturally on the six pentads of a six-point set. The exact table below shows a syntheme, interpreted as its triple-transposition permutation on pins, swaps exactly the two pentads containing it. Its images cover all 15 transpositions, proving the action is an isomorphism onto S6. It is outer because it sends a fixed-point-free involution to a transposition with four fixed points. Identify the pentads with branches 1..6 by their incident factorization. The transformed whole chart has identity on base links and (ij) on every other link i,j. This is a functorial construction on bijections of six-element sets, with inverse on bijections given by the verified isomorphism, independent of the base gauge.

Write its vertices as (i,a), i in {0,..,6}, a in {1,..,6}. In branch i the outgoing edge to branch j sends a by (ij) if both are nonzero, identity otherwise. Now relabel vertices by ordered **distinct** pairs in {0,..,6}: send (i,a) with i!=a to (a,i), and (i,i) to (0,i). Then every fixed first coordinate forms a K6, and every vertex (a,b) has exactly one further neighbor (b,a). The transformed graph is the truncation of K7 (also the line graph of its once-subdivided graph). The old seven branch fibers are the fixed *second* coordinate sets. The outer transform thus exchanges actual physical local transports with a globally named pair geometry. It is not a graph isomorphism of the original leaf graph.

This gives a direct rooted symmetry derivation. Every bijection of the seven coordinate labels acts on the transformed graph preserving its second-coordinate partition. Conversely every graph symmetry preserves the seven first-coordinate cliques, intrinsically identifiable as maximal six-cliques (cross edges have no common neighbor); its action on these determines every ordered pair via its unique neighbor in each other clique. Thus its automorphism group is S7. Every branch-preserving automorphism of this transformed atlas lifts uniquely to the original six-pin atlas (use the fully faithful bijection functor on each fiber). It extends to the fixed root and seven parent vertices by the same branch permutation. Hence the rooted stabilizer in the actual Hoffman–Singleton graph is S7, order 5040, without first assuming transitivity of its whole automorphism group.

## Holonomy seen from both shores

A simple branch cycle of length l (3<=l<=7) has outer holonomy an (l−1)-cycle with remaining pins fixed. If it includes base 0, its nontrivial product consists of consecutive adjacent transpositions along l−1 distinct nonbase labels. Otherwise the l consecutive transpositions close to a path with one label fixed and the other l−1 cyclically permuted. Orientation reversal only inverts that product.

The outer inverse sends these cycle types as follows (can deduce by order, sign and mapping powers or verify from the displayed action):
    
| l | outer type | physical pin type | fixed pins |
|---:|---|---|---:|
|3|2,1^4|2^3|0|
|4|3,1^3|3^2|0|
|5|4,1²|4,1²|2|
|6|5,1|5,1|1|
|7|6|3,2,1|1|

For instance an order-four odd permutation is necessarily a four-cycle, and an order-six odd permutation whose square is two 3-cycles must be a six-cycle; the outer inverse sends its square to one 3-cycle instead, and hence the inverse type is (3,2,1). A 3-cycle is sent to two 3-cycles by the product of two transpositions with a common point (or compute the pentad action). Thus at every individual branch triangle and square, no physical cycle closes; at every pentagon exactly two close; at every hexagon/heptagon exactly one closes. The number of rainbow cycles in the leaf graph is therefore 504/420/360 for lengths 5/6/7 (the (7)_l/(2l) branch cycles multiplied by these fixed-pin counts). Every leaf pentagon is rainbow because branch repeats separated by at most two steps would force an immediate inverse match or a loop inside a branch. At lengths six and seven other cycles might revisit a branch; the counts here are for rainbow cycles.

## Exact comparison spectrum

For the truncation of K_(n+1), write functions f(a,b) on ordered distinct pairs. Adjacency is row summation minus identity plus reversal. The constants have eigenvalue n. For each zero-sum vector u on the n+1 labels, u_b has eigenvalue −1; u_a+(1/n)u_b has eigenvalue n−1. On the complement with both row and column sums zero, the eigenvalues are 0 on symmetric functions and −2 on skew functions. The symmetric dimension there is binom(n+1,2)−(n+1) (unsigned incidence rank full for a complete graph on >=3 labels); skew has dimension binom(n+1,2)−n (oriented incidence rank n).

At n=6 the transformed spectrum is 6^1,5^6,−1^6,0^14,−2^15. Removing the original seven branch-constant directions leaves 5^6,0^14,−2^15. The physical Moore primitive spectrum is instead 2^21,−3^14, since B²+B=6I on 35 dimensions with trace zero. This is a precise spectrum change under an outer transport: factorization counts remain coherent, triangle closure does not.

## Exact small atlas controls

Perfect matchings in lexicographic order:
    
    01|23|45  01|24|35  01|25|34  02|13|45  02|14|35
    02|15|34  03|12|45  03|14|25  03|15|24  04|12|35
    04|13|25  04|15|23  05|12|34  05|13|24  05|14|23

Six pentads (indices 0-based):

    [0,4,8,10,12] [0,5,7,9,13] [1,3,7,11,12]
    [1,5,6,10,14] [2,3,8,9,14] [2,4,6,11,13]

Images of the 15 synthemes as transpositions on pentads in this order:

    01 23 45 24 05 13 35 12 04 14 03 25 02 15 34.

The actual HS root 0 gives branches [1,4,25,30,35,40,45] and base pins [2,26,31,36,41,46]. The nonbase branch pentad numbers are [4,5,2,0,1,3]. The following replay checks every link and branch-simple cycle using the same physical chart:
```js
let M="01|23|45 01|24|35 01|25|34 02|13|45 02|14|35 02|15|34 03|12|45 03|14|25 03|15|24 04|12|35 04|13|25 04|15|23 05|12|34 05|13|24 05|14|23".split(" ").map(s=>s.split("|").map(x=>[+x[0],+x[1]]));
let P=[[0,4,8,10,12],[0,5,7,9,13],[1,3,7,11,12],[1,5,6,10,14],[2,3,8,9,14],[2,4,6,11,13]],key=m=>m.map(([a,b])=>[Math.min(a,b),Math.max(a,b)].join("")).sort().join("|"),keys=M.map(key);
let outer=M.map(m=>{let perm=Array(6);for(let [a,b] of m){perm[a]=b;perm[b]=a}
 return P.map(p=>P.findIndex(z=>z.join()===p.map(j=>keys.indexOf(key(M[j].map(([x,y])=>[perm[x],perm[y]])))).sort((a,b)=>a-b).join()))});
let adj=Array.from({length:50},()=>new Set());function edge(a,b){adj[a].add(b);adj[b].add(a)}
for(let i=0;i<5;i++)for(let a=0;a<5;a++){edge(5*i+a,5*i+(a+1)%5);edge(25+5*i+a,25+5*i+(a+2)%5);for(let j=0;j<5;j++)edge(5*i+a,25+5*j+(i*j+a)%5)}
let branches=[...adj[0]].sort((a,b)=>a-b),base=[...adj[branches[0]]].filter(x=>x!==0).sort((a,b)=>a-b);
let fib=branches.map((v,i)=>i===0?base:base.map(p=>[...adj[p]].find(w=>adj[v].has(w))));
let T=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>i===j?[0,1,2,3,4,5]:fib[i].map(p=>fib[j].findIndex(w=>adj[p].has(w)))));
let pents=[4,5,2,0,1,3];
for(let i=1;i<7;i++)for(let j=i+1;j<7;j++){
 let id=keys.indexOf(key(T[i][j].map((v,a)=>a<v?[a,v]:null).filter(Boolean)));
 let moved=outer[id].map((x,a)=>x===a?-1:a).filter(x=>x>=0);
 if(moved.join()!==[pents[i-1],pents[j-1]].sort((a,b)=>a-b).join())throw "bad";
}
let census={};function rec(a,L){if(a.length===L){if(a[1]>a.at(-1))return;let p=[0,1,2,3,4,5];
 for(let t=0;t<L;t++)p=p.map(v=>T[a[t]][a[(t+1)%L]][v]);let fix=p.filter((x,i)=>x===i).length;census[L][fix]=(census[L][fix]||0)+1;return}
 for(let i=a[0]+1;i<7;i++)if(!a.includes(i))rec([...a,i],L)}
for(let l=3;l<=7;l++){census[l]={};for(let i=0;i<7;i++)rec([i],l)}
console.log(census)
```
1,172 simple branch cycles across l=3..7; fixed-pin histograms {0:35},{0:105},{2:252},{1:420},{1:360}. All 15 link tests pass.

## Research connections

S6015's Mathieu duad lift separated a quotient symmetry from its actual full kernel. Here the exceptional S6 outer map makes an entire rooted graph reconstructible from pair labels, but *not isomorphic* to the canonical truncation. S6020's terraces showed why cycle tests must use named physical edge registers; the same branch loop has different fixed-pin counts under the outer representation. S6026's optimal hybrid metric demonstrates another exact distinction between aggregate spectral data and actual comparison data. The source's Berggren A5 pentad is now literally a point stabilizer in this outer six-letter chart, rather than just a five-matching family. This is exact for degree seven; no analogous outer isomorphism is asserted at 56 pins or for the degree-57 Moore graph.

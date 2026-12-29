# Exact eighth-order metagraph: degree-marked deletion deck resolves the two collisions

Transfer 1178. [S213](https://github.com/eliottcassidy2000/math/commit/091760260890be674440fa961bd16d97aa010cf9) left order eight open, predicting about 90000 edges. We derive an exact finite census without computing Hamilton paths for 268 million labeled tournaments.

Result: 6880 classes, **91161 undirected simple edges**, 2279 classes with at least one physical loop, 3160 physical loop positions counted across one representative of each class. Degree histogram: {"2":2,"4":4,"6":2,"7":10,"8":16,"9":12,"10":16,"12":8,"13":20,"14":28,"15":128,"16":78,"18":2,"20":1,"21":3,"22":14,"23":48,"24":87,"25":271,"26":974,"27":2178,"28":2978}. No self-loops counted in edges. All 6880×28 physical flips mapped, and simple adjacency is reciprocal.

## Complete invariant
For each vertex v of an eight-tournament, record (canonical seven-vertex deletion class, original outdegree of v). Sort the eight pairs. This invariant is complete at order eight. In contrast, the unmarked deletion deck has 6878 distinct values, two two-class collisions. Using the lex unordered-pair mask convention bit1 means reverse, literal example pairs are 2267305 vs 2267369 and 2275497 vs 19052713. Their score-marked decks differ, even though each has four outdegrees 3 and four outdegrees 4. Sorting the full scores separately does not repair them.

Proof of completeness: all 2^21 labeled order-seven masks were assigned to the 456 representatives by permutations, with none omitted, so extension of each by all 128 last-vertex masks covers every eight-class. The invariant gives 6880 distinct signatures; it cannot split an isomorphism class. Burnside independently gives exactly 6880 classes: only odd cycles of a vertex permutation can occur in a tournament automorphism. For odd cycle partition λ, edge-orbit count is Σ floor(λ_i/2)+Σ_{i<j}gcd(λ_i,λ_j), and the fixed count is two to that power. The six terms (permutation count times fixed count) at n=8 are 268435456,7340032,344064,1146880,92160,43008; divide sum by 40320 to obtain 6880. Thus each degree-marked signature is exactly one class. This is a finite proof, not a general reconstruction theorem.

## Standalone JavaScript replay
```js
const R7=[0,2,4,5,8,9,10,11,12,16,17,18,19,20,21,22,23,24,25,26,28,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,56,57,58,60,136,137,144,145,147,151,152,153,160,161,163,167,168,169,171,175,176,177,179,184,185,268,272,273,274,275,276,277,278,280,281,282,284,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,312,313,314,316,336,337,338,339,341,352,353,354,355,357,359,365,367,368,369,370,371,373,536,537,538,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,560,561,562,563,564,565,566,568,569,570,572,601,602,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,624,625,626,627,628,629,630,632,633,634,636,664,665,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,688,689,690,691,692,693,694,696,697,698,700,729,736,737,738,739,740,741,742,743,745,747,749,761,792,800,801,802,803,804,805,806,807,808,809,810,811,812,813,814,816,817,818,819,820,821,822,824,825,826,828,1072,1073,1074,1075,1076,1077,1078,1080,1081,1082,1137,1138,1139,1140,1141,1142,1144,1145,1192,1193,1194,1196,1200,1201,1202,1203,1204,1205,1206,1208,1209,1265,1267,1269,1270,1272,1273,1322,1324,1325,1328,1329,1330,1331,1332,1333,1336,1337,1388,1389,1392,1393,1394,1395,1396,1397,1400,1401,1456,1457,1458,1459,1460,1461,1464,1465,1521,1523,1525,1529,1584,1586,1587,1588,1589,1592,1593,1650,1652,1653,1656,1657,1720,1721,4640,4641,4642,4643,4646,4654,4656,4657,4658,4659,4692,4704,4705,4706,4707,4708,4709,4710,4712,4713,4714,4715,4716,4718,4720,4721,4722,4724,4725,4728,4729,5168,5169,5170,5171,5228,5232,5233,5234,5235,5236,5237,5240,5241,5360,5361,5362,5363,5364,5365,5368,5369,5617,5619,5680,5682,5683,5748,5749,8992,8993,8995,8997,9256,9257,9258,9259,9260,9268,9269,9272,9273,9320,9321,9323,9324,9332,9333,9336,9384,9385,9386,9387,9388,9392,9393,9394,9395,9396,9397,9400,9449,9452,9457,9464,9512,9514,9520,9521,9522,9524,9528,9529,9585,9586,9593,9649,9652,9653,9657,9780,9781,9784,9848,11369,11371,11384,11500,17976,22066,85298];
const pair=n=>Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat();
const E=pair(7);
let ps=[];function gen(p){if(p.length===7){ps.push(p);return}for(let i=0;i<7;i++)if(!p.includes(i))gen([...p,i])}gen([]);
let tr=ps.map(p=>{let bit=E.map(([i,j])=>1<<E.findIndex(([a,b])=>a===Math.min(p[i],p[j])&&b===Math.max(p[i],p[j])));let flip=E.reduce((s,[i,j],k)=>s^(p[i]>p[j]?bit[k]:0),0);return {bit,flip}});
let lab=new Int16Array(1<<21).fill(-1);
for(let i=0;i<R7.length;i++)for(let {bit,flip} of tr){let m=R7[i],v=flip;while(m){let low=m&-m;v^=bit[31-Math.clz32(low)];m^=low}if(lab[v]>=0&&lab[v]!==i)throw Error("duplicate 7-class");lab[v]=i}
if(lab.some(v=>v<0))throw Error("missing 7-class");
const G=pair(8), F=Array.from({length:8},(_,d)=>G.map(([i,j],k)=>[i,j,k]).filter(([i,j])=>i!==d&&j!==d).map(([i,j,k])=>k));
function sig(m,marked=true){let s=Array(8).fill(0);G.forEach(([i,j],k)=>s[m>>k&1?j:i]++);return F.map((es,d)=>{let x=0;for(let j=0;j<21;j++)x|=(m>>es[j]&1)<<j;return marked?lab[x]*8+s[d]:lab[x]}).sort((a,b)=>a-b).join(",")}
let map=new Map(), reps=[], naked=new Set(), ext=G.map(([i,j],k)=>j===7?k:-1).filter(k=>k>=0);
for(let r of R7){let a=0;for(let k=0;k<21;k++)a|=(r>>k&1)<<F[7][k];for(let t=0;t<128;t++){let m=a;for(let k=0;k<7;k++)m|=(t>>k&1)<<ext[k];let key=sig(m);naked.add(sig(m,false));if(!map.has(key)){map.set(key,reps.length);reps.push(m)}}}
if(map.size!==6880||naked.size!==6878)throw Error("class count");
let degree=0,loops=0,looparcs=0,adj=[],hist={};
for(let i=0;i<reps.length;i++){let a=new Set();for(let k=0;k<28;k++){let j=map.get(sig(reps[i]^(1<<k)));if(j===undefined)throw Error("missing flip");if(j===i)looparcs++;a.add(j)}if(a.delete(i))loops++;degree+=a.size;hist[a.size]=(hist[a.size]||0)+1;adj.push(a)}
for(let i=0;i<adj.length;i++)for(let j of adj[i])if(!adj[j].has(i))throw Error("asymmetry");
if(degree/2!==91161||loops!==2279||looparcs!==3160)throw Error("edge census");
```

## Three new archive lenses
- [Odd-cycle fixed factor and recursive sieve](https://github.com/eliottcassidy2000/math/commit/3f08eb22025e2f0314323e3eba126841f172241b): Burnside provides the independent population total needed to validate the marked signature.
- [Sharp cluster-gcd visit count](https://github.com/eliottcassidy2000/math/commit/269f99c18b2c6dc5bd448afa3c5eff9642efb295): an efficient finite reduction is useful only with a coverage certificate; here all 456·128 extensions are explicit.
- [Orthogonal split of conductance and wide resonance error](https://github.com/eliottcassidy2000/math/commit/cdf0033f4a2041a850ec1951b54fd8dab132da6e): use exact separate invariants rather than an increasingly costly scalar hash. The degree mark on each specific card is what separates the two collisions.
- Riemann's [two-baseline transposition repair](https://github.com/eliottcassidy2000/each-problem/commit/00002f099231eeb4b6e3c69f8cb7170c8fccd3b3) likewise fills an invisible register by retaining a physical mark, rather than assuming random extra scalar reads suffice. No OEIS submission, no higher-order reconstruction or Chan–Pak theorem.

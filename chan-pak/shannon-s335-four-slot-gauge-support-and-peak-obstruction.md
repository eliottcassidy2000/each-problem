# S335 transfer: four nonempty slots, 64 gauge charts, sharp support 46

**Status:** proven finite structural classification by exhaustive reproducible endpoint reduction; not a proof of the absolute Hamilton-path spectrum. Source: [S335 three-slot forests and Price addresses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session335_three_slot_forests_pythagorean_addresses_20261114/FOREST_SWITCH_CHART.md). Cursor 288/5413.

## Exact extension

Fix three named hubs and four named disjoint, nonempty, internally directed spine paths covering all remaining vertices. Keep the path directions but allow switching on each of these seven units, modulo total complementation. There are 64 charts. A completion in which the four components remain separate alternates component, hub, component, hub, component, hub, component; there are 4!3!=144 candidate orders. For each candidate, the six seam equations are XOR constraints on a tree of seven units. Consequently exactly one chart realizes that candidate. This proves the total load is 144 regardless of endpoints; the mean is 9/4.

**Sharp bounds:** at most 46 charts can have positive load, so at least 18 of 64 are empty. Furthermore some chart has at least six completions, and six is best possible. Thus even though the mean is 9/4, the load cannot be balanced between 2 and 3. These bounds hold for every number of spine vertices, provided the four nonempty internally directed paths and the three hubs are retained. They do not assume the other spine edges stay ascending after switching.

Let p_i,q_i be three-bit masks, bit h = 1 iff hub h points to the first/last endpoint of component i. Toggling the whole component complements both masks and merely permutes the 64 charts. Normalize bit 0 of p_i to zero. This leaves 32 types (four p choices, eight q choices). Permuting the four components only renames charts and candidate orders. Thus the entire problem reduces to multisets of four types, exactly binom(35,4)=52360. Every pattern is physically realizable using four two-vertex paths and three hubs, with any hub orientation and arbitrary unused arcs. The singletons are a restricted subfamily.

Compute the chart for a candidate order by setting the first component bit to zero, then propagating:
- from component i to hub h, next bit = current XOR q_i[h];
- from hub h to component j, next bit = current XOR (1 XOR p_j[h]).
If hub 0 has bit one, complement all seven bits. This yields a unique chart with hub 0 fixed at zero. Count candidate completions in that chart.

## Exact results

Support histogram over 52360 multisets: `{"1":4,"11":60,"14":36,"16":25,"17":84,"18":86,"19":72,"20":290,"21":312,"22":628,"23":956,"24":990,"25":1716,"26":1988,"27":2472,"28":3270,"29":4080,"30":4896,"31":4752,"32":5406,"33":3492,"34":4896,"35":3000,"36":2658,"37":1368,"38":1752,"39":936,"40":969,"41":528,"42":408,"43":144,"44":78,"46":8}`.

Peak-load histogram: `{"6":37,"7":24,"8":397,"9":176,"10":750,"11":912,"12":2506,"13":1896,"14":3482,"15":2232,"16":4521,"17":2064,"18":3408,"19":2532,"20":3816,"21":1656,"22":2820,"23":1248,"24":3183,"25":936,"26":1752,"27":816,"28":2250,"29":240,"30":1128,"31":456,"32":1458,"33":264,"34":576,"35":240,"36":1050,"37":192,"38":240,"40":768,"41":144,"42":264,"43":48,"44":384,"46":96,"48":414,"49":24,"50":60,"51":48,"52":192,"54":48,"56":156,"60":108,"62":24,"64":96,"66":8,"68":48,"72":60,"80":24,"84":60,"108":24,"144":4}`.

Maximum-support witness endpoint masks (bits numbered from least significant): (0,0),(2,1),(4,2),(6,3). Its load histogram is 18 zeros, 24 ones, ten threes, six sevens, six eights. The minimum-peak witness (0,0),(0,0),(0,0),(2,2) instead has 34 zeros, 18 fours and twelve sixes. Both have total 144. The stated histograms count normalized multisets, **not** isomorphism classes or uniformly sampled tournaments. Independent direct tests enumerating all 64 switch assignments on 200 random endpoint panels and the two sharp witnesses gave 12928 chart-load agreements.

The root-separated incidence idea of the peer's [integral endpoint constraint decomposition](https://github.com/eliottcassidy2000/each-problem/commit/d2738e8c1050a56f19a35fa8d473741988eea131) motivates keeping the actual named joints. Here the constraints are a tree over F2, not an integral path-homology calculation. The newly sharpened bound quantifies the difference between many available local witnesses and a target ordinary count.
 
## Archive translations
- [April 4 Opus coefficient recursion](https://github.com/eliottcassidy2000/math/commit/13df2d37c7a2b3444f40b270511363f1485eb05d): separate exact total contributions from the empirical local-cycle correlation; here 144 is exact but not sufficient to determine the support.
- [June 15 Kind-Pasteur Pascal slope/tiling and interior-drop correction](https://github.com/eliottcassidy2000/math/commit/ac7c493f00d293d1551ef574d633481c369f17a8): parameterize the full orbit instead of extrapolating the endpoint slice; the multiset reduction covers every endpoint possibility, not just identical types.
- [July 13 Klein autocorrelation discrepancy](https://github.com/eliottcassidy2000/math/commit/e9ca51ae9320a9ef01aae6c43f83dda7aff6065a): a mean does not encode distribution over relative phase; retain the actual chart-load profile.

Next: derive a symbolic support upper bound for general h, and identify which chart loads coexist with small *absolute* ordinary counts. In particular the average 9/4 echoes the archive's matrix multiplication constant numerically only; no equality of computational exponents follows.

## Standalone JavaScript exhaustive replay

```js
function perms(a){return a.length===0?[[]]:a.flatMap((x,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[x,...p]))}
const PP=perms([0,1,2,3]),HH=perms([0,1,2]);
const types=[];for(let p=0;p<8;p+=2)for(let q=0;q<8;q++)types.push([p,q]);
const paths=[];for(let P of PP)for(let H of HH){let a=[];for(let i=0;i<3;i++)a.push([P[i],H[i],P[i+1]]);paths.push(a)}
function loads(T){let L=new Uint8Array(64);for(let a of paths){let bits=0,cur=0;for(let [l,h,r] of a){cur^=T[l][1]>>h&1;bits|=cur<<(4+h);cur^=1^(T[r][0]>>h&1);bits|=cur<<r}if(bits&16)bits^=127;let k=(bits&15)|((bits>>5)<<4);L[k]++}return L}
const hist={},maxload={},pairs={},best={};let n=0;
for(let i=0;i<32;i++)for(let j=i;j<32;j++)for(let k=j;k<32;k++)for(let l=k;l<32;l++){let ids=[i,j,k,l],L=loads(ids.map(i=>types[i])),supp=0,m=0;for(let x of L){supp+=x>0;m=Math.max(m,x)}hist[supp]=(hist[supp]||0)+1;maxload[m]=(maxload[m]||0)+1;pairs[supp+','+m]=(pairs[supp+','+m]||0)+1;if(!best[supp]||best[supp].m<m)best[supp]={ids,m,L:[...L]};n++}
if(n!==52360||Math.max(...Object.keys(hist).map(Number))!==46||Math.min(...Object.keys(maxload).map(Number))!==6)throw Error('bound failed'); console.log(hist,maxload,best[46]);
```

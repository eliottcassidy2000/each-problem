# Erdős 151: the one-deletion law and its Petersen exception

Dec 26 2026. Independent complete extension of [the 43 weak cobipartite link cards](https://github.com/eliottcassidy2000/each-problem/commit/1c26c4e9298235bbaf78427a08ce078ee31d7fee), [all 53,907 bad precolors and owner tariff](https://github.com/eliottcassidy2000/each-problem/commit/2e08bdc762ec9d9a1197e9b6416515a1cfb0bfcc) and [Lagrange's one-deletion repair of six hard cases and exterior lock example](https://github.com/eliottcassidy2000/each-problem/commit/24344586cf6a10ac235ea2aa9e5a26e47828b76d). Unrestricted #151 remains open.

## The deletion-only repair

Fix a triangle-free marked precolor Q on a cobipartite link L of the new apex x. An old hit link maximal clique means it contains a mark of Q; a missed one contains none. Choose a set W of apex endpoints that hits every missed clique. Delete exactly Q[W], the marks of Q whose two endpoints lie in W, and mark the spokes xW. No additions inside the old graph; therefore existing exterior owners blocking additions are irrelevant. The new selector is triangle-free provided the old graph was triangle-free. Retain only W for which every originally hit maximal link clique STILL has a mark after deletion; this is a stronger condition than just hitting the new apex cliques. The cost of this deletion-only, old-link-coverage-preserving operation is |Q[W]|. Every feasible W of this kind is explicitly tested in the replay.

**Exact census:** among all 53,907 weak bad masks on the 43 fixed named degree-ten split cards, 53,895 have minimal cost ONE, 12 have minimal cost TWO (and all twelve are on the five-matching prism). All 208 low-owner masks (12 min-one, 196 min-two exterior addition owners) have a one-deletion repair independent of the particular physical owner assignment. This includes every one of the 136 min-two residual additive failures and all six min-one hard masks. No one-deletion repair is asserted to preserve arbitrary ambient coverage.

The number of distinct feasible *single deletion edges* across the 53,895 one-deletion cases has histogram (number of options : number of masks):
```json
{"1":120,"2":1200,"3":1980,"4":5929,"5":16152,"6":17465,"7":7128,"8":2791,"9":870,"10":220,"11":40}
```
In particular all 24,273 bad masks away from the matching prism have at least four distinct single-deletion options, so any true old selector in which at most three link marks are externally locked admits a deletion-only extension on every such card. A lock means an old maximal clique has that sole mark (we may overcount by including any old clique that would cease to be maximal after introducing the apex). This is a sufficient condition because keeping all other old marks and all prior hit clique marks preserves old coverage; maximal cliques containing x correspond to maximal link cliques. The 12 two-deletion cases each have 15 distinct optimal deletion pairs, treated below.

## All twelve exceptions are complementary pentagons

On L=two K5 shores joined by the five matched cross edges, label corresponding vertices 0,...,4 on each shore. Mark a 5-cycle C in the first shore, and its complement C' (another 5-cycle) in the second, no cross marks. These 12 named masks are bad: W must hit each of the five cross pairs. Because removing a redundant spoke never increases deletion cost, assume exactly one per matched pair; write S for indices selected in the first shore, and S^c for the second. Then cost=e_C(S)+e_C'(S^c). The exact 32-choice histogram is 20 at cost 2, 10 at cost 3, two at cost 5. Indeed for |S|=0 or 5 cost5; for |S|=1 or4 cost3; |S|=2 or3 cost2 (degree two on both complementary cycles, and the relation between edges on a pair and its three-element complement gives the same sum). All optimal deletions preserve the hit shore cliques. There are 12 labeled cycles C, so the census proves these exhaust the cost-two masks.

The 20 optimal spoke choices produce 15 distinct deletion pairs. Their graph, whose ten vertices are the ten old marked edges, is **the Petersen graph**: in each shore, five pairs join incident cycle edges, giving its line 5-cycle. The five cross-shore pairs match the complementary two-edge cuts. Concretely use top cycle edges 01,14,24,23,03 in that cyclic order. Bottom marks in local label coordinates are 02,04,12,13,34, line-cycle order 02,12,13,34,04. The cross pairing takes top [01,14,24,23,03] to bottom [34,02,13,04,12]; as indices in the listed bottom line-cycle, these are [3,0,2,4,1], i.e. step two. This is the familiar Petersen construction. Example original labels Q=[01,03,14,23,24,57,59,67,68,89]; exact sample deletion pairs
[["1536",5],["65664",5],["524292",5],["589824",5],["1152",5],["1049600",5],["129",5],["1572864",5],["262656",5],["516",5],["5",5],["327680",5],["16777217",5],["17039360",5],["17825792",5]]
use the host-edge bit order i<j lexicographic; the explicit 32-choice loop below produces the physical pairs.

**Sharp exterior lock budget in the no-addition model.** Singly locked old marks must cover the Petersen deletion edges unless a particular pair is jointly locked by an old clique with precisely those two marks. A cross-shore deletion pair cannot be jointly locked: its four endpoints are not a clique in the five-matching host, and no exterior clique can repair that missing adjacency. Hence to block all repairs at least five single locks are needed, one covering each cross-shore matching edge. With exactly five, their complement chooses one edge from each matched pair of old marks; by the same complementary pentagons calculation there are at least TWO surviving intra-shore candidate pairs. Those need separate two-mark locks. With six single locks, a Petersen vertex cover exists (independence number four), sufficient without pair locks. Both tariffs can be realized by external private vertices: a single lock adds a tip adjacent exactly to the endpoints of one marked edge; a two-lock adds a tip adjacent to the three endpoints of incident old marks in one shore, with its spokes unmarked. These new vertices are mutually nonadjacent and are not adjacent to x. The extended old graph is still covered and triangle-free with respect to its marks. For any particular surviving lock-pair configuration, each deleted mark's only possible lost old covering obligations are the named locks; on our minimal fixture they suffice to block precisely the selected candidates. This prices **this deletion-only extension** (not every possible exchange, not a selector nonexistence theorem). Five single + two pair locks is an attainable minimal obstruction with five singles; six single locks is the optimum when pair locks forbidden.

If W uses more than one endpoint of some matched pair, shrink W to one per pair: its deletion set can only decrease. For a one-per-pair choice with cost 3 or 5, all deleted marks lie on one shore as a path of three edges or the whole pentagon, and hence contain an adjacent-edge optimal pair. Consequently blocking the 15 pairs also blocks every higher-cost deletion-only spoke repair. An independent four-set of the Petersen graph can be given by two nonadjacent top marks and two nonadjacent bottom marks avoiding their matching partners; for example in the line-cycle numbering the zero and two of the top shore and one and four of the bottom shore (with the matching indices [3,0,2,4,1]). Hence the six-single cover is attainable.

## Independent finite replay

Definitions: columns C encode cross adjacency from the first shore; dimensions sum to 10. The weak on/off branch works because every apex choice must either contain an old marked internal edge or miss a whole unmarked link clique. Choose one such obstruction per W, exhaust exact free triangle-free completions, then test deletion-only repair. Data table per card:
| C | bad | one deletion | two deletion | min number of optimal deletion sets |
|---|---:|---:|---:|---:|
|0,0,1,2,4,8|4674|4674|0|4|
|0,1,1,2,4,8|1098|1098|0|5|
|0,1,2,3,4,8|221|221|0|5|
|1,1,1,2,4,8|192|192|0|6|
|1,1,2,2,4,8|232|232|0|6|
|1,1,2,3,4,8|39|39|0|6|
|1,1,2,4,6,8|31|31|0|7|
|1,2,3,3,4,8|19|19|0|7|
|1,2,3,4,8,12|17|17|0|7|
|0,1,2,4,8|2784|2784|0|4|
|0,1,2,4,24|672|672|0|5|
|0,1,2,12,20|143|143|0|5|
|1,1,2,4,8|672|672|0|5|
|1,1,2,4,24|140|140|0|6|
|1,1,2,12,20|33|33|0|6|
|1,2,3,4,8|143|143|0|5|
|1,2,3,4,24|33|33|0|6|
|1,2,4,8,16|29634|29622|12|1|
|1,2,4,8,17|2646|2646|0|4|
|1,2,4,8,19|286|286|0|5|
|1,2,4,9,17|286|286|0|5|
|1,2,4,9,24|834|834|0|4|
|1,2,4,11,24|68|68|0|6|
|1,2,4,24,24|156|156|0|6|
|1,2,4,24,25|33|33|0|7|
|1,2,5,12,20|68|68|0|6|
|1,2,5,12,24|139|139|0|4|
|1,2,12,12,20|33|33|0|7|
|1,2,12,13,20|11|11|0|8|
|1,2,12,20,24|4818|4818|0|4|
|1,2,12,20,25|427|427|0|5|
|1,2,12,21,26|4|4|0|11|
|1,6,10,12,18|427|427|0|5|
|1,6,10,13,20|2|2|0|10|
|1,6,10,18,28|1674|1674|0|6|
|1,6,10,19,28|10|10|0|10|
|1,6,10,20,24|1144|1144|0|4|
|1,6,10,20,26|22|22|0|8|
|3,5,6,9,18|4|4|0|11|
|3,5,9,14,18|10|10|0|10|
|3,5,10,20,24|2|2|0|5|
|3,5,10,20,25|10|10|0|8|
|3,5,10,22,25|16|16|0|10|

```js
function pop(x){let k=0;while(x){x&=x-1n;k++}return k}
function build(C){let n=10,a=n-C.length,b=C.length,F=(1<<n)-1,adj=Array.from({length:n},(_,i)=>(i<a?(1<<a)-1:F^((1<<a)-1))^(1<<i));for(let j=0;j<b;j++)for(let i=0;i<a;i++)if(C[j]>>i&1){adj[i]|=1<<(a+j);adj[a+j]|=1<<i}
let cl=[];for(let m=1;m<=F;m++){let q=F,ok=true;for(let i=0;i<n;i++)if(m>>i&1){if((adj[i]&m)!==(m^(1<<i))){ok=false;break;}q&=adj[i]}if(ok&&!q)cl.push(m)}
let E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(adj[i]>>j&1)E.push([i,j]);let bits=E.map((_,i)=>1n<<BigInt(i)),em=m=>E.reduce((z,[i,j],k)=>(m>>i&1)&&(m>>j&1)?z|bits[k]:z,0n),CE=cl.map(em),W=Array.from({length:F+1},(_,m)=>({m,pos:em(m),neg:cl.map((c,i)=>!(c&m)?CE[i]:null).filter(x=>x!==null)}));
let choices=W.map(o=>({...o,neg:o.neg.filter((x,i)=>!o.neg.some((y,j)=>i!==j&&(y&x)===y&&(x!==y||j<i)))})).sort((x,y)=>x.neg.length-y.neg.length);
let cubes=[],Q=Array(n).fill(0),seen=new Set,calls=0;
function rec(on,off){if(calls++>=1000000)throw "cap";let key=on+","+off;if(seen.has(key))return;seen.add(key);let best=null;for(let w of choices){if(w.pos&on||w.neg.some(m=>(m&off)===m))continue;let opt=[];for(let i=0;i<E.length;i++)if((w.pos&bits[i])&&!(off&bits[i])){let [x,y]=E[i];if(!(Q[x]&Q[y]))opt.push([i,bits[i]])}for(let m of w.neg)if(!(m&on))opt.push([-1,m]);if(!opt.length)return;if(best===null||opt.length<best.length){best=opt;if(best.length===1)break}}if(best===null){cubes.push([on,off]);return}for(let [i,m] of best)if(i===-1)rec(on,off|m);else{let [x,y]=E[i];Q[x]|=1<<y;Q[y]|=1<<x;rec(on|m,off);Q[x]^=1<<y;Q[y]^=1<<x}}
rec(0n,0n);let tri=[];for(let m=1;m<=F;m++)if(pop(BigInt(m))===3){let e=em(m);if(pop(e)===3)tri.push(e)}
let masks=new Set;for(let [on,off] of cubes){let free=bits.filter(b=>!((on|off)&b));function go(j,m){if(j===free.length){masks.add(m);return}go(j+1,m);let b=free[j];if(!tri.some(t=>((m|b)&t)===t))go(j+1,m|b)}go(0,on)}return {E,CE,W,masks,cl}}
let cards=[[0,0,1,2,4,8],[0,1,1,2,4,8],[0,1,2,3,4,8],[1,1,1,2,4,8],[1,1,2,2,4,8],[1,1,2,3,4,8],[1,1,2,4,6,8],[1,2,3,3,4,8],[1,2,3,4,8,12],[0,1,2,4,8],[0,1,2,4,24],[0,1,2,12,20],[1,1,2,4,8],[1,1,2,4,24],[1,1,2,12,20],[1,2,3,4,8],[1,2,3,4,24],[1,2,4,8,16],[1,2,4,8,17],[1,2,4,8,19],[1,2,4,9,17],[1,2,4,9,24],[1,2,4,11,24],[1,2,4,24,24],[1,2,4,24,25],[1,2,5,12,20],[1,2,5,12,24],[1,2,12,12,20],[1,2,12,13,20],[1,2,12,20,24],[1,2,12,20,25],[1,2,12,21,26],[1,6,10,12,18],[1,6,10,13,20],[1,6,10,18,28],[1,6,10,19,28],[1,6,10,20,24],[1,6,10,20,26],[3,5,6,9,18],[3,5,9,14,18],[3,5,10,20,24],[3,5,10,20,25],[3,5,10,22,25]],hist={};
for(let C of cards){let {E,CE,W,masks}=build(C),h={};for(let q of masks){let old=CE.filter(c=>c&q).map(c=>c&q),min=99,opts=new Set;
for(let w of W){if(!w.neg.every(c=>q&c))continue;let d=q&w.pos;if(old.some(c=>!(c&~d)))continue;let k=pop(d);if(k<min){min=k;opts=new Set}if(k===min)opts.add(d)}
if(min<1||min>2)throw "bad";h[min]=(h[min]||0)+1;hist[min]=(hist[min]||0)+1;if(min===2&&opts.size!==15)throw "Petersen"};
console.log(C,masks.size,h)}
if(hist[1]!==53895||hist[2]!==12)throw "census";console.log(hist);
```
Archive transfer: [Petersen triple-cycle matching](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4) and the [private light rim hardness](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/nemenyi-erdos151-heavy-phase-hall-even-directed-circuit-and-private-rim-hardness.md) explain why physical single and pair locks differ. The new Petersen graph is *the exact deletion option graph on the ten old edges*, not the graph of link vertices.

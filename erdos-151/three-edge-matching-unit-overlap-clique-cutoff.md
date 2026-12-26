# Erdős #151: exact unit-overlap clique cutoff for literal matching banks

Work on 12 labeled sites. Each menu is a three-edge matching with a six-site support, named by the unordered balanced cut defined by that support. Consider only edge-disjoint matching families with **distinct** named cuts. The failed cuts of a matching are those that split none of its three pairs. This continues the [zero-overlap path law](https://github.com/eliottcassidy2000/each-problem/commit/94b57af1c50712f84da7b639a6aed7eeea32e80c), not a proof of unrestricted #151.

## Exact two-menu test

For two matchings, failed cuts shared by both are unions of components of their union. Count via the coefficient of z^6, divided by two. A complete list of component-size vectors, with multiplicities for a fixed first matching, is obtained by enumerating the three disjoint pairs as below. The possible shared-cut counts are 0, 1, 3, 4, 5, 6, 8, 10: **never two**. For one shared cut the component sizes are 6+2+1+1+1+1 (alternating P6 plus a spare edge) or 6+1+1+1+1+1+1 (alternating C6). The C6 case repeats the named cut and is prohibited here. In the other case one matching saturates P6 and the other supplies two path edges and the spare edge. The unique repeat is the name of the saturating matching. Thus a unit-overlap pair is not admissible when both of its own names are forbidden repeats. Its chosen physical supports meet in four vertices, never two.

## All-cheap banks

A pair is cheap if it has at most one shared failed cut. On distinct names the zero type is the alternating P7; the unit type is P6+P2 as above. Any matching can be relabeled to 01,23,45. The fixed-root cheap neighbor bank has 288 zero and 720 unit neighbors. Intersect neighbor lists in increasing order to enumerate all cliques, appending each vertex at most once. These are labeled counts through the fixed root, not counts modulo isomorphism.

| Bank size | Histogram (unit pairs : number of banks) |
| --- | --- |
| 5 | 0:11232, 2:57600, 3:93600, 4:50400 |
| 6 | 0:2304 |
| 7 | 0:384 |
| 8+ | none |

Thus **a unit collision caps an all-cheap bank at five**, sharply. Every cheap bank of size six or seven is genuinely zero-overlap. The path classifier and counts were independently checked by literal cut-bitset intersections, not by spectral or floating-point tests.

A nine-name family must have at least **four pairs with at least three common failed cuts**. If there were at most three such expensive pairs, any unit pair could be retained while deleting at most one endpoint of each expensive pair, yielding a cheap family of size at least six still containing that unit pair. This is impossible. With no unit pairs, delete at most three vertices to get a zero clique of size six. Its supports lie in a common seven-set: normalized against two six-sets sharing five sites, a Johnson clique either shares that five-core or lies in their seven-element union; the five-core case uses two of its ten internal edges per matching, so has size at most five. At most seven disjoint matchings in the full family can be supported within that seven-set, by the 21-edge budget. At least two lie outside. Any outside support is five-intersecting with at most two among the six distinct supports in the seven-set, so creates at least four expensive pairs with that clique alone. Contradiction.

This last inequality counts **pairs**, not raw surplus multiplicity. The same cut can repeat in several pair intersections, so multiplying four by three does not in general give twelve units of physical repeated-cut debt. The result is a prefilter for the [harmonic deficit budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798282288544099), not its replacement.

## Replay

~~~js
function cheap(){
let n=12,fix=[[0,1],[2,3],[4,5]], M=[],cand=[];
function pair(a,b){return a<b?1n<<BigInt(a*12+b):1n<<BigInt(b*12+a)}
function make(e){let S=0,E=0n,adj=new Int16Array(12);for(let [a,b]of e){S|=1<<a|1<<b;E|=pair(a,b);adj[a]|=1<<b;adj[b]|=1<<a}return {S,E,adj,e:e.slice()}}
function pc(b){let n=0;for(;b;b&=b-1)n++;return n}
function connects(a,b,mask){let c=mask&-mask,old=0;while(old!==c){old=c;for(let v=0;v<12;v++)if(c>>v&1)c|=(a.adj[v]|b.adj[v])&mask}return c===mask}
function w(a,b){if(a.E&b.E)return -1;let r=pc(a.S&b.S);if(r===5)return connects(a,b,a.S|b.S)?0:-1;if(r===4){for(const [h,g] of [[a,b],[b,a]]){let d=g.S&~h.S;const i=31-Math.clz32(d&-d),j=31-Math.clz32(d^(d&-d));if(g.adj[i]>>j&1&&connects(a,b,h.S))return 1;} }return -1}
function rec(free){if(M.length===3){let o=make(M);if(w(root,o)>=0)cand.push(o);return}if(free.length<2*(3-M.length))return;const [a,...tail]=free;rec(tail);for(let i=0;i<tail.length;i++){M.push([a,tail[i]]);rec(tail.filter((_,j)=>i!==j));M.pop()}}
let root=make(fix);rec(Array.from({length:n},(_,i)=>i));
let A=Array.from({length:cand.length},()=>new Set());for(let i=0;i<cand.length;i++)for(let j=i+1;j<cand.length;j++)if(w(cand[i],cand[j])>=0){A[i].add(j);A[j].add(i)}
let best=[[]],nodes=Array(12).fill(0),hist={},example={};function dfs(P,L){nodes[L.length]++;if(L.length>=4){let p=0;for(let i=0;i<L.length;i++){p+=w(root,cand[L[i]]);for(let j=0;j<i;j++)p+=w(cand[L[i]],cand[L[j]]);}let key=[L.length+1,p].join(":");hist[key]=(hist[key]||0)+1;if(!example[key])example[key]=[fix,...L.map(i=>cand[i].e)];}if(L.length>best[0].length)best=[L.slice()];else if(L.length===best[0].length&&best.length<8)best.push(L.slice());for(let i=0;i<P.length;i++){let x=P[i];dfs(P.slice(i+1).filter(y=>A[x].has(y)),L.concat(x));}}dfs(cand.map((_,i)=>i),[]);
return {hist,example,neighbors:cand.length,max:best[0].length+1,nodes,best:best.map(L=>[fix,...L.map(i=>cand[i].e)]),weights:best.map(L=>[root,...L.map(i=>cand[i])].map((a,i,B)=>B.map(b=>w(a,b))))}
}
const z=cheap();
console.log(z.neighbors,z.nodes,z.hist);
~~~

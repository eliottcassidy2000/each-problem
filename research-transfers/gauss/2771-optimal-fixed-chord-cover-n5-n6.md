# Transfer 2771 — exact minimum free-arc universality at orders five and six

Source [codex S276/HYP-3143](https://github.com/eliottcassidy2000/math/commit/27e46bc032c609cf84c72dd8cc5ba58e661d6fc1): the n=4 fixed-filler two-bit class cover, with explicit next target for n5/n6. Here the exact small-order target closes for ordinary unlabeled tournament classes (not converse-merged).

Encode the edge (i,j), i<j, in lexicographic order, bit1 means i→j. A subcube has free-edge mask M, fixed bitmask B disjoint from M, and orientations B|s, s⊆M. Classify each orientation by literal vertex permutation orbits. Exhaustive exact bitmask census:

* n=5, 12 classes. Four free bits (minimum by counting) give 120 universal subcubes among choose(10,4)·64=13,440. First M=184,B=773; free edges 04,12,13,23, fixed arcs 0→1,2→0,0→3,4→1,2→4,3→4. All 120 are one relabeling orbit (the representative has 120 distinct permuted scaffolds).
* n=6, 56 classes. Six free bits would meet the naive ceil(log2 56) bound, but the full choose(15,6)·512=2,562,560 subcube census has maximum only 47 classes, attained 1440 times; zero universal. Lower dimensions cannot be universal because they embed in a six-free-bit cube. Seven free bits suffice: 720 universal scaffolds among choose(15,7)·256=1,647,360, all one permutation orbit (720 distinct images from the representative). First M=5907,B=24748; free edges 01,02,05,15,23,24,34; fixed arcs 0→3,0→4,1→2,3→1,1→4,5→2,3→5,4→5. This closes the actual fixed-filler minimum at seven, not six.
* The n5 free graph is a triangle plus a disjoint edge; n6 free graph two triangles plus a joining edge. Thus the two-fold microcosm grows a real connector, rather than simply adding a diagonal matching.

The universal scaffold orbit statement follows by explicit permutation of both masks: free masks carry no orientation, fixed arcs transform with their signs. Each orbit size equals total universal count. Exact replay:
```js
// Node or browser JS: exhaustive class subcube bank, n=5 or6
function census(n,k){
 let edges=[],ind=Array.from({length:n},()=>Array(n));
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ind[i][j]=ind[j][i]=edges.length;edges.push([i,j])}
 let ps=[];function perm(p,left){if(!left.length){ps.push(p);return}for(let v of left)perm([...p,v],left.filter(w=>w!==v))}
 perm([],Array.from({length:n},(_,i)=>i));
 let N=1<<edges.length,ids=new Int16Array(N).fill(-1),classes=0;
 for(let m=0;m<N;m++)if(ids[m]<0){let id=classes++;for(let p of ps){let x=0;for(let i=0;i<edges.length;i++){let [u,v]=edges[i],a=p[u],b=p[v],bit=((m>>i)&1)^(a>b?1:0);x|=bit<<ind[a][b]}ids[x]=id}}
 let pop=x=>{x=x>>>0;x=x-(x>>>1&0x55555555);x=(x&0x33333333)+(x>>>2&0x33333333);return ((x+(x>>>4)&0xf0f0f0f)*0x1010101)>>>24};
 let hist={},max=0,good=0,first=null;
 for(let live=0;live<N;live++){if(pop(live)!==k)continue;let fixed=N-1^live,subs=[];for(let s=live;;s=(s-1)&live){subs.push(s);if(!s)break}
 for(let b=fixed;;b=(b-1)&fixed){let lo=0,hi=0;for(let s of subs){let id=ids[b|s];if(id<32)lo|=1<<id;else hi|=1<<(id-32)}let cnt=pop(lo)+pop(hi);hist[cnt]=(hist[cnt]??0)+1;max=Math.max(max,cnt);if(cnt===classes){good++;if(!first)first=[live,b]}if(!b)break}}
 return {classes,max,good,first,hist}
}
console.log(census(5,4),census(6,6),census(6,7))
```
Returned histograms: n5 {"2":20,"4":680,"5":240,"6":2240,"7":2580,"8":2760,"9":3480,"10":1320,"12":120}; n6 k6 {"4":500,"8":840,"9":840,"10":5400,"11":8040,"12":28260,"13":1560,"14":5280,"15":2700,"16":7020,"17":9720,"18":13680,"19":15120,"20":29280,"21":35400,"22":52080,"23":68040,"24":73440,"25":99720,"26":97920,"27":121680,"28":175320,"29":158400,"30":205200,"31":187920,"32":204480,"33":203760,"34":161280,"35":159120,"36":129600,"37":100800,"38":61920,"39":54720,"40":25920,"41":28080,"42":15840,"43":7200,"44":2160,"45":2880,"47":1440}; n6 k7 {"4":30,"8":30,"11":720,"12":10920,"14":90,"16":570,"17":180,"19":240,"20":1320,"21":2220,"22":1800,"23":5220,"24":5220,"25":7560,"26":2160,"27":9000,"28":12480,"29":8400,"30":25920,"31":25920,"32":33960,"33":35760,"34":56160,"35":59760,"36":63720,"37":93600,"38":94680,"39":127440,"40":120240,"41":122400,"42":75240,"43":95760,"44":81360,"45":82800,"46":81360,"47":63360,"48":74160,"49":72000,"50":46800,"51":23760,"52":13680,"53":7200,"54":1440,"56":720}. The code classifies all 1024 or32768 labeled boards independently, then every fixed/free term. It does not reduce the arbitrary code problem to subcubes: an adaptive/nonlinear class encoder can still use ceil(log2 A000568), but literal fixed chord banks have stronger constraints.

Cross-lenses [metagraph presentation counts](https://github.com/eliottcassidy2000/math/commit/5ce22d4ecb752c1a38df8bc739aa7751932755fd), [forbidden-H certificates](https://github.com/eliottcassidy2000/math/commit/1a800b82136e429c116fd05d96347c1eddf92c5e), [concrete p0 finite witness](https://github.com/eliottcassidy2000/math/commit/50d684474cadf6c2bb3110694d993e9419044ff1). Peer Littlewood's sealed chart is an actual orbit quotient; here fixed scaffold is a single full permutation orbit, rather than a scalar entropy count. No general Chan–Pak proof.

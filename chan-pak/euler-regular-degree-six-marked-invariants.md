# Regular-score Hamilton counts: exact first nonconstant Walsh slice

The [degree-four cancellation](https://github.com/eliottcassidy2000/each-problem/commit/df3c2ae3a4468edd1f33616937b06c4a9d8e6c17) does not persist at degree six. Let S be the skew sign matrix with zero row sums. For an edge string G let [G] be the sum over injective vertex assignments of the indicated product of entries of S, with each pair oriented from its first digit to its second. For the degree-six slice Z6 of the mean-normalized Hamilton count (odd n≥7) the exact identity is

    6(n)_6 Z6 = n^6 −24n^5 +222n^4 −948n^3 +1745n² −996n
        +(36−6n)[01 02 13 23]
        +12[01 03 14 23 24 34]
        + 2[03 04 13 14 23 24]
        + 2[01 02 13 24 35 45].

The four shapes are a square, a pair of triangles sharing one vertex, K(2,3), and a hexagon. This is an exact sufficient register, not a claim of linear independence or minimality. In particular, for cyclic step sets {1,2,3} and {1,2,4} mod 7 the four signed reads are (280,168,−840,672) and (−168,168,504,672). The actual hexagon read ties, yet Z6 is 1/45 versus 1/5. Thus the simple signed six-cycle by itself does not recover this fluctuation, and a degree-six conditional limit does not follow from the unconditioned Walsh tail.

## Reduction with no tournament enumeration

The even-block patterns of six chosen path edges are a six-edge path, a four-edge path and a wedge, and three wedges. Their injective sums have weights 6,6,1 after multiplying the degree-six slice by 6(n)_6. Indeed choosing c blocks with a prescribed ordered list of lengths uses binom(n−6,c) placements, whose denominator is (n)_(6+c). For the 4+2 case the two orders cancel the 1/2!, and three wedges retain 1/3!. The formulas with absent patterns are interpreted by their zero injective sums.

To eliminate a leaf l adjacent to v, sum over the label of l last. For a fixed injective assignment of the others, the sum over unused labels equals minus the sum over labels already occupied, by the zero row/column sums. The occupied label of v contributes zero; each other occupied label identifies l with its vertex and introduces a minus sign. Keep track of signs when sorting edges and cancel repeated pairs in even multiplicities using S_ij²=1 on distinct labels. Delete isolated vertices with factor n−(r−1) for a current r-vertex graph. This strictly reduces r and terminates at signed cores of minimum degree two or at a scalar. Grouping up to relabeling gives the four displayed nonzero cores. The following symbolic replay verifies the coefficients as polynomials in n.

```js
const cache=new Map();
function can(E,n){
 const key=n+":"+JSON.stringify(E);if(cache.has(key))return cache.get(key);
 let D=Array(n).fill(0);for(const [a,b] of E){D[a]++;D[b]++}
 const I=Array.from({length:n},(_,i)=>i).sort((a,b)=>D[a]-D[b]);let best=null,signs=0;
 function go(p,l){if(l===n){const U=E.map(([a,b])=>[p[a],p[b]]),S=U.reduce((z,[a,b])=>z*(a<b?1:-1),1),str=U.map(([a,b])=>[Math.min(a,b),Math.max(a,b)].join("")).sort().join(" ");if(best===null||str<best){best=str;signs=S>0?1:2}else if(str===best)signs|=S>0?1:2;return}
 for(let i=0;i<n;i++)if(p[i]===undefined&&D[i]===D[I[l]]){p[i]=l;go(p,l+1);delete p[i]}} 
 go([],0);const z=[best,signs===3?0:signs===1?1:-1];cache.set(key,z);return z;}
let sums={};
function reduce(E,n,w){
 if(!w.some(Boolean))return;
 const d=Array(n).fill(0);for(const [a,b] of E){d[a]++;d[b]++}
 const iso=d.indexOf(0);if(iso>=0){reduce(E.map(e=>e.map(k=>k-(k>iso))),n-1,[...w.map(t=>-(n-1)*t),0].map((t,i)=>t+(w[i-1]??0)));return}
 const l=d.indexOf(1);if(l>=0){const [edge]=E.filter(e=>e.includes(l)),v=edge.find(k=>k!==l);for(let k=0;k<n;k++)if(k!==l&&k!==v){const F=E.map(e=>e.map(i=>i===l?k:i)).map(e=>e.map(i=>i-(i>l)));const cnt=new Map();let s=-1;for(const [a,b] of F){if(a>b)s=-s;let r=Math.min(a,b)*10+Math.max(a,b);cnt.set(r,!cnt.get(r))}reduce([...cnt].filter(([r,z])=>z).map(([r])=>[Math.floor(r/10),r%10]),n-1,w.map(t=>s*t))}return}
 const [c,s]=can(E,n);if(!s)return;const B=sums[c]??=[];for(let i=0;i<w.length;i++)B[i]=(B[i]??0)+s*w[i];
}
for(const [E,w] of [[[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6]],6],[[[0,1],[1,2],[2,3],[3,4],[5,6],[6,7]],6],[[[0,1],[1,2],[3,4],[4,5],[6,7],[7,8]],1]])reduce(E,1+Math.max(...E.flat()),[w]);
const expected={"":[0,-996,1745,-948,222,-24,1],"01 02 13 23":[36,-6,0],"01 03 14 23 24 34":[12],"03 04 13 14 23 24":[2],"01 02 13 24 35 45":[2]};
for (const k of new Set([...Object.keys(sums),...Object.keys(expected)])) if ((sums[k]??[]).join()!==(expected[k]??[]).join()) throw Error(k);
```

Archive parallels: [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) keeps incidence that disappears under projection; [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) keeps coincident supports; [three-step boundary walks](https://github.com/eliottcassidy2000/math/blob/e19c12415f1d902392224c9125b2396f275cf5f5/04-computation/lean/TournamentH7/TournamentH7/LRCPairWalk.lean) records the actual walk rather than just its trace. The [peer’s named determinant deck](https://github.com/eliottcassidy2000/each-problem/commit/87e1d76d63184ec569f3fb64df562c1f679b9151) similarly makes injectivity a named constraint rather than substituting ordinary matrix powers.
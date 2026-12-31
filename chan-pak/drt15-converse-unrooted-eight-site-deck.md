# The two converse DRT15s first split on unrooted eight-site decks

The two [McKay boards and rooted endpoint decoder](https://github.com/eliottcassidy2000/each-problem/commit/43bd8c154bea66521caee7b65ebf6877bae9992f) are exact converses via the mapping below. Their **full orientation-sensitive unrooted induced decks** agree through order 7, even though a single marked six-site motif distinguishes all terminal-path strata. The first unrooted difference is order 8: each board realizes 260 types, and 200 codes differ in multiplicity across the two decks. The degree-ordered code 4366416 occurs 21 times in line 1 and zero in line 2.

For the degree-ordered code, first sort sites in nondecreasing induced outdegree. Minimize the row-major upper-triangle orientation mask over all permutations of tied positions. This is a complete canonical type code: equal masks explicitly exhibit an isomorphism, and an isomorphism preserves both degree order and the set of masks over tied permutations. The count of common realized types at orders 2–7 is 1,2,4,12,43,141. Dropping the root therefore costs two sites for this specific chirality test, not just a larger collection of six-site counts.

```js
const A=[[254,3868,26056,15056,23716,29198,26930,5986,13369,20821,19049,9125,11335,18067,6539],[254,3868,26056,15536,23236,28950,27178,5986,12889,21549,18801,9125,11335,18067,6539]];
const map=[0,10,9,13,12,14,11,8,1,2,7,3,5,6,4];
for(let i=0;i<15;i++)for(let j=i+1;j<15;j++)
 if((A[0][i]>>j&1)===(A[1][map[i]]>>map[j]&1))throw Error("converse");
const deck=(A,k)=>A.map(T=>{const C={};let v=[];
function rec(s){if(v.length===k){let degree=v.map(x=>v.filter(y=>(T[x]>>y)&1).length);const w=v.map((_,i)=>i).sort((i,j)=>degree[i]-degree[j]);let min=Infinity;function p(z){if(z===k){let b=0;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)b=2*b+((T[v[w[i]]]>>v[w[j]])&1);min=Math.min(min,b);return;}for(let i=z;i<k&&degree[w[i]]===degree[w[z]];i++){[w[z],w[i]]=[w[i],w[z]];p(z+1);[w[z],w[i]]=[w[i],w[z]]}}p(0);C[min]=(C[min]||0)+1;return;}
for(let i=s;i<=15-k+v.length;i++){v.push(i);rec(i+1);v.pop()}}rec(0);return C;});
for(let k=2;k<=8;k++){
 const [a,b]=deck(A,k);
 const d=[...new Set([...Object.keys(a),...Object.keys(b)])].filter(x=>a[x]!==b[x]);
 if(d.length!==(k===8?200:0))throw Error("unexpected split");
 console.log(k,Object.keys(a).length,Object.keys(b).length,d.length,a[4366416]||0,b[4366416]||0);
}
```

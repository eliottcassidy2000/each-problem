# A single six-site rooted motif decodes the two DRT15 endpoint decks

Use the two 15-vertex masks from [the terminal-path split](https://github.com/eliottcassidy2000/proven-conjectures/commit/5b4287a10f82aeed0d1d5957103c89762f972dd8), originally [McKay's two DRTs](https://users.cecs.anu.edu.au/~bdm/data/drtourn15.txt). For a rooted induced tournament, put its root first, encode its upper-triangle orientations in row order (first bit most significant), and minimize the code over permutations of the remaining sites.

Count the induced six-site rooted type of code 1179 at each vertex. Its six counts determine the terminal Hamilton-path count on these two boards:

| Line | Multiplicity | Motif count | Hamilton paths ending at root |
|---|---:|---:|---:|
| 1 | 7 | 15 | 13220778 |
| 1 | 1 | 21 | 13221138 |
| 1 | 7 | 3 | 13224063 |
| 2 | 7 | 12 | 13221621 |
| 2 | 7 | 9 | 13222125 |
| 2 | 1 | 0 | 13228803 |

This is a genuine sharp order threshold for the **unlabeled multiset of single-root induced profile vectors** on these two boards. Orders 2,3,4 have only one profile each, identical on both boards. Order 5 has three distinct vectors of multiplicities 7,7,1 but their full multiset agrees between the two boards. All orders through 5 together also agree, because the lower profiles are constant. The order-6 motif separates all six endpoint-count strata. This does not rule out other observers, e.g. a correlated two-root read, or give any universal DRT formula.

## Exact replay

```js
const A=[[254,3868,26056,15056,23716,29198,26930,5986,13369,20821,19049,9125,11335,18067,6539],[254,3868,26056,15536,23236,28950,27178,5986,12889,21549,18801,9125,11335,18067,6539]];
const profile=(A,k)=>{const pc=(l)=>l.length?l.flatMap((x,i)=>pc(l.filter((_,j)=>j!==i)).map(t=>[x,...t])):[[]], P=pc([...Array(k-1).keys()]);
return A.map(T=>T.map((_,r)=>{let c={}; const run=(s,v)=>{if(v.length===k-1){let q=Infinity;for(const p of P){const w=[r,...p.map(j=>v[j])]; let b=0;for(let i=0;i<k;i++)for(let j=i+1;j<k;j++)b=2*b+((T[w[i]]>>w[j])&1);q=Math.min(q,b)}c[q]=(c[q]||0)+1;return}
for(let i=s;i<15;i++)if(i!==r)run(i+1,[...v,i])};run(0,[]);return c}))};
function endpoint(T){
 const all=(1<<15)-1, m=new Int32Array((all+1)*15);
 for(let i=0;i<15;i++)m[(1<<i)*15+i]=1;
 for(let s=1;s<=all;s++)for(let b=s;b;b&=b-1){
  const v=31-Math.clz32(b&-b), z=m[15*s+v];
  if(z)for(let c=T[v]&~s;c;c&=c-1){
   const w=31-Math.clz32(c&-c), index=15*(s|(1<<w))+w;
   if(m[index]+z>=2**31)throw Error("positive overflow");
   m[index]+=z;
  }
 }
 return T.map((_,j)=>m[all*15+j]);
}
const sig=r=>JSON.stringify(Object.entries(r).sort((a,b)=>+a[0]-+b[0]));
for(let k=2;k<=6;k++){
 const p=profile(A,k).map(row=>row.map(sig).sort());
 if((p[0].join()===p[1].join())!==(k<6))throw Error("profile threshold");
}
const p=profile(A,6);
for(let i=0;i<2;i++){
 const h=endpoint(A[i]); console.log(h.map((x,j)=>[p[i][j][1179]||0,x]));
}
```

# Degree-pair observer: no cyclic cubic split through order 29

Group cyclic tournaments by the triangle-pair intersection bins, the sorted reflexive overlap degrees, and the counts of intersecting distinct pairs by the unordered pair of reflexive degrees (not labeled pairs). There is no split in the three-triangle correction in the complete census through cyclic order 29. Through 13 already the degree multiset suffices, by the earlier census. For n=15,17,19,21,23,25,27,29 the number of combined profiles is 16,16,30,80,94,204,449,586. These are profiles, not isomorphism classes. Unit multiplication on Z/n gives isomorphic boards; pruning only by that symmetry is valid and does not require a general circulant isomorphism theorem.

The structural gap remains: the degree-pair table fixes every bilinear edge sum f(d_i)g(d_j) after symmetrizing f,g, and fixes the wedge count W. The remaining correction is minus nine times the number of triangles of the simple overlap graph. Neither the census nor these identities show that the table determines this count at all orders.

```js
function scan(n,check){
const h=(n-1)/2,gcd=(a,b)=>b?gcd(b,a%b):a, U=Array.from({length:n-1},(_,i)=>i+1).filter(i=>gcd(i,n)===1),seen=new Set(),R=new Map();
for(let m=0;m<1<<h;m++){if(seen.has(m))continue;
const S=Array.from({length:h},(_,i)=>m>>i&1?i+1:n-i-1),f=Array(n).fill(false);S.forEach(i=>f[i]=true);
for(let u of U){let b=0;for(let s of S){let i=u*s%n;if(i<=h)b|=1<<(i-1);}seen.add(b);}
const T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)if(f[j-i]===f[k-j]&&f[k-i]!==f[j-i])T.push((1<<i)|(1<<j)|(1<<k));
const p=[0,0,0],d=Array(T.length).fill(1),L=T.map(()=>[]);for(let i=0;i<T.length;i++)for(let j=0;j<i;j++){let x=T[i]&T[j];if(x){let r=x&(x-1)?2:1;p[r]++;d[i]++;d[j]++;L[i].push([j,r]);}else p[0]++;}
const E={};for(let i=0;i<T.length;i++)for(let [j,r] of L[i]){let k=[Math.min(d[i],d[j]),Math.max(d[i],d[j]),check?r:0].join();E[k]=(E[k]??0)+1;}
const rows=d.toSorted((a,b)=>a-b), key=JSON.stringify([p,rows,Object.entries(E).sort()]);
const calc=(X)=>{let b=0;for(let i=0;i<X.length;i++){let l=[];for(let j=0;j<i;j++)if(X[i]&X[j])l.push(j);for(let x=0;x<l.length;x++)for(let y=0;y<x;y++)if(X[l[x]]&X[l[y]])b++;}return b;};
let z=R.get(key);if(z){const a=calc(T);z.b??=calc(z.T);if(a!==z.b)return {n,S,other:z.S,p,rows,E,b:a,b0:z.b};}
else R.set(key,{S,T});
}return {n,profiles:R.size};}
for(let n=15;n<=29;n+=2) console.log(scan(n,false));
```

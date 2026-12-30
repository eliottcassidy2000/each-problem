# S86: the full spectral separator first fails at order nine

Source [mac-mini July 1 S86](https://github.com/eliottcassidy2000/math/blob/87323cdf574e2942f15f37144dbc93ad55f90976/00-navigation/SESSION-LOG.md). The old order-six twins shared grid-symmetric tiling count, Hamilton count, automorphism order, score sequence and triangle count, yet were distinguished by adjacency spectrum. We extend the same test through nine, and show that the spectral separator itself fails at nine.

## Exact statement

Among self-converse tournaments at orders five through eight, (g,H,sorted scores,adjacency characteristic polynomial) is injective on isomorphism classes. At nine there is exactly one collision bucket, consisting of two distinct asymmetric tournaments. Write backward-arc masks in lexicographic order on pairs (i,j), i<j, i,j in 0,...,8, with all other edges forward:

    A = 185690224
    B = 282223840.

Both have g=35 reflection-fixed Hamilton charts, H=2805 directed Hamilton paths, trivial automorphism group (so ordinary tiling count also 2805), scores (3,3,4,4,4,4,4,5,5), 28 directed triangles, and common characteristic polynomial

    t^9 − 28 t^6 − 70 t^5 − 150 t^4 − 181 t^3 − 148 t² − 68 t −12.

The marked deletion Hamilton-count decks separate them, even without the vertex labels:

    A: 505,505,505,505,557,581,581,657,657
    B: 501,511,511,525,525,593,593,651,651.

Their fixed-converse antipodal toggles are not one another (canonical keys 190138608 and 278283360 respectively), so the spectral collision is not simply the [odd-order twin involution](https://github.com/eliottcassidy2000/each-problem/commit/b01719966f5399e9afcf2d7ff4d0834e998bda88).

## Complete finite enumeration

For an n-site self-converse tournament, Rédei's odd Hamilton-path theorem gives a fixed Hamilton path under reverse-plus-converse involution. Converse involutions are conjugate by the odd-order automorphism group; so the centralizer of the label reversal is enough for canonicalization of reflection-fixed charts. This enumerates all classes exactly, and the number of reflection-fixed charts with each key is g. No floating eigenvalue calculations: trace(A^j) for j<=n determines the characteristic polynomial by Newton identities, and all entries stay within exact integer range for n<=9.

[
  {
    "n": 5,
    "classes": 8,
    "scalarBuckets": 0,
    "scalarSizes": {},
    "fullCollisionSizes": []
  },
  {
    "n": 6,
    "classes": 12,
    "scalarBuckets": 2,
    "scalarSizes": {
      "2": 2
    },
    "fullCollisionSizes": []
  },
  {
    "n": 7,
    "classes": 88,
    "scalarBuckets": 7,
    "scalarSizes": {
      "2": 5,
      "3": 2
    },
    "fullCollisionSizes": []
  },
  {
    "n": 8,
    "classes": 176,
    "scalarBuckets": 26,
    "scalarSizes": {
      "2": 20,
      "3": 5,
      "4": 1
    },
    "fullCollisionSizes": []
  },
  {
    "n": 9,
    "classes": 2752,
    "scalarBuckets": 179,
    "scalarSizes": {
      "2": 157,
      "3": 21,
      "4": 1
    },
    "fullCollisionSizes": [
      2
    ]
  }
]

The scalar bank is (g,H,sorted scores,triangle count), even before checking automorphism order; adding the full trace vector gives exactly one collision, and separately checking Aut leaves it intact. Both pair members are asymmetric, and the named score-pruned isomorphism search finds zero isomorphisms. The archive's phrase "invariant-cospectral" at six meant scalar twins, not equal characteristic polynomials. At nine the collision is literally cospectral.

## Exact replay (Node.js; n<=9)

```js
function census(n){
 const e=[],ix=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=e.length;e.push([i,j]);}
 const seen=new Set(),orbits=[];for(let k=0;k<e.length;k++){if(seen.has(k))continue;let [i,j]=e[k],l=ix[n-1-j][n-1-i];seen.add(k);seen.add(l);if(j>i+1)orbits.push([...new Set([k,l])]);}
 const m=n>>1,perm=[];function pgen(a,left){if(!left.length){for(let mask=0;mask<(1<<m);mask++){let p=Array(n);for(let i=0;i<m;i++){p[i]=mask>>i&1?n-1-a[i]:a[i];p[n-1-i]=n-1-p[i];}if(n%2)p[m]=m;perm.push(p)}return}for(let x of left)pgen([...a,x],left.filter(y=>x!==y))}pgen([],Array.from({length:m},(_,i)=>i));
 // For each relabeling and each chunk of 8 free mirror bits, precompute its disjoint output contribution. 
 const k=orbits.length,blocks=Math.ceil(k/8),pow=e.map((_,i)=>2**i);
 const tables=perm.map(p=>{let base=0,w=Array(k).fill(0),owner=new Map();for(let i=0;i<k;i++)for(let j of orbits[i])owner.set(j,i);for(let j=0;j<e.length;j++){let [u,v]=e[j].map(i=>p[i]),id=ix[Math.min(u,v)][Math.max(u,v)],sgn=u>v?-1:1;if(sgn<0)base+=pow[j];if(owner.has(id))w[owner.get(id)]+=sgn*pow[j]}let t=[];for(let b=0;b<blocks;b++){let a=new Float64Array(256);for(let v=1;v<256;v++){let bit=v&-v;a[v]=a[v-bit]+(w[8*b+Math.log2(bit)]||0);}t.push(a);}return{base,t}});
 const counts=new Map;for(let a=0;a<2**k;a++){let key=Infinity;let b0=a&255,b1=(a>>8)&255,b2=(a>>16)&255;for(let {base,t} of tables){let c=base+t[0][b0]+(blocks>1?t[1][b1]:0)+(blocks>2?t[2][b2]:0);if(c<key)key=c;}counts.set(key,(counts.get(key)||0)+1);}
 const hist={};for(let v of counts.values())hist[v]=(hist[v]||0)+1;return [...counts.entries()];
}

function matrix(n,mask){
 let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let b=Math.floor(mask/2**k++)%2;A[b?j:i][b?i:j]=1}
 return A;
}
function ham(A,S=Array.from({length:A.length},(_,i)=>i)){
 let n=S.length,dp=Array.from({length:1<<n},()=>new Int32Array(n));
 for(let i=0;i<n;i++)dp[1<<i][i]=1;
 for(let M=1;M<1<<n;M++)for(let j=0;j<n;j++)if(dp[M][j])for(let k=0;k<n;k++)if(!(M>>k&1)&&A[S[j]][S[k]])dp[M|1<<k][k]+=dp[M][j];
 return dp[(1<<n)-1].reduce((s,x)=>s+x,0)
}
function scores(A){return A.map(row=>row.reduce((s,x)=>s+x,0))}
function aut(A,B=A){let n=A.length,da=scores(A),db=scores(B),count=0;function rec(p,U){let i=p.length;if(i===n){count++;return}for(let j=0;j<n;j++)if(!(U>>j&1)&&da[i]===db[j]&&p.every((v,k)=>A[k][i]===B[v][j]))rec([...p,j],U|1<<j)}rec([],0);return count}
function deck(A){let n=A.length;return Array.from({length:n},(_,i)=>ham(A,Array.from({length:n},(_,j)=>j).filter(j=>j!==i))).sort((a,b)=>a-b)}
function traceBank(A){let n=A.length,P=A.map(r=>r.slice()),tr=[];for(let k=1;k<=n;k++){tr.push(P.reduce((s,r,i)=>s+r[i],0));P=P.map(r=>A[0].map((_,j)=>r.reduce((s,x,i)=>s+x*A[i][j],0)))}return tr}
for(let n=5;n<=9;n++){
 const entries=census(n),basic=new Map(),full=new Map();
 for(let [mask,g] of entries){let A=matrix(n,mask),sc=scores(A).sort((a,b)=>a-b),H=ham(A),tr=traceBank(A);let key=[g,H,sc.join(","),tr[2]].join("/");let key2=key+"/"+tr.join(",");if(!basic.has(key))basic.set(key,[]);basic.get(key).push(mask);if(!full.has(key2))full.set(key2,[]);full.get(key2).push(mask)}
 const b=[...basic.values()].filter(a=>a.length>1),f=[...full.values()].filter(a=>a.length>1);console.log({n,classes:entries.length,basic:b.length,full:f});
 if(n<9&&f.length)throw Error("premature collision");
 if(n===9&&(f.length!==1||f[0].sort((a,b)=>a-b).join(",")!=="185690224,282223840"))throw Error("collision");
}
const A=matrix(9,185690224),B=matrix(9,282223840);
if(aut(A)!==1||aut(B)!==1||aut(A,B)!==0)throw Error("isomorphism");
console.log({g:35,H:[ham(A),ham(B)],tr:traceBank(A),decks:[deck(A),deck(B)]});
```

## Scope

The marked deletion deck now supplies a third separator rung. This does not prove it separates every larger SC tournament. Compare the earlier [named theta correction on regular cospectral tournaments](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613): at nine the full spectrum need not fix H in general, whereas this new SC pair even matches H. The archive's visual analogy with the two Platonic dual pairs is not a reason to expect a universal number of twin buckets.

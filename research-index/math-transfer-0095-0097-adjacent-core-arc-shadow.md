# Transfer 95–97: adjacent strong cores without named arc reads

- [95, kind-pasteur S34](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-078-from-kind-pasteur-2026-03-07-kind-pasteur-s34-continued.md): deletion-contraction empirically needs incoming arcs at the tail and outgoing arcs at the head, not the reverse.
- [96, kind-pasteur S35](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-081-from-kind-pasteur-2026-03-07-kind-pasteur-s35-deletion-con.md): contracting paths that use a named arc gives the bijective proof. A contraction need not stay a tournament; single arc flips need not preserve H.
- [97, kind-pasteur S36](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-082-from-kind-pasteur-2026-03-07-kind-pasteur-s36-thm-085-prov.md): the primitive cube-root evaluation is universally divisible by 9 for n≥6. This is controlled by the first Taylor coordinates, and does not imply mod-27 universality at orders six or seven.

## Remove every row where a neighboring core can write

Extend [Littlewood's separated-core inverse](https://github.com/eliottcassidy2000/each-problem/commit/821afe2a4162c3f7c123fbb489f7cbf9e257f730). Now **no singleton separators are required, even at the two ends**, provided all SCCs have size at most six. At size seven, the particular observer below recovers the core inventory modulo exactly two rational directions. This is not a failure proof for the full arc-shadow observer at seven.

Use formal integer histograms on positive rational numbers with coordinate [a] and multiplicative convolution [a]*[b]=[ab]. Write δ=[1]. For SCC A, let P_A,Q_A be the histograms of positive starting and ending path counts normalized by H(A), and I_A its internal normalized positive arc-usage histogram. Let D_A=I_A+P_A+Q_A−(|A|+1)δ; the singleton has D=0. In the whole ordinal chain A₁,…,A_k with n vertices, write M for the normalized positive arc histogram. Exactly

    M−(n−1)δ = Σ D_A + Σ_{i<k}(Q_Ai−δ)*(P_A(i+1)−δ) + (δ−P_A1)+(δ−Q_Ak).

A path traverses each SCC consecutively and only uses consecutive components across a seam. Each seam weight is a product of the normalized ending and starting path counts. Expanding the right side leaves precisely those products and the internal histograms. These are the actual arc weights, not an independent histogram model. Absolute H still comes from the sum of all raw arc-use counts divided by n−1, for n≥2; n=1 is trivial. If desired the prime valuations of H are additional additive core coordinates.

For a fixed finite pool, delete every positive-rational coordinate that occurs with nonzero coefficient in **any** ordered adjacent-core correction or end correction. Keep the independent prime rows. The remaining projected histogram is an exact sum over just the merged core columns, regardless of ordering, adjacency, or missing separators.

- Through order six, the clean projection has rank 30 on the 30 merged strong types modulo 1000003. Thus it recovers every type's multiplicity over the rationals, at unlimited total order. The singleton number then follows from the total size. The slot polynomial Q follows by the ordinal product law.
- Through seven there are 396 ordinary classes, 246 merged. Exactly 168897 rational coordinate names are potentially dirty, and 1020 retained coordinate names are actually used. Clean rank is 244 modulo 1000003. The following two independent relations were checked over the integers, so 244 is also the exact rational rank. With (size, upper-triangle mask) in lexicographic pair order, they are:

      (7,171)+(3,2)−2(5,10);
      (7,352)−(7,160).

  They span the information loss of *this projection*. The discarded rows of the original arc multiset could still break them. This is the next named test, not an unrestricted collision.

The atlas's [across-fold seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md) suggests isolating the single mixed product; the [change-of-size card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md) cautions that singleton padding and the true endpoint are different marks. Retaining both endpoint corrections is what lets the inverse apply to unpadded input. This extends the peer rank result but uses a different, deliberately clean set of rows.

## Exact replay (Node.js, no dependencies)

The finite replay enumerates literal Hamilton paths, not the prior subset-DP implementation. Its only modular arithmetic is elimination over a fixed small field; the two kernel witnesses are checked as integer histogram identities. Set the last order in the R construction to 6 to replay the full six-bank rank.

```js

const key=(a,b)=>{const gcd=(a,b)=>b?gcd(b,a%b):a;const g=gcd(a,b);return a/g+"/"+b/g};const mod=1000003;function add(M,k,x){M.set(k,(M.get(k)||0)+x)}
function perms(a){return a.length?a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p])):[[]]}
function rows(n){const V=Array.from({length:n},(_,i)=>i),P=perms(V),E=V.flatMap(i=>V.filter(j=>j>i).map(j=>[i,j]));const seen=new Uint8Array(2**E.length), out=[];for(let b=0;b<2**E.length;b++){if(seen[b])continue;const A=V.map(()=>Array(n).fill(0));E.forEach(([i,j],l)=>A[j][i]=1-(A[i][j]=b>>l&1));let con=1e10;for(const p of P){const y=E.reduce((u,[i,j],l)=>u+(A[p[i]][p[j]]<<l),0);seen[y]=1;con=Math.min(con,2**E.length-1-y);}if(V.some(i=>{const r=new Set([i]);for(const j of r)for(const k of V)if(A[j][k])r.add(k);return r.size<n;}))continue;const p=V.map(()=>0),q=V.map(()=>0),a=V.map(()=>V.map(()=>0));let h=0;for(const s of P)if(s.slice(1).every((j,l)=>A[s[l]][j])){h++;p[s[0]]++;q[s[n-1]]++;s.slice(1).forEach((j,l)=>a[s[l]][j]++);}const d=new Map();for(const v of [...p,...q,...a.flat()])if(v)add(d,key(v,h),1);add(d,"1/1",-n-1);let t=h;for(let l=2;l<=t;l++)while(t%l===0){add(d,"p"+l,1);t/=l}out.push({n,h,p,q,d,b,con});}return out}
function corr(A,B){const d=new Map([["1/1",1]]);for(const v of A.q)if(v)add(d,key(v,A.h),-1);for(const w of B.p)if(w)add(d,key(w,B.h),-1);for(const v of A.q)for(const w of B.p)if(v&&w)add(d,key(v*w,A.h*B.h),1);return d}
function rank(cols){const r=new Map();const norm=x=>((x%mod)+mod)%mod;function inv(x){let a=1;for(let b=mod-2;b;b>>=1,x=x*x%mod)if(b&1)a=a*x%mod;return a}for(const d of cols){const v=new Map([...d].filter(([k,x])=>x).map(([k,x])=>[k,norm(x)]));while(v.size){const k=[...v.keys()].sort()[0], x=v.get(k);if(!r.has(k)){const a=inv(x);for(const [j,y] of v)v.set(j,y*a%mod);r.set(k,v);break;}for(const [j,y] of r.get(k)){const z=norm((v.get(j)||0)-x*y);if(z)v.set(j,z);else v.delete(j);}}}return r.size}

const R=[3,4,5,6,7].flatMap(rows),C=R.filter(x=>x.b<=x.con),bad=new Set();function erase(d){for(const [k,v] of d)if(v)bad.add(k)}
for(const a of R){for(const b of R)erase(corr(a,b));for(const side of [a.p,a.q]){const d=new Map([["1/1",1]]);for(const v of side)if(v)add(d,key(v,a.h),-1);erase(d);}}
const D=C.map(d=>new Map([...d.d].filter(([k,x])=>x&&!bad.has(k))));
function deps(cols){const r=new Map(),rels=[];const norm=x=>((x%mod)+mod)%mod;
function inv(x){let a=1;for(let b=mod-2;b;b>>=1,x=x*x%mod)if(b&1)a=a*x%mod;return a}
function sub(v,u,x){for(const [j,y] of u){const z=norm((v.get(j)||0)-x*y);if(z)v.set(j,z);else v.delete(j);}}
function scale(v,x){for(const [j,y] of v)v.set(j,y*x%mod);}
for(const [i,d] of cols.entries()){const v=new Map([...d].filter(([k,x])=>x).map(([k,x])=>[k,norm(x)])),f=new Map([[i,1]]);while(v.size){const k=[...v.keys()].sort()[0],x=v.get(k);if(!r.has(k)){const a=inv(x);scale(v,a);scale(f,a);r.set(k,[v,f]);break;}const [u,g]=r.get(k);sub(v,u,x);sub(f,g,x);}if(!v.size)rels.push([...f]);}return rels;}
const rels=deps(D).map(f=>f.map(([i,x])=>{const {n,b,h}=C[i];return [n,b,h,x>mod/2?x-mod:x]}));
const rawRankCheck=rank(D);const exact=rels.map(f=>{const v=new Map;for(const [n,b,h,z] of f)for(const [k,x] of D[C.findIndex(u=>u.n===n&&u.b===b)])add(v,k,z*x);return [...v.values()].every(x=>!x)});
const out={literal:R.length,merged:C.length,bad:bad.size,nrows:new Set(D.flatMap(d=>[...d.keys()])).size,rank:rawRankCheck,rels,exact};

console.log(JSON.stringify(out));
```

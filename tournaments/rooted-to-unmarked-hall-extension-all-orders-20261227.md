# Hall matching from vertex-rooted tournaments to one-vertex extensions
2026-12-27. The extension relation here forgets the old root, and asks only that the unmarked target contain the unmarked source as an induced vertex deletion.

**Theorem.** For every n>=1, there exists an injection from labeled-isomorphism classes of vertex-rooted n-tournaments to unrooted (n+1)-tournament classes, choosing each target from its actual one-vertex extensions.

Proof for n>=6. Let Q be an unrooted n-tournament and r(Q) the number of vertex orbits under Aut(Q), i.e. its number of distinct rooted classes. Let E(Q) be the number of binary subset orbits under Aut(Q). Such a subset records all arcs of an added vertex, so E(Q) is exactly the number of isomorphism classes (U,v) with U-v isomorphic to Q. For each U there are at most n+1 rooted classes (U,v) in total.

We claim E(Q)>=(n+1)r(Q). Write orbit sizes s_1,...,s_r; each is odd because every tournament automorphism group is odd order (a nontrivial involution would swap endpoints of an arc). The size of a subset in each orbit is invariant, so E(Q)>=product(s_i+1). If r=1 this gives n+1. If r=2 and both sizes>=3, product >=4(n-2)>=2(n+1). If one orbit is a singleton and the other has s=n-1>=5, the latter induced tournament is vertex-transitive, hence regular and not transitive. It has both a directed triangle and a transitive triple (some vertex has two outneighbors). Its subset orbits include all cardinalities and at least two for size three, giving E(Q)>=2(s+2)=2(n+1).

For r>=3, product(s_i+1)>=2^(r-1)(n-r+2), by repeatedly transferring mass toward the larger size: (a+1)(b+1)>=2(a+b) for a,b>=1. For r=3, n is odd and n>=7, so 4(n-1)>=3(n+1). For r=4, 8(n-2)>=4(n+1) for n>=6. For r>=5, the ratio (n-r+2)/(n+1) increases with n>=r; the claim reduces at n=r to 2^r>=r(r+1), true for r>=5 by induction.

Now take any set X of vertex-rooted source classes, with underlying unmarked types S. Every member of S has the same unmarked neighbors regardless of which root is chosen. Thus |X|<=sum_{Q in S}r(Q). Every (U,v) counted in the sum of E(Q) for Q in S is distinct, and each unmarked U has at most n+1 such marked deletions. Hence |N(X)|>=sum E(Q)/(n+1)>=sum r(Q)>=|X|. Hall's theorem proves the injection. No group-order numerical estimate, asymptotic census, or independent root extension is needed.

For n=1 direct. For n=2..5 the exact finite matching replay below gives (n,unmarked sources,rooted sources,unmarked targets,matched):
2,1,2,2,2
3,2,4,4,4
4,4,12,12,12
5,12,48,56,48

Replay JavaScript (Node or any ES2022 runtime); orientation mask bit for i<j is i->j, swaps generate the full symmetric group. Orbit BFS is complete. The two-state rooted BFS carries the actual marked vertex, rather than multiplying the unrooted number by n.
```js
function bank(n){
 let N=1<<(n*(n-1)/2),idx=Array.from({length:n},()=>Array(n).fill(-1)),a=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)idx[i][j]=a++;
 let swap=Array.from({length:n-1},(_,p)=>{
  let dest=[],flip=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   let q=x=>x===p?p+1:x===p+1?p:x,u=q(i),v=q(j);
   dest.push(idx[Math.min(u,v)][Math.max(u,v)]);
   if(u>v)flip|=1<<dest.at(-1)
  }
  let table=new Int32Array(N);table[0]=flip;
  for(let m=1;m<N;m++){let bit=m&-m,b=31-Math.clz32(bit);table[m]=table[m-bit]^(1<<dest[b])}
  return table
 });
 let un=new Int32Array(N).fill(-1),reps=[],q=[];
 for(let m=0;m<N;m++)if(un[m]<0){
  let id=reps.length;reps.push(m);q=[m];un[m]=id;
  for(let k=0;k<q.length;k++)for(let p=0;p<n-1;p++){
   let y=swap[p][q[k]];if(un[y]<0){un[y]=id;q.push(y)}
  }
 }
 let marked=new Uint8Array(N*n),roots=Array(reps.length).fill(0);
 for(let m=0;m<N;m++)for(let v=0;v<n;v++){
  let z=m*n+v;if(marked[z])continue;roots[un[m]]++;q=[z];marked[z]=1;
  for(let k=0;k<q.length;k++){
   let x=q[k],y=x%n,b=(x-y)/n;
   for(let p=0;p<n-1;p++){let w=y===p?p+1:y===p+1?p:y,c=swap[p][b]*n+w;if(!marked[c]){marked[c]=1;q.push(c)}}
  }
 }
 return {un,reps,roots,idx}
}
for(let n=2;n<=5;n++){
 let a=bank(n),b=bank(n+1),neighbors=a.reps.map(m=>{
  let base=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(m>>a.idx[i][j]&1)base|=1<<b.idx[i][j];
  let s=new Set;
  for(let x=0;x<(1<<n);x++){let v=base;for(let i=0;i<n;i++)if(x>>i&1)v|=1<<b.idx[i][n];s.add(b.un[v]);}
  return [...s]
 });
 let left=a.roots.flatMap((r,i)=>Array(r).fill(i)),match=new Int32Array(b.reps.length).fill(-1);
 function aug(v,seen){for(let u of neighbors[left[v]])if(!seen[u]){seen[u]=1;if(match[u]<0||aug(match[u],seen)){match[u]=v;return true}}return false}
 let count=0;for(let i=0;i<left.length;i++)count+=aug(i,new Uint8Array(b.reps.length))?1:0;
 if(count!==left.length)throw Error('Hall failed');
 console.log(n,a.reps.length,left.length,b.reps.length,count)
}
```

This is a genuine Hall result, stronger than comparison of total masses. It does not preserve a root in the output, give a canonical local rule, or imply an injection for multiple ordered roots. Related archive lens: vertex-root orbit flow versus unmarked layer counts; the proof works because all subset-color orbit counts supply the marked deletion incidence with a uniform target capacity, rather than only a total Burnside comparison.
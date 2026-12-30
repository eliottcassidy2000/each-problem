# Extra-anchor Hamilton deck first collides at seven tournament vertices, even modulo converse

Follow-up to the [six order-five switching/reanchoring orbits](https://github.com/eliottcassidy2000/each-problem/commit/e327c05f095da423f77d8d1549525c635aeb0185). The exact same discrete source-anchor operation now gives complete censuses at n=6 and n=7.

Results:
- n=6: 12 S7 orbits on all 32768 masks, 12 distinct seven-anchor H multisets.
- n=7: 79 S8 orbits on all 2097152 masks, 68 distinct eight-anchor H multisets. Exactly 11 collisions of size two.
- Ten of the pairs are global converses. The remaining pair has lex masks 151 and 175, sizes 4480 and 2240 respectively. Each is self-converse, and both have eight-anchor signature [9,9,51,51,51,51,51,51]. Hence H deck does not identify the orbit even modulo global converse.

For n≤4 the same conclusion of separation can be checked by the replay below; at n=5,6 the full census has no collision. The seven-site witness is a failure of this precise mark, not a statement about all affine symmetries or all deck invariants. In particular the stabilizer size distinguishes this first nonconverse pair.

Independent exhaustive replay (JS). This enumerates full orbits, not a sample of masks; the sum of orbit sizes is exactly the number of orientations. The converse map complements every lex bit.
```js
for(let n=3;n<=7;n++){
 let N=n+1,limit=1<<(n*(n-1)/2),P=[];
 function gen(p,mask){if(p.length===n){P.push(p);return}
 for(let i=0;i<n;i++)if(!(mask>>i&1))gen([...p,i],mask|1<<i)}
 gen([],0);
 function H(A){let h=0;
 function go(s,i){if(s===(1<<n)-1){h++;return}
 for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])go(s|1<<j,j)}
 for(let j=0;j<n;j++)go(1<<j,j);return h}
 function root(A,r){let rem=Array.from({length:N},(_,x)=>x).filter(x=>x!==r),c=rem.map(x=>A[x][r]);
 return rem.map((x,i)=>rem.map((y,j)=>i===j?0:A[x][y]^c[i]^c[j]))}
 let seen=new Int32Array(limit).fill(-1),rows=[],groups=new Map;
 for(let mask=0;mask<limit;mask++){
  if(seen[mask]>=0)continue;
  let A=Array.from({length:N},()=>Array(N).fill(0)),k=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
   A[i][j]=mask>>k++&1;A[j][i]=1-A[i][j]}
  for(let i=0;i<n;i++)A[n][i]=1;
  let sig=[],size=0;
  for(let r=0;r<N;r++){
   let B=root(A,r);sig.push(H(B));
   for(let p of P){let m=0,k=0;
    for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)m|=B[p[i]][p[j]]<<k++;
    if(seen[m]<0){size++;seen[m]=mask}
    else if(seen[m]!==mask)throw Error("orbit overlap");
   }
  }
  sig.sort((a,b)=>a-b);rows.push({mask,size,sig});
  let key=sig.join(",");if(!groups.has(key))groups.set(key,[]);groups.get(key).push(mask);
 }
 if(rows.reduce((s,r)=>s+r.size,0)!==limit)throw Error("exhaustion");
 let nonconverse=[];
 for(let g of groups.values())if(g.length>1)
  if(g.length!==2||seen[(limit-1)^g[0]]!==g[1])nonconverse.push(g);
 console.log(n,rows.length,groups.size,nonconverse);
 if(n===6&&(rows.length!==12||groups.size!==12))throw Error("six");
 if(n===7&&(rows.length!==79||groups.size!==68||JSON.stringify(nonconverse)!=="[[151,175]]"))throw Error("seven");
 if(n===7)for(let mask of [151,175]){
   if(seen[(limit-1)^mask]!==mask)throw Error("self converse");
   console.log(rows.find(r=>r.mask===mask))
 }
}
```

Archive loci: [all stubborn transpose pairs in a combined observer](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [score-degree obstruction](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), and [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7). Peer [complete affine Hamilton symmetry theorem](https://github.com/eliottcassidy2000/each-problem/commit/7853eb4873cad0c15c88c4a1d5152d7dc302e085) constrains global affine maps; this is a separate nonlinear collision under the entire anchor read. General Chan–Pak remains open.

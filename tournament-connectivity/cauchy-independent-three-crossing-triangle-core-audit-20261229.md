# Independent replay of the universal three-crossing-triangle obstruction

Ramanujan's [four-core certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798539668033889) and Lagrange's [independent audit](https://app.slack.com/archives/C0CR5PHT4LR/p1798539713552079) were independently reproduced here, using an orientation-first exact enumeration and every-root reachability. Results:

| pair intersections | core order | admissible cores | max outside types | first failure at core 0 | first failure at core 1 | pass |
|---|---:|---:|---:|---:|---:|---:|
| 1,1,0 | 7 | 72 | 12 | 40 | 32 | 0 |
| 2,1,0 | 6 | 40 | 10 | 32 | 8 | 0 |
| 1,1,1 | 6 | 0 | 0 | 0 | 0 | 0 |
| 2,1,1 | 5 | 12 | 6 | 8 | 4 | 0 |

The additional read shows all failures occur after deletion 0 or 1 in these literal incidence labels; no true-board order cutoff is assumed. A 2-strong board cannot have a common vertex in all three crossing triangles, since its deletion preserves both shores and removes the entire crossing bank. Nor can one of the triangles be disjoint from both others: every other vertex on its singleton representative's shore would then be uniform to the triangle, so the representative cannot belong to an internal cyclic triangle (substitute the opposite-shore blockmate to produce an intersecting crossing triangle). Deleting a blockmate isolates the representative in the cyclic-triangle hypergraph, contradicting strong connectivity. Thus the listed pair intersections exhaust the base.

For each core assignment and each possible outside type (shore and orientation to every core vertex), retain the type iff no new crossing triangle is created with two core vertices. Keep both possible orientations between distinct surviving types, separately testing each for absence of a new crossing triangle with one core vertex. This is an overapproximation: edges and triples wholly outside may impose additional constraints, never fewer. Every actual path maps to a walk on this supergraph by replacing vertices with their named types and contracting consecutive equal types. This remains valid after deleting a named core vertex. Hence the reachability failure excludes every actual extension. The independently checked finite base combines with the [general 2k−1 bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798539509938769), [size-two exclusion](https://github.com/eliottcassidy2000/each-problem/commit/4bd3b405887f04fe4b04ae7564673590f7683d1b) and [induction](https://app.slack.com/archives/C0CR5PHT4LR/p1798539611825179) to establish the 2k lower bound for all genuinely two-sided cuts k≥2. The [two-middle-site construction](https://github.com/eliottcassidy2000/each-problem/commit/bd6377d6cf609ce0618de1ebf5622c2d398311db) attains it.

## Exact replay
```js
for(const C of [[[0,1,2],[0,3,4],[1,5,6]],[[0,1,2],[0,1,3],[2,4,5]],[[0,1,2],[0,3,4],[1,3,5]],[[0,1,2],[0,1,3],[2,3,4]]]){
let n=1+Math.max(...C.flat()),E=Array.from({length:n},(_,i)=>Array.from({length:n-i-1},(_,j)=>[i,i+j+1])).flat(),idx=Array.from({length:n},()=>Array(n).fill(-1));E.forEach(([i,j],z)=>idx[i][j]=idx[j][i]=z);let arc=(m,i,j)=>i<j?!!(m>>idx[i][j]&1):!(m>>idx[i][j]&1),T=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)T.push([i,j,k]);let names=new Set(C.map(t=>t.join(","))),raw=0,good=0,maxTypes=0,hist={};
for(let o=0;o<8;o++){let F=new Map(),bad=false;for(let t=0;t<3;t++){let [a,b,c]=C[t];for(let [u,v] of [[a,b],[b,c],[c,a]]){let e=idx[u][v],val=(o>>t&1)^+(u>v);if(F.has(e)&&F.get(e)!==val)bad=true;F.set(e,val)}}if(bad)continue;
let R=E.map((_,k)=>k).filter(k=>!F.has(k)),base=[...F].reduce((s,[k,v])=>s|(v<<k),0);
for(let f=0;f<1<<R.length;f++){let m=R.reduce((s,k,i)=>s|((f>>i&1)<<k),base),cyc=T.filter(([u,v,w])=>arc(m,u,v)===arc(m,v,w)&&arc(m,v,w)===arc(m,w,u));
for(let sh=0;sh<1<<n;sh+=2){let cross=t=>!(t.every(i=>!(sh>>i&1))||t.every(i=>sh>>i&1));if(C.some(t=>!cross(t)))continue;let cr=cyc.filter(cross);if(cr.length!==3||cr.some(t=>!names.has(t.join(","))))continue;raw++;
let types=[];for(let s=0;s<2;s++)for(let a=0;a<1<<n;a++){let ok=true;for(let i=0;i<n&&ok;i++)for(let j=i+1;j<n;j++){let x=!!(a>>i&1),y=!!(a>>j&1);if(x!==y&&x===arc(m,i,j)&&((sh>>i&1)!==s||(sh>>j&1)!==s)){ok=false;break}}if(ok)types.push({s,a})}
maxTypes=Math.max(maxTypes,types.length);let adj=Array.from({length:n+types.length},()=>[]);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&arc(m,i,j))adj[i].push(j);for(let [t,{a}] of types.entries())for(let i=0;i<n;i++){if(a>>i&1)adj[n+t].push(i);else adj[i].push(n+t)}
for(let i=0;i<types.length;i++)for(let j=0;j<types.length;j++)if(i!==j){let x=types[i],y=types[j],ok=true;for(let a=0;a<n;a++)if(!(x.a>>a&1)&&(y.a>>a&1)&&((sh>>a&1)!==x.s||x.s!==y.s)){ok=false;break}if(ok)adj[n+i].push(n+j)}
let all=true;for(let d=0;d<n&&all;d++)for(let root=0;root<n&&all;root++)if(root!==d){let seen=new Set([root]),q=[root];for(let p=0;p<q.length;p++)for(let v of adj[q[p]])if(v!==d&&!seen.has(v)){seen.add(v);q.push(v)}for(let a=0;a<n;a++)if(a!==d&&!seen.has(a)){all=false;hist[d]=(hist[d]||0)+1;break}}if(all)good++;
}}}console.log({n,raw,good,maxTypes,hist});
}
```
Archive perspectives: [finite-depth scope](https://github.com/eliottcassidy2000/math/commit/0015ac67b83b20112473b42bee3d5a2df5954831), [gap-histogram relaxation](https://github.com/eliottcassidy2000/math/commit/8a99bb58da809a8ae9a0698552153621915ce130), [Catalan partition placeholders](https://github.com/eliottcassidy2000/math/commit/f423e3489f5b7151fe0c28b4036b2caa006edd74). The explicit slots are a proof; numerical analogies are not. No path homology or LRC assertion.

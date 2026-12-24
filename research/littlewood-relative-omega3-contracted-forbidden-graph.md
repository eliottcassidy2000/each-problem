# Relative Ω3 as an integral contracted forbidden-face graph

Transfer 409/5413, pinned index 145 [Opus March S44](https://github.com/eliottcassidy2000/math/commit/17c632fd33fac3c69e9b65933c7ddad211799375). The archive tries counting forbidden faces through the deleted vertex, but incidences on old rows can change. The correction is a literal graph contraction, preserving all integral signs and the individual deleted site. This extends [absolute endpoint-graph Ω3](https://github.com/eliottcassidy2000/each-problem/commit/c3f430f859931f6743a10dfb706db06c592cdd28) and [relative incident-arc Ω2](https://github.com/eliottcassidy2000/each-problem/commit/27def30cd5902b28259aa26337173b5a5317f722).

## Theorem (distinct-vertex path convention)

For any oriented graph D, consider the raw forbidden-face rows of the degree-three boundary of all distinct allowed 3-paths. Add one ground vertex. A 3-path (a,b,c,d) is an edge directed from forbidden face (a,c,d) to forbidden face (a,b,d), replacing either endpoint by ground if its shortcut is allowed. The two outer faces are always allowed. Hence the forbidden matrix is precisely the graph incidence matrix with ground row deleted; DT paths are loops at ground. This remains true for arbitrary missing arcs, not only tournaments.

For an induced subgraph Q, mark the old 3-path edges (paths wholly inside Q). Identify all vertices in each connected component of the subgraph of old edges, and discard the old edges, keeping loops and parallel edges among the new edges. Call the resulting graph G_rel. Then

    Ω3(D)/Ω3(Q) ≅ Z1(G_rel;Z).

Proof: cycles of the original forbidden graph are exactly Ω3(D) over Z, as the missing ground equation follows from total row sum zero. Projection to the contracted graph sends cycles to cycles. Its kernel consists precisely of cycles supported on old edges and these are Ω3(Q) since Q is induced. Every integral cycle on the contracted graph lifts: choose the same coefficients of new edges. Its imbalance inside any old connected component sums to zero. Solve the imbalance on a spanning tree of the old component by signed flows; every coefficient is integral (sum the subtree imbalances). For isolated vertices the imbalance is already zero. Thus the map is surjective over Z and its explicit tree lift is a group section. This works over every field as well. One must retain the named new edges and not contract them.

If E_new is the number of new 3-paths, r_old is the graphic rank of the old-edge subgraph of the full forbidden graph (isolated vertices included), and r_all is its full graphic rank, the exact formula is

    dim R3 = E_new − (r_all−r_old).

The difference to the proposed shortcut E_new − number of forbidden rows containing v equals that number minus (r_all−r_old), of either sign. For one deleted vertex and endpoints a,d not equal to v, at most one new forbidden vertex (a,v,d) exists in its endpoint block. Every retained edge of that block is incident to ground or this new row; the other endpoint is a contracted old component. Endpoints involving v have no old paths. This gives a small *local* diagram for relative 3-chains, with all original endpoints still marked.

To compute the *relative boundary* rather than just the rank, lift the fundamental cycles by old-tree flows as above, take the allowed 2-face boundary, and then restrict to v-containing 2-path coordinates. Old lift choices have old boundary, so the result is independent of the choices. The target lattice is the relative incident-arc graph from transfer 407. This yields an explicit integral map between two graphic cycle spaces. It does not make the map itself totally unimodular, nor prove its cokernel zero.

## Verified census

All marked labeled cards n=4,5,6; 256+5120+196608=201984 cards. Old-edge contraction gives the exact relative Ω3 dimension formula; independently checked against raw unit-pivot forbidden kernels for all n4,5 pairs. The n5 distribution is R3=2,3,4,6,9 with multiplicities 840,1640,1920,600,120, matching the archive's dimension histogram. Naive through-v forbidden-row subtraction agrees on 112/256, 1320/5120, and 32448/196608, using literal active forbidden rows in the parent. At n6 the difference actual−naive ranges from −19 to +8. Extremizers (mask lexicographic i<j with bit1 i→j):
- mask24, v=0: 46 new paths, 12 new forbidden rows, 31 actual new merges; R3=15, naive34.
- mask144, v=2: 30 new paths, 28 new forbidden rows, 20 new merges; R3=10, naive2.

Additionally raw projected relative ∂3 was reduced by unit pivots on every n4/5 card. Together with the graphic relative ∂2 from transfer 407, this verifies **integral** relative H2 rank one on 16/256 and 840/5120, zero otherwise. In particular the old all-zero numerical relative theorem fails, and this is not an absolute H2 counterexample.

### Replay

```js
function rank(cols,p=2){let B=new Map();for(let c of cols){while(c.size){let k=Math.min(...c.keys()),x=c.get(k);if(!B.has(k)){let inv=1;while(x*inv%p!==1)inv++;for(let [i,v] of c)c.set(i,v*inv%p);B.set(k,c);break;}for(let [i,v] of B.get(k)){let z=((c.get(i)||0)-x*v)%p;if(z<0)z+=p;if(z)c.set(i,z);else c.delete(i);}}}return B.size;}
function h2(A,p){let n=A.length,ps=[[...Array(n).keys()].map(i=>[i])];for(let d=1;d<=3;d++)ps.push(ps[d-1].flatMap(t=>[...Array(n).keys()].filter(i=>!t.includes(i)&&A[t.at(-1)][i]).map(i=>[...t,i])));let R=[];for(let d=2;d<=3;d++){let ok=new Set(ps[d-1].map(t=>t.join(','))),ids=new Map(),F=[],L=[];for(let t of ps[d]){let f=new Map(),r=new Map();for(let i=0;i<t.length;i++){let u=t.filter((_,j)=>j!==i),key=u.join(',');if(!ids.has(key))ids.set(key,ids.size);let k=ids.get(key),sgn=i%2?p-1:1;r.set(k,sgn);if(!ok.has(key))f.set(k,sgn);}F.push(f);L.push(r);}let a=rank(F,p),b=rank(L,p);R.push([a,b-a]);}return ps[2].length-R[0][0]-R[0][1]-R[1][1];}
function missing(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(i===0&&j===1)continue;A[(mask>>k)&1?i:j][(mask>>k)&1?j:i]=1;k++;}return A;}
function strong(A){let n=A.length;for(let v=0;v<n;v++){let s=new Set([v]),q=[v];for(let i of q)for(let j=0;j<n;j++)if(A[i][j]&&!s.has(j)){s.add(j);q.push(j);}if(s.size<n)return false;}return true;}
function twins(A){return A[0].every((x,i)=>x===A[1][i])&&A.every(row=>row[0]===row[1]);}
function pths(A){let n=A.length,ps=[[...Array(n).keys()].map(i=>[i])];for(let d=1;d<=3;d++)ps.push(ps[d-1].flatMap(t=>[...Array(n).keys()].filter(i=>!t.includes(i)&&A[t.at(-1)][i]).map(i=>[...t,i])));return ps;}
function matrices(ps,d){let ok=ps[d-1].map(t=>t.join(',')),ids=new Map(ok.map((s,i)=>[s,i]));let faces=ps[d].map(t=>t.map((_,i)=>{let key=t.filter((_,j)=>i!==j).join(',');if(!ids.has(key))ids.set(key,ids.size);return [ids.get(key),i%2?-1:1];}));let full=faces.map(a=>{let r=Array(ids.size).fill(0);for(let [i,v] of a)r[i]+=v;return r;});return {full,F:full.map(c=>c.slice(ok.length)),P:full.map(c=>c.slice(0,ok.length))};}
function unit(cols){let a=cols.map(c=>c.slice()),k=a.length,w=a[0]?.length||0,trans=a.map((_,i)=>Array.from({length:k},(_,j)=>+(i===j))),pv=[],r=0;while(r<k){let at=-1,j=-1;for(let i=0;i<w&&at===-1;i++)if(!pv.includes(i))for(let l=r;l<k;l++)if(Math.abs(a[l][i])===1){at=i;j=l;break;}if(at<0)break;[a[r],a[j]]=[a[j],a[r]];[trans[r],trans[j]]=[trans[j],trans[r]];let sign=a[r][at];if(sign<0){a[r]=a[r].map(x=>-x);trans[r]=trans[r].map(x=>-x);}for(let t=0;t<k;t++)if(t!==r&&a[t][at]){let q=a[t][at];a[t]=a[t].map((x,i)=>x-q*a[r][i]);trans[t]=trans[t].map((x,i)=>x-q*trans[r][i]);}pv.push(at);r++;}if(a.slice(r).some(c=>c.some(Boolean)))throw Error("nonunit");return {r,pv,basis:a.slice(0,r),ker:trans.slice(r)};}
function mul(cols,x){return cols[0].map((_,i)=>cols.reduce((s,c,j)=>s+c[i]*x[j],0));}
function ranks(A){let ps=pths(A),m2=matrices(ps,2),m3=matrices(ps,3),u2=unit(m2.full),u3=unit(m3.F),B=u3.ker.map(x=>mul(m3.P,x)),uB=unit(B);return {r2:u2.r,rF3:u3.r,rB:uB.r,ker:u2.ker.length,h2:u2.ker.length-uB.r};}
function tour(n,mask){let A=Array.from({length:n},()=>Array(n).fill(0));let k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,k++)A[(mask>>k)&1?i:j][(mask>>k)&1?j:i]=1;return A;}
function graph(A,ps){let ids=new Map([['G',0]]);let newrow=x=>{if(!ids.has(x))ids.set(x,ids.size);return ids.get(x);};
let E=ps[3].map(t=>{let [a,b,c,d]=t;return [A[a][c]?0:newrow([a,c,d].join(',')),A[b][d]?0:newrow([a,b,d].join(','))];});return {E,ids};}
function dsu(n){let a=Array.from({length:n},(_,i)=>i),r=0;function find(i){while(a[i]!==i){a[i]=a[a[i]];i=a[i]}return i;}return {find,join(i,j){i=find(i);j=find(j);if(i!==j){a[i]=j;r++;}},rank:()=>r};}
function relgraph(A,ps,G,v){let {E,ids}=G,D=dsu(ids.size);let newE=[];for(let i=0;i<E.length;i++){if(ps[3][i].includes(v))newE.push(E[i]);else D.join(...E[i]);}let oldrank=D.rank();for(let e of newE)D.join(...e);let merge=D.rank()-oldrank,nr=[...ids.keys()].filter(x=>x!=='G'&&x.split(',').map(Number).includes(v)).length;return {dim:newE.length-merge,naive:newE.length-nr,merge,nr,paths:newE.length};}
function mark(A,v){let n=A.length,I=[],O=[],r=0;for(let i=0;i<n;i++)if(i!==v)(A[v][i]?O:I).push(i);let tt=I.length*(I.length-1)/2+O.length*(O.length-1)/2,extra=0,cross=0;for(let i of I)for(let o of O){if(A[i][o]){tt++;cross++;}else{for(let b=0;b<n;b++)if(b!==v&&A[i][b]&&A[b][o]){extra++;break;}}}for(let i of I){let k=O.filter(o=>A[o][i]).length;extra+=Math.max(k-1,0);}for(let o of O){let k=I.filter(i=>A[o][i]).length;extra+=Math.max(k-1,0);}let exceptional=+(I.length>0&&O.length>0&&cross===0);return {dim:tt+extra,rank:n-2-exceptional,h1:exceptional};}
console.log((()=>{let out=[];for(let n=4;n<=6;n++){let hist={},sizes={},rel={};for(let mask=0;mask<2**(n*(n-1)/2);mask++){let A=tour(n,mask),ps=pths(A),G=graph(A,ps),D=dsu(G.ids.size);for(let e of G.E)D.join(...e);let parent=ps[3].length-D.rank();let u3=n<=5?unit(matrices(ps,3).F):null;if(u3&&parent!==u3.ker.length)throw Error("parent");for(let v=0;v<n;v++){let x=relgraph(A,ps,G,v);hist[x.dim-x.naive]=(hist[x.dim-x.naive]||0)+1;sizes[x.dim]=(sizes[x.dim]||0)+1;if(u3){let child=A.filter((_,i)=>i!==v).map(row=>row.filter((_,i)=>i!==v));let cp=pths(child),c=unit(matrices(cp,3).F);if(x.dim!==parent-c.ker.length)throw Error("relative");let all=matrices(ps,3).P,B=u3.ker.map(t=>mul(all,t).filter((_,i)=>ps[2][i].includes(v)));let rb=unit(B).r;const vmark=mark(A,v);let hr=vmark.dim-vmark.rank-rb;rel[hr]=(rel[hr]||0)+1;}}}out.push({n,hist,sizes,rel});}return out;})());
```

## Archive cross-links

- [Directed deletion-contraction dictionary](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) concerns a polynomial recurrence; this is a stronger literal contraction of the actual integer cycle lattice, not an assertion that tournament path homology is a Tutte invariant.
- [Difference-set coverage versus topology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) illustrates that the coverage of rows does not record which ones can merge. Here graphic components recover precisely the missing information at Ω3.
- [Fibonacci resonance cascade](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3) sums linked sectors; here exact lifted tree paths supply the phase/sign register before reducing. This is a method analogy, not a Hamilton comparison.
- [Peer trace-doubling erasure](https://github.com/eliottcassidy2000/each-problem/commit/11b1438f915d6dc81c68651dc61a46800d4ab334) is another example of the same scalar read losing an internal state: here row count misses old connectivity, there trace loses the Jordan clock.

Next: the actual relative 3-boundary on the two graphic cycle spaces is the remaining obstruction. Can matrix elimination be localized to individual endpoint blocks without losing the cross-block old winding charge? No universal absolute H2 proof or relative acyclicity claim.

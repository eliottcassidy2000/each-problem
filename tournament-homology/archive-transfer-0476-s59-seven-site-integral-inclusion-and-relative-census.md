# Transfer 476 — exact integral seven-site deletion map census, and two H4 exceptions

Source [opus S59](https://github.com/eliottcassidy2000/math/commit/2e77320fbedbac853a55f32dc4d12901bd1e6a61), whose relative-complex investigation requested an exhaustive check over all 456 tournament classes at n=7. Several statements there were conditional on parent H3 nonzero even when the summary omitted that condition; its HYP-425 broad H4-vanishing claim is false. Here is the complete exact census through seven vertices in the archived distinct-vertex convention, for the relevant chain grades, over Z and all fields.

## Results

All 456 seven-vertex tournament types and all 3192 named singleton-deletion cards give the following profile:

    (β3 parent, β4 parent)     # types
    (0,0)                      422
    (1,0)                       32
    (0,1)                        1
    (0,6)                        1

The β4 exceptions are Paley7 (rank6) and the nonregular board of orientation mask5617 (rank1; sorted scores 2,2,2,3,4,4,4). The latter's outgoing bitmasks, labels 0…6, are [28,33,106,114,102,65,3]. Thus HYP-425 fails even away from Paley7.

    (β3 parent, β3 child, image rank of H3 inclusion)   # cards
    (0,0,0)                                           2946
    (0,1,0)                                             22
    (1,0,0)                                            200
    (1,1,1)                                             24

All H3 and H4 groups involved are integral free abelian (the relevant boundary images saturate). Each of the 24 injections between rank-one parent/child groups is therefore an integral isomorphism: its scalar is nonzero modulo every prime by the unit-pivot checks, hence ±1. For the 224 cards with β3 parent=1, inclusion is injective and H4 relative vanishes. At the unqualified level there are 22 actual H3 kills already at n=7, all with H3 parent=0. This distinguishes the conditional archived hypothesis from the false unconditional reading.

All child H4 groups at n≤6 vanish (verified rather than inferred from top injection alone). The relative H4 rank histogram at n=7 is

    0:3164, 1:20, 2:1, 7:7.

These groups too are torsion-free by the exact LES: they are extensions of ker(H3 inclusion) by the free H4 parent, since child H4=0. At n≤6, relative H4=0 in the complete census; the six-vertex parent has precisely two rank-one H3 classes and no child H3. Orders3,4,5 have H3=H4=0 throughout.

## Method

The [raw boundary rank principle](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece) avoids computing a marked homology vector. Let B_X=im d4^X in raw allowed degree3 words and P_v be projection onto words containing the deleted vertex. Then B_X∩ker P_v = B_X∩Z_3(Y), since a boundary supported away from v is a cycle of the child. The inclusion image rank is

    dim Ω3(Y) − rank d3(Y) − rank d4(X) + rank P_v d4(X).

No modular overflow, deletion-only block assumption, or quotient of constraints is used: form full allowed words, eliminate actual forbidden rows to get an integer invariant-chain basis, then take actual signed boundary. Every computation of ranks in this census terminates with only ±1 pivots and zero residual. Unit pivots imply saturation in the raw chain groups, hence the same ranks over every field and the stated integral conclusions. The projected rank is also field-independent. We use no assertion that β4=0 from a sampled bank.

## Complete replay

The permutation orbit marker covers every labeled orientation at each order. For each parent, calculate Ω3/4/5 and thus ranks H3/H4; for each child, also verify H4=0. The child cache is merely an exact literal labeled adjacency key. Use the projection onto words containing the deleted label before applying the rank identity. 
```js
function auditTourneys(n){const N=n*(n-1)/2,ix=Array.from({length:n},()=>Array(n));let edges=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=edges.length;edges.push([i,j])}const perms=[];
function gen(a,mask){if(a.length===n){let base=0,map=[];for(let[i,j]of edges){let b=1<<ix[a[i]][a[j]];map.push(b);if(a[i]>a[j])base|=b}perms.push({base,map});return}for(let i=0;i<n;i++)if(!(mask>>i&1))gen([...a,i],mask|1<<i)}
gen([],0);let seen=new Uint8Array(1<<N),rep=[];
for(let mask=0;mask<seen.length;mask++){if(seen[mask])continue;rep.push(mask);for(let{base,map}of perms){let v=base,mm=mask;while(mm){let b=mm&-mm;mm^=b;v^=map[31-Math.clz32(b)]}seen[v]=1}}
function tour(mask,n){let A=Array(n).fill(0),j=0;for(let i=0;i<n;i++)for(let k=i+1;k<n;k++,j++)if((mask>>j)&1)A[k]|=1<<i;else A[i]|=1<<k;return A}
function elim(B,N){let C=Array.from({length:N},()=>new Set()),piv=[],Q=Array.from({length:N+1},()=>[]),head=Q.map(()=>0),max=1;function en(i){let r=B[i];if(r.size&&[...r.values()].some(z=>Math.abs(z)===1))Q[r.size].push(i)}for(let i=0;i<B.length;i++){for(let j of B[i].keys())C[j].add(i);en(i)}while(true){let pick=-1,pj=-1;for(let s=1;s<=N&&pick<0;s++)while(head[s]<Q[s].length){let i=Q[s][head[s]++],r=B[i];if(r.size!==s)continue;let best=Infinity;for(let[j,z]of r)if(Math.abs(z)===1&&C[j].size<best){pj=j;best=C[j].size}if(best<Infinity){pick=i;break}}if(pick<0)break;let row=B[pick],pv=row.get(pj);piv.push([pj,[...row].filter(([j])=>j!==pj).map(([j,z])=>[j,-z*pv])]);for(let k of [...C[pj]])if(k!==pick){let r=B[k],v=r.get(pj)*pv;for(let[j,z]of row){let x=(r.get(j)||0)-v*z;if(!Number.isSafeInteger(x))throw Error("integer");max=Math.max(max,Math.abs(x));if(x){r.set(j,x);C[j].add(k)}else{r.delete(j);C[j].delete(k)}}en(k)}for(let j of row.keys())C[j].delete(pick);row.clear()}if(B.some(r=>r.size))throw Error("nonunit residual");return{piv,max}}
function path(A,d){let n=A.length,words=[],rows=new Map(),m=(1<<n)-1;function walk(w,mask){if(w.length===d+1){let c=words.length;words.push(w);for(let j=1;j<w.length-1;j++)if(!(A[w[j-1]]>>w[j+1]&1)){let key=w.filter((_,i)=>i!==j).reduce((s,i)=>s*n+i,0);if(!rows.has(key))rows.set(key,new Map());rows.get(key).set(c,1)}return}let C=A[w.at(-1)]&~mask;while(C){let b=C&-C;C^=b;walk(w.concat(31-Math.clz32(b)),mask|b)}}for(let i=0;i<n;i++)walk([i],1<<i);let E=elim([...rows.values()],words.length),piv=E.piv,pp=new Set(piv.map(x=>x[0])),coef=words.map((_,i)=>pp.has(i)?null:new Map([[i,1]]));for(let j=piv.length-1;j>=0;j--){let [i,terms]=piv[j],mp=new Map();for(let[k,z]of terms)for(let[f,v]of coef[k]){let b=(mp.get(f)||0)+z*v;if(b)mp.set(f,b);else mp.delete(f)}coef[i]=mp}
let basis=new Map();for(let i=0;i<words.length;i++)for(let[j,z]of coef[i]){if(!basis.has(j))basis.set(j,[]);basis.get(j).push([words[i],z])}
let D=[];for(let z of basis.values()){let c=new Map();for(let[w,s]of z)for(let j=0;j<w.length;j++){let a=w.filter((_,i)=>i!==j),key=a.reduce((r,i)=>r*n+i,0),value=(c.get(key)||0)+(j%2?-s:s);if(value)c.set(key,value);else c.delete(key)}D.push(c)}return {dim:D.length,D}}
function rank(D,n,d,excluded=-1){let B=new Map();for(let j=0;j<D.length;j++)for(let[k,z]of D[j]){if(excluded>=0){let q=k,has=false;for(let i=0;i<d;i++){if(q%n===excluded)has=true;q=Math.floor(q/n)}if(!has)continue}if(!B.has(k))B.set(k,new Map());B.get(k).set(j,z)}return elim([...B.values()],D.length).piv.length}
let bstats={},inclusion={},rel={},bad=[],cc=new Map();let i=0;
for(let mask of rep){let A=tour(mask,n),a=path(A,3),b=path(A,4),c=path(A,5),r3=rank(a.D,n,3),r4=rank(b.D,n,4),r5=rank(c.D,n,5),H3=a.dim-r3-r4,H4=b.dim-r4-r5;let key=H3+","+H4;bstats[key]=(bstats[key]||0)+1;if(H4)bad.push({mask,H3,H4});for(let v=0;v<n;v++){let verts=Array.from({length:n},(_,i)=>i).filter(i=>i!==v),B=verts.map(x=>verts.reduce((s,y,j)=>s|((A[x]>>y&1)<<j),0)),k=B.join(","),ch=cc.get(k);if(ch===undefined){let pr3=path(B,3),pr4=path(B,4),dr3=rank(pr3.D,n-1,3),dr4=rank(pr4.D,n-1,4);let pr5=path(B,5),dr5=rank(pr5.D,n-1,5);if(pr4.dim-dr4-dr5!==0)throw Error('child H4');ch={omega3:pr3.dim,r3:dr3,r4:dr4,H3:pr3.dim-dr3-dr4};cc.set(k,ch)}let rp=rank(b.D,n,4,v),image=ch.omega3-ch.r3-r4+rp,kk=H3+","+ch.H3+","+image;inclusion[kk]=(inclusion[kk]||0)+1;let h4rel=H4+ch.H3-image;rel[h4rel]=(rel[h4rel]||0)+1;}++i}
return {classes:rep.length,bstats,inclusion,rel,bad,childCache:cc.size}}
for(let n=3;n<=7;n++)console.log({n,...auditTourneys(n)});
```
For nontrivial relative H4 groups the rank is derived from the integral LES with free groups as above, not a direct modular homology extrapolation. This answers the finite census question posed in S59. It does not prove an all-order injection theorem or general penultimate vanishing.

# Arc-completion permission graph and asymmetric integral filling tariff

Transfer 410/5413, pinned index 146 [Opus March S45](https://github.com/eliottcassidy2000/math/commit/950752fe908e469bfe0ea07ff531e8da4e7b4bff). The archive studies arc-flip invariance of β₂. This pass supplies exact relative chain data for passing through the common missing-edge board, not a universal invariance theorem. It answers Gauss's [named defect resolvent](https://github.com/eliottcassidy2000/each-problem/commit/f84e7844f4733da35d9cf233e99008f4ea3a4699) question at the level of actual fillings.

## Relative chain groups for adding arcs, not only adding sites

Let D⊂T be two oriented graphs on the same sites, T obtained by adding arcs. In degree 3 use the grounded forbidden-face incidence graph from [transfer 409](https://github.com/eliottcassidy2000/each-problem/commit/994ee6b1a5eb6c4291a137725941be5ab29a829e). It has one edge per distinct allowed 3-path. The two potential forbidden faces are its endpoints, with allowed faces sent to ground. Form an augmented graph H as follows:
1. Retain the old forbidden graph G_D, including every old path edge. 
2. For every active forbidden row of D that is newly allowed in T, add a separate permission edge from that row to ground.
3. Add every new allowed 3-path as an edge, with endpoints according to its forbidden faces in T (or ground). Include new forbidden row vertices as needed.

The permission edges form a forest, a star with distinct leaves. Contracting this forest gives precisely G_T, including old and new path edges and loops at ground, up to relabeling of isolated vertices. Contracting a forest preserves its integral cycle lattice by unique tree imbalance lifts. In particular old cycles identify exactly with Ω3(D) in Ω3(T).

Instead contract the connected components of the old-edge subgraph, keeping all new-path edges AND permission edges. By the integral cycle quotient proof of transfer 409, the resulting graph cycle space is Ω3(T)/Ω3(D) over Z. Its rank is

    (#new path edges)+(#permission edges) − (r_H−r_GD).

Degree 2 has the same representation, taking each forbidden shortcut as a vertex and each 2-path as an edge to ground (transitive triples are loops). Adding a missing arc has two distinct effects: opening new paths, and allowing old forbidden faces. The latter must not be erased as if they were neutral old rows. For an arc flip pass through the same D, compare both marked relative boundary maps and connecting homomorphisms across the two respective permission graphs. This gives an exact integer chain model, not a proof that their relative homologies agree.

The relative degree-three connecting map reads old 2-cycles: a lifted relative 3-cycle w gives [∂w] in H2(D). So the minimum number of newly available 3-paths in a filling of a specified z (or any homologous representative, since old boundaries can be transferred into w at zero new-path cost) is a well-defined marked tariff.

## Sharp asymmetric filling costs for the nine six-site founders

Use the masks and primitive cycle certificate of [transfer 408](https://github.com/eliottcassidy2000/each-problem/commit/4f3204db2d285ee29fca21a6b219848bc207bdb2), fixed missing pair 01. All nine founders have integral H2=Z, and either completion kills it. But the minimum number of **different 3-paths using the newly inserted arc**, allowing arbitrary integral coefficients on old paths, depends on direction:

|mask|add 01|add 10|
|---:|---:|---:|
|77|1|3|
|1024|3|3|
|1026|1|3|
|1028|2|3|
|1060|2|1|
|1213|1|2|
|1215|1|3|
|1247|2|3|
|1279|3|3|

Lower bounds: reduce the target cycle and every new raw-boundary column modulo the integer span of all old raw-boundary columns (in the completed graph, including forbidden-face rows). All the old column pivots were units. Over GF(2), enumerate subsets of the residual new-column vectors in increasing support size; the first feasible subset is a lower bound for *every* integral filling, since an integral chain reduces mod2. The first bank has exactly one minimum subset whenever cost 1 or 2; exactly two whenever cost 3. Every one of those mod2-optimal supports admits an integral solution, verified by unit-pivot elimination and exact residual. Thus the bounds are sharp integrally for all eighteen directions. The target cycle is primitive by the earlier integral certificate.

For strong mask77, the primitive cycle is z=021−051+054−302+304−314−321+514. With 01 inserted, its filling is just

    w+ = 0514 + 3014 + 3021,

with one new path 3014. With 10 inserted, one optimal-new-support filling is

    w− = −0521−0542−1042+5102−5104−5142−5302+5304−5314−5321.

The three new paths are 1042,5102,5104; the other allowable minimum support is {3102,5102,5310}. Check ∂w±=z literally on all formal 2-paths. The plus completion adds five allowed 3-paths and permits two old forbidden rows (014 and301); dim Ω3 goes 9→12. The minus completion adds seventeen paths and no old forbidden rows; dim Ω3 goes 9→15. More paths does not mean a cheaper physical filling.

Gauss's missing-edge defect matrix D=A+Aᵀ−(J−I) is identical for all these boards (the off-diagonal −1 at 01,10). In particular it cannot alone determine this oriented tariff. A signed probe which also retains the surrounding allowed-path columns can distinguish it. Neither a path-count identity nor the bare defect matrix is a connecting homomorphism.

## Source raw count identity, exact at every order

For any four-site tournament (|A2|,|A3|) is (4,1), (6,3), or (8,5); exact 64-mask census multiplicities 24,16,24. Summing over all four-site cards gives |A3(T)|=(n−3)|A2(T)|−3 binom(n,4). Therefore under any set of arc flips Δ|A3|=(n−3)Δ|A2|. This is only a raw path-count identity, not a boundary-rank law. The asymmetric filling demonstrates why a raw count cannot decide relative B2.

### Exact replay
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
function cert(A){let ps=pths(A),m2=matrices(ps,2),m3=matrices(ps,3),u2=unit(m2.full),u3=unit(m3.F),B=u3.ker.map(x=>mul(m3.P,x)),uB=unit(B);
let red=z=>z.map((x,i)=>x-uB.basis.reduce((s,b,k)=>s+z[uB.pv[k]]*b[i],0));let rr=u2.ker.map(red),zidx=rr.findIndex(c=>c.some(Boolean));let z=u2.ker[zidx],rz=rr[zidx],j=rz.findIndex(x=>Math.abs(x)===1);let dual=ps[2].map((_,i)=>+(i===j)-uB.basis.reduce((s,b,k)=>s+(uB.pv[k]===i?b[j]:0),0));let sum=(z)=>z.map((x,i)=>x?[ps[2][i].join(''),x]:null).filter(Boolean);return {n:A.length,arcs:A.flatMap((row,i)=>row.map((v,j)=>v?''+i+j:null).filter(Boolean)),r2:u2.r,rF3:u3.r,rB:uB.r,ker:u2.ker.length,h2:u2.ker.length-uB.r,z:sum(z),dual:sum(dual),pair:z.reduce((s,x,i)=>s+x*dual[i],0)};}
function cost(mask){let A=missing(6,mask),c=cert(A),old=pths(A)[3].map(t=>t.join('')),target=Object.fromEntries(c.z);let out=[];for(let dir of [[0,1],[1,0]]){A[0][1]=+(dir[0]===0);A[1][0]=+(dir[0]===1);let ps=pths(A),m=matrices(ps,3),o=[],nn=[],names=[];for(let i=0;i<ps[3].length;i++){if(old.includes(ps[3][i].join('')))o.push(m.full[i]);else{nn.push(m.full[i]);names.push(ps[3][i].join(''));}}let u=unit(o),red=q=>q.map((x,i)=>x-u.basis.reduce((s,b,k)=>s+q[u.pv[k]]*b[i],0)),t=red(ps[2].map(x=>target[x.join('')]||0).concat(Array(m.full[0].length-ps[2].length).fill(0))),Y=nn.map(red),b=z=>z.reduce((a,x,i)=>a|((BigInt((x%2+2)%2))<<BigInt(i)),0n),targetbit=b(t),bits=Y.map(b);let min=0,sol=[];function rec(i,left,x,ids){if(!left){if(x===targetbit)sol.push(ids);return;}for(let j=i;j<=bits.length-left;j++)rec(j+1,left-1,x^bits[j],[...ids,j]);}while(!sol.length){rec(0,min,0n,[]);if(!sol.length)min++;}
let integral=sol.filter(id=>{if(!id.length)return !t.some(Boolean);let u;try{u=unit(id.map(i=>Y[i]))}catch(e){return false;}return !t.some((x,i)=>x-u.basis.reduce((s,b,k)=>s+t[u.pv[k]]*b[i],0));});out.push({dir:dir.join(''),min,sol:sol.length,integral:integral.length,first:integral[0]?.map(i=>names[i])});}return {mask,out};}
console.log([77,1024,1026,1028,1060,1213,1215,1247,1279].map(cost));
```

## Archive lenses
- [S72 reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) uses cancellation of opposite path orientations; the two completions here require different literal supports, even though the abstract missing pair is fixed.
- [S69 local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) motivates comparing two fillings via the common deletion, but our relative graph models permission edges rather than a Jones polynomial.
- [S71 leading terms versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4) separates a global polynomial degree from local edit costs. Here raw ΔA3 closes exactly but the new-path tariff does not follow.
- [Gauss's defect resolvent](https://github.com/eliottcassidy2000/each-problem/commit/f84e7844f4733da35d9cf233e99008f4ea3a4699) preserves the named missing edge; the relative permission graph adds the signed chain-level state needed to decide completion.

Next: is the minimum positive tariff ever larger than 3 in a near-tournament with rank-one H2? Can relative graph contraction plus defect probes give an all-order bound, or does an unbounded family exist? No general tournament H2 proof and no claim of arc-flip invariance beyond the checked bank.

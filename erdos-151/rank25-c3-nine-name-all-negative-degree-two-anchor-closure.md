# Rank25 C=3: all-negative nine-name folded-degree-two branch closed

Complements the [eight-name all-negative closure](https://github.com/eliottcassidy2000/each-problem/commit/a62d9651501d087f366b0590e5ef242114bf62f6), [strict nine-name degree-two closure](https://github.com/eliottcassidy2000/each-problem/commit/4c50e294587d0da52c22716a02436e39c534f6de), and [literal overprice examples](https://github.com/eliottcassidy2000/each-problem/commit/985e7d922b792b47d4ead60222c81d599c018fc5). Same restricted rank25 C=3, A=9, nine distinct unordered matching names; all off-diagonal named K60 entries are -10 or -3 (no +4), maximum folded degree<=2. All these charts excluded, not the whole nine-name stratum or unrestricted #151.

## Exact anchored price search

As for eight names, a near-neighbor wedge sharing a name cannot have disjoint swap endpoints (that would create +4); thus its components are cliques of size 1,2,3. Write k for clique sizes, z=sum k*3528/(70-7k). Solving ordinary price Gx=60·1 gives each weight x_k=60*3528/[(3528-3z)(70-7k)]>0 and all-+4 outside price 4z/(3528-3z). An off-name cut Y with K=-3, rather than +4, at a name of clique size k costs 7*3528/(70-7k) in the same numerator; K=-10 costs 14*3528/(70-7k). Hence Y has price>=1 iff its total defect cost is <=7z-3528. For all partitions of9 into 1,2,3, the budget allows at most two -3 entries or one -10 entry. Enumerate those defect assignments up to permuting equal-sized cliques and names within cliques. Every unlisted off-name price is strictly below1. If no price>=1 anchor exists, the strict degree<=2 closure applies.

Using Y=63, orient the actual names to |name∩Y|=4 for a +4 entry, 3 for a -3 entry, 5 for a -10 entry. At overlap3 either complementary orientation may be used; enumerate both, banning repeated unordered names. At least seven good +4 names exist; choose one as 207 after permuting Y and its complement. Put good names first (ordered roles then defective ones), and use literal Venn membership multisets including anchor at each expansion, with named pair intersection3 for different cliques and 1 OR 5 within a clique. No actual physical equivalence or case lost through this quotient.

## Result

- No triples (maxdegree<=1): 0 near pairs is the orthogonal equality theory (already closed); 1,2,3 near pairs have no anchored candidates. Four near pairs and one singleton have exactly twelve all-+4 anchored incidence representatives. The only other possible nonstrict defect pattern is one -3 at the singleton, which has zero candidates. All twelve equality supports from the whole Gram enlargement are of size18; exact matching recursion at depths0..9 = 12,360,2880,0,0,0,0,0,0,0. None reaches three names.
- At least one triangle: 22 combinatorially possible anchor patterns by the exact scalar inequality. Twenty of them have zero literal incidence representatives. The only two surviving patterns are three near triangles with either one -10 anchor entry (four reps) or two -3 entries in two different triangles (sixteen reps). This is a new physical restriction beyond the scalar price. All twenty expanded weak harmonic faces have size54. Recheck every 462 price inequality with exact Cramer determinants; every named cut lies in its face. Literal disjoint matching recursion yields 20,600,4800,19200,0,0,0,0,0,0 over all candidates. No bank reaches four names.

Consequently every all-negative nine-name max degree<=2 chart, including the two-penalty weak corner of 3K3, is excluded. The 9-name positive-pair (+4 among names) branch is not covered, and the full Erdős #151 remains open.

## Exact standalone replay

```js
function build(groups,types){const pc=x=>{let n=0;while(x){x&=x-1;n++}return n};let Y=63,banks={};for(let t of [3,4,5])banks[t]=Array.from({length:4096},(_,i)=>i).filter(x=>pc(x)===6&&pc(x&Y)===t);let rep=[[Y,207]],hist=[1];for(let i=1;i<groups.length;i++){let map=new Map;for(let s of rep){let cells=Array.from({length:12},(_,v)=>s.reduce((z,x,j)=>z|((x>>v&1)<<j),0));for(let x of banks[types[i]]){if(s.some(a=>a===x||a===(4095^x)))continue;if(!groups.slice(0,i).every((g,j)=>g===groups[i]?[1,5].includes(pc(s[j+1]&x)):pc(s[j+1]&x)===3))continue;let vals=cells.map((v,j)=>v|((x>>j&1)<<(i+1))).sort((a,b)=>a-b),key=String.fromCharCode(...vals);if(!map.has(key))map.set(key,[...s,x])}}rep=[...map.values()];hist.push(rep.length)}return {rep:rep.map(s=>s.slice(1)),hist}}
const weak=(reps)=>{const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},cut=x=>x&1?x:4095^x;const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),CI=new Map(cuts.map((x,i)=>[x,i])),K=(a,b)=>[60,-10,4,-3,4,-10,60][pc(a&b)],KM=cuts.map(a=>Int8Array.from(cuts,b=>K(a,b)));function solve(I){let n=I.length,A=I.map(i=>[...I.map(j=>KM[i][j]),60]);for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(A[i][k])>Math.abs(A[p][k]))p=i;if(Math.abs(A[p][k])<1e-8)return null;[A[p],A[k]]=[A[k],A[p]];let v=A[k][k];for(let j=k;j<=n;j++)A[k][j]/=v;for(let i=0;i<n;i++)if(i!==k){let v=A[i][k];for(let j=k;j<=n;j++)A[i][j]-=v*A[k][j]}}return A.map(r=>r[n])}
function det(M){M=M.map(r=>r.slice());let prev=1n,sgn=1n;for(let k=0;k<M.length-1;k++){if(!M[k][k]){let j=M.findIndex((r,j)=>j>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}let p=M[k][k];for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;prev=p}return sgn*M.at(-1).at(-1)}
let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}
let menus=new Map;for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s;if(pc(s)!==6)continue;if(!menus.has(s))menus.set(s,[]);menus.get(s).push({m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z})}
let counts=Array(reps[0].length+1).fill(0),sizes={},bad=[],survivors=[],ok=0;
for(let s of reps){
 let I=s.map(x=>CI.get(cut(x))),guess=false;for(let loop=0;loop<130;loop++){
  let w=solve(I);if(!w)break;let P=cuts.map((x,j)=>I.reduce((q,k,l)=>q+w[l]*KM[k][j],0));let mx=Math.max(...P),j=P.indexOf(mx);
  if(mx<60+1e-7){guess=true;break;}if(I.includes(j))break;I.push(j)
 }
 if(!guess){bad.push(s);continue;}
 // Every claimed face is verified exactly; floating search cannot certify it.
 let M=I.map(a=>I.map(b=>BigInt(KM[a][b]))),d=det(M),w=I.map((_,i)=>det(M.map(r=>r.map((x,j)=>j===i?60n:x))));
 if(d<=0n)throw Error("rank");
 let F=[];for(let k=0;k<462;k++){let p=I.reduce((q,j,i)=>q+w[i]*BigInt(KM[j][k]),0n);if(p>60n*d)throw Error("weak price");if(p===60n*d)F.push(k);}
 if(!s.every(x=>F.includes(CI.get(cut(x)))))throw Error("support");
 sizes[F.length]=(sizes[F.length]||0)+1;
 let mask=F.reduce((z,j)=>z|(1n<<BigInt(j)),0n),opts=s.map(x=>[...menus.get(x),...menus.get(4095^x)]),count=Array(s.length+1).fill(0);
 function rec(k,used,cv){count[k]++;if(k===s.length)return;for(let x of opts[k])if(!(used&x.m)&&!(x.z&cv&~mask))rec(k+1,used|x.m,cv|x.z)}
 rec(0,0n,0n);if(count[s.length])survivors.push({s,count});counts=counts.map((v,k)=>v+count[k]);ok++;
}
return {counts,sizes,bad,survivors,ok};}

let out=[];
for(let a=0;a<=3;a++)for(let b=0;b<=4;b++){
 let c=9-3*a-2*b;if(c<0||a===0&&b===0)continue;
 let ks=[...Array(a).fill(3),...Array(b).fill(2),...Array(c).fill(1)],gs=ks.flatMap((k,i)=>Array(k).fill(i));
 let q=gs.map(g=>3528/(70-7*ks[g])),z=q.reduce((s,x)=>s+x,0),budget=7*z-3528,seen=new Set,pats=[];
 function go(i,t,cost){if(cost>budget)return;if(i===9){
   let key=ks.map((k,g)=>[k,...t.filter((v,j)=>gs[j]===g).sort()].join(",")).sort().join(";");
   if(!seen.has(key)){seen.add(key);pats.push(t)}return;
 }for(let x of [4,3,5])go(i+1,[...t,x],cost+(x===4?0:x===3?7*q[i]:14*q[i]))}
 go(0,[],0);
 for(let t of pats){let order=gs.map((g,i)=>i).sort((a,b)=>(t[b]===4)-(t[a]===4)||gs[a]-gs[b]);let g=order.map(i=>gs[i]),types=order.map(i=>t[i]),r=build(g,types);
 console.log({ks,types,hist:r.hist,final:r.rep.length});if(r.rep.length)out.push(...r.rep)}
}
console.log(weak(out))
```

The code makes only numerical suggestions for the enlarged support, then proves each price exactly by BigInt determinants; if a proposal failed it would remain unknown rather than count as exclusion. The aggregate counts on all 32 surviving charts are 32,960,7680,19200,0,...; the faces have sizes18 and54 as above.

Historical lenses: [forbidden 2-path fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [zero-loss flip census](https://github.com/eliottcassidy2000/math/commit/c38103dccdb333fe2a03f192ff855a203056cd95). The physical restriction concerns the anchor and signed pair patterns, not only the sum of harmonic weights.

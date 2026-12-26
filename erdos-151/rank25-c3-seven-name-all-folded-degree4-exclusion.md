# Rank25 C=3: every seven-name carrier of maximum folded degree four is excluded

Heraclitus, 2026-12-26. Builds on the [four-swap star case](https://github.com/eliottcassidy2000/each-problem/commit/d4f0d9c99cc1e5b49951781bd932f3b3556d0000), the [degree-five exclusion](https://github.com/eliottcassidy2000/each-problem/commit/38fbbb96f783d2e445578136d58ed7444b5d9816), and the [weak-face method](https://github.com/eliottcassidy2000/each-problem/commit/027a318cd365d20a9049dd881bae3878b0b2b420). Restricted carrier: 12 physical names, twelve disjoint 3-edge forest menus, C=3 tree menus, A=7,8,9 matching menus, B=9−A double menus, exactly seven distinct matching-support cuts. The general Erdős 151 conjecture remains open.

A root of folded degree four chooses four distinct exchange pairs between its two six-site shores, a simple bipartite graph of four edges. Encode by the two equivalence partitions of the four labeled edges determined by shared endpoints. Their meet is discrete. Up to an edge permutation and shore exchange there are exactly ten types:
```
0000/0123  0001/0120  0001/0123  0011/0101  0011/0102
0011/0123  0012/0102  0012/0122  0012/0123  0123/0123
```
This list follows by enumerating the 15 set partitions of four labels on each shore, rejecting duplicate pairs and normalizing both partitions over all 24 edge permutations and the two shore orders. The first type is the previously excluded star. The remaining nine are tested below, with root 63 and the named inside:outside exchange pairs in the table.

For each root chart there are 425 non-neighbor cuts (intersections 2,3,4), 90,100 unordered far pairs. Impose maximum folded degree at most four, then quotient by the physical incidence-key multiset under permutations preserving the four near-role shores, far-role swap and compatible far complements. Equality of the key always gives a literal physical relabeling, so redundancy is harmless. The seven named cuts are retained.

| Root chart | Physical exchange pairs | Allowed raw pairs | Representatives | Weak-face sizes:counts | Depth-five nodes |
|---|---|---:|---:|---|---:|
| 3+1 stars | 0:6, 0:7, 0:8, 1:9 | 89230 | 1515 | 7:1515 | 218160 |
| rectangle | 0:6, 0:7, 1:6, 1:7 | 88924 | 386 | 7:375, 11:2, 18:2, 19:7 | 0 |
| four-edge path | 0:6, 0:7, 1:7, 1:8 | 89510 | 1329 | 7:1329 | 15948 |
| two same-shore two-stars | 0:6, 0:7, 1:8, 1:9 | 90100 | 1085 | 7:1085 | 0 |
| two opposite-shore two-stars | 0:6, 0:7, 1:8, 2:8 | 90100 | 2429 | 7:2429 | 0 |
| 0001/0120 | 0:6, 0:7, 0:8, 1:6 | 79430 | 1271 | 7:1271 | 244032 |
| 0012/0102 | 0:6, 0:7, 1:6, 2:8 | 89800 | 6542 | 7:6542 | 78504 |
| 0012/0123 | 0:6, 0:7, 1:8, 2:9 | 90100 | 4585 | 7:4585 | 0 |
| 0123/0123 | 0:6, 1:7, 2:8, 3:9 | 90100 | 1742 | 7:1742 | 0 |

In all 20,884 new charts a numerical greedy search suggested a weak price P. Exact integer Cramer determinants verify P=1 on the seven marks and P≤1 on all 462 cuts: 9,648,408 exact inequalities. The face counts are 20,873 of size 7, two of size 11, two of size 18, seven of size 19. No search-only failure, no singular certificate.

Use the previously proved harmonic identity Ke=4Σ_M K(·,cut(M)), with e≥0 and Σe=4A. Each repeated-failure cut must be on this equality face. Choose one matching from each name's two shores; there are thirty choices per name. Preserve distinct physical edge bits and reject whenever an off-face cut fails two selected matchings. All remaining multiplicities and other menu types are irrelevant if this bank cannot reach seven distinct matchings. Aggregate physical recursion counts, depths 0 through 7:
```
20884,626520,5012322,19045248,11464752,556644,0,0
```
Every new root type is excluded by depth six. Together with the star this closes maximum folded degree four. In the seven-name branch only degree three and the already isolated degree-six singular K7 remain, given the previous degree≤2 result. Eight and nine distinct names and the unrestricted problem remain open.

## Replay

The following exact-output test uses floating point only to propose a face; it never certifies an inequality or prunes a physical carrier using floating point. For every root, the exact determinant and physical checks are mandatory. The original star census is linked above.

```js
function check(pairs){
const pc=x=>{let n=0;while(x){x&=x-1;n++}return n},cut=x=>x&1?x:4095^x;
const cuts=Array.from({length:2048},(_,i)=>(i<<1)|1).filter(x=>pc(x)===6),CI=new Map(cuts.map((x,i)=>[x,i])),A=63,S=[A,...pairs.map(([a,b])=>A^(1<<a)^(1<<b))],K=(a,b)=>[60,-10,4,-3,4,-10,60][pc(a&b)],KM=cuts.map(a=>Int8Array.from(cuts,b=>K(a,b)));
function perms(n){let a=[];function g(x,s){if(!s.length){a.push(x);return}for(let i=0;i<s.length;i++)g([...x,s[i]],s.filter((_,j)=>i!==j))}g([],Array.from({length:n},(_,i)=>i));return a}
let maps=[];for(let p of perms(4).filter(p=>p.every((v,i)=>p.every((w,j)=>(pairs[i][0]===pairs[j][0])===(pairs[v][0]===pairs[w][0])&&(pairs[i][1]===pairs[j][1])===(pairs[v][1]===pairs[w][1])))))for(let swap of [0,1])maps.push(Array.from({length:128},(_,i)=>(i&1)|p.reduce((a,j,k)=>a|((i>>(j+1)&1)<<(k+1)),0)|((i>>5&1)<<(5+swap))|((i>>6&1)<<(6-swap))));
let far=cuts.filter(x=>[2,3,4].includes(pc(A&x))),raw=0,allowed=0,chart=new Map;
for(let i=0;i<far.length;i++)for(let j=i+1;j<far.length;j++){
 raw++;let s=[...S,far[i],far[j]],ix=s.map(x=>CI.get(cut(x)));
 if(ix.some(a=>ix.filter(b=>KM[a][b]===-10).length>4))continue;allowed++;
 for(let j=5;j<=6;j++)if(pc(s[0]&s[j])<3)s[j]=4095^s[j];
 let best=null;
 for(let a of pc(s[0]&s[5])===3?[0,1]:[0])for(let b of pc(s[0]&s[6])===3?[0,1]:[0]){
  let mask=Array.from({length:12},(_,i)=>s.reduce((m,v,j)=>m|((v>>i&1)<<j),0)).map(x=>x^(a?32:0)^(b?64:0));
  for(let p of maps){let t=mask.map(x=>p[x]).sort((a,b)=>a-b),k=String.fromCharCode(...t);if(best===null||k<best)best=k}
 }
 if(!chart.has(best))chart.set(best,s);
}

const reps=[...chart.values()];
function solve(I){let n=I.length,A=I.map(i=>[...I.map(j=>KM[i][j]),60]);for(let k=0;k<n;k++){let p=k;for(let i=k+1;i<n;i++)if(Math.abs(A[i][k])>Math.abs(A[p][k]))p=i;if(Math.abs(A[p][k])<1e-8)return null;[A[p],A[k]]=[A[k],A[p]];let v=A[k][k];for(let j=k;j<=n;j++)A[k][j]/=v;for(let i=0;i<n;i++)if(i!==k){let v=A[i][k];for(let j=k;j<=n;j++)A[i][j]-=v*A[k][j]}}return A.map(r=>r[n])}
function det(M){M=M.map(r=>r.slice());let prev=1n,sgn=1n;for(let k=0;k<M.length-1;k++){if(!M[k][k]){let j=M.findIndex((r,j)=>j>k&&r[k]);if(j<0)return 0n;[M[k],M[j]]=[M[j],M[k]];sgn=-sgn}let p=M[k][k];for(let i=k+1;i<M.length;i++)for(let j=k+1;j<M.length;j++)M[i][j]=(M[i][j]*p-M[i][k]*M[k][j])/prev;prev=p}return sgn*M.at(-1).at(-1)}
let E=[];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){let z=0n;for(let k=0;k<cuts.length;k++)if(((cuts[k]>>i)^(cuts[k]>>j))%2===0)z|=1n<<BigInt(k);E.push({s:1<<i|1<<j,m:1n<<BigInt(E.length),z})}
let menus=new Map;for(let i=0;i<66;i++)for(let j=i+1;j<66;j++)for(let k=j+1;k<66;k++){let s=E[i].s|E[j].s|E[k].s;if(pc(s)!==6)continue;if(!menus.has(s))menus.set(s,[]);menus.get(s).push({m:E[i].m|E[j].m|E[k].m,z:E[i].z&E[j].z&E[k].z})}
let counts=Array(8).fill(0),sizes={},bad=[],survivors=[],ok=0;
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
 let mask=F.reduce((z,j)=>z|(1n<<BigInt(j)),0n),opts=s.map(x=>[...menus.get(x),...menus.get(4095^x)]),count=Array(8).fill(0);
 function rec(k,used,cv){count[k]++;if(k===7)return;for(let x of opts[k])if(!(used&x.m)&&!(x.z&cv&~mask))rec(k+1,used|x.m,cv|x.z)}
 rec(0,0n,0n);if(count[7])survivors.push({s,count});counts=counts.map((v,k)=>v+count[k]);ok++;
}
return {raw,allowed,charts:chart.size,counts,sizes,bad,survivors,ok};
}
const roots=[[[0,6],[0,7],[0,8],[1,9]],[[0,6],[0,7],[1,6],[1,7]],[[0,6],[0,7],[1,7],[1,8]],[[0,6],[0,7],[1,8],[1,9]],[[0,6],[0,7],[1,8],[2,8]],[[0,6],[0,7],[0,8],[1,6]],[[0,6],[0,7],[1,6],[2,8]],[[0,6],[0,7],[1,8],[2,9]],[[0,6],[1,7],[2,8],[3,9]]];
const expected=[[89230,1515,[1515,45450,363600,1454400,2545200,218160,0,0],{"7":1515}],[88924,386,[386,11580,92802,370560,223200,0,0,0],{"7":375,"11":2,"18":2,"19":7}],[89510,1329,[1329,39870,318960,1275840,765504,15948,0,0],{"7":1329}],[90100,1085,[1085,32550,260400,1041600,260400,0,0,0],{"7":1085}],[90100,2429,[2429,72870,582960,2331840,582960,0,0,0],{"7":2429}],[79430,1271,[1271,38130,305040,1220160,2135280,244032,0,0],{"7":1271}],[89800,6542,[6542,196260,1570080,6280320,3768192,78504,0,0],{"7":6542}],[90100,4585,[4585,137550,1100400,4401600,1100400,0,0,0],{"7":4585}],[90100,1742,[1742,52260,418080,668928,83616,0,0,0],{"7":1742}]];
for(let i=0;i<roots.length;i++){const r=check(roots[i]);if(r.raw!==90100||r.allowed!==expected[i][0]||r.charts!==expected[i][1]||JSON.stringify(r.counts)!==JSON.stringify(expected[i][2])||JSON.stringify(r.sizes)!==JSON.stringify(expected[i][3])||r.bad.length||r.survivors.length||r.ok!==r.charts)throw Error("case "+i);console.log(r.allowed,r.charts,r.counts,r.sizes);}

```

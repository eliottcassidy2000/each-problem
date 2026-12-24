# Second rooted carousel excess is not determined by the first-excess flags

The [first-excess product rule](https://github.com/eliottcassidy2000/each-problem/commit/3ace8d0f2f05694ee147510c5a40959323a4dc2b) does not extend to excess two using the same flags, even if supplied with every local second-excess count. Two regular 11-site boards already separate the data, and each has only one active window plus one terminal spectator pair, hence only one common clean boundary.

Use out-neighbor masks with bit i naming vertex i:

    root 9: 186,236,121,496,866,1984,1921,1812,1543,1039,31
    root 6: 62,372,248,1138,992,1984,1921,779,1549,1039,151

Write the local register as (window size, minimum, count at minimum, count at excess one, count at excess two, first flag count on optima, last flag count on optima). Both boards have exactly

    (4,5,2,3,4,0,0), (1,0,1,0,0,0,0).

The global minimum and the next two multiplicities are (5,2,3,5) and (5,2,3,4), where the first entry is the minimum value and the other entries are the three counts. Thus the four clean targets at excess two agree, but the first board has an additional crossed target. There cannot be two distinct boundaries involved here. A stronger **single-boundary** read is already necessary; this example does not prove that such reads suffice when two boundaries can interact.

The count is obtained by directly checking all 5!² rooted carousel orders on each board, and all 4!² local orders, with score-sorted exact common shore cuts. The labelled witness replay is:
```js
function ps(a){return a.length?a.flatMap(x=>ps(a.filter(y=>y!==x)).map(p=>[x,...p])):[[]]}
const bank=new Map;function run(A,r){let n=A.length,m=(n-1)/2,O=[],I=[];for(let i=0;i<n;i++)if(i!==r)(A[r][i]?O:I).push(i);
for(let S of [O,I]){let d=S.map(u=>S.reduce((s,v)=>s+A[u][v],0));S.splice(0,m,...S.map((u,i)=>[u,d[i]]).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).map(a=>a[0]))}
let ends=[0];for(let k=1;k<m;k++)if([O,I].every(S=>S.slice(0,k).every(i=>S.slice(k).every(j=>A[i][j]))))ends.push(k);ends.push(m);if(ends.length<3)return;
function H(O,I){let t=O.length,min=99,fp=0,lp=0;let d=[];for(let a of ps(O))for(let b of ps(I)){let c=0;for(let i=0;i<t;i++)for(let j=0;j<t;j++){if(i<j)c+=2-A[a[i]][a[j]]-A[b[i]][b[j]];c+=+(A[a[i]][b[j]]!==+(i>=j))}d[c]=(d[c]??0)+1;if(c<min){min=c;fp=lp=0}if(c===min){fp+=1-A[a[0]][b[0]];lp+=1-A[a.at(-1)][b.at(-1)]}}return [min,d[min],d[min+1]??0,d[min+2]??0,fp,lp];}
const parts=ends.slice(1).map((k,i)=>[k-ends[i],...H(O.slice(ends[i],k),I.slice(ends[i],k))]);const key=JSON.stringify(parts),h=H(O,I),w={r,rows:A.map(a=>a.reduce((s,x,i)=>s+(x<<i),0)),parts,h};return w}

const pairs=[[9,[186,236,121,496,866,1984,1921,1812,1543,1039,31]],[6,[62,372,248,1138,992,1984,1921,779,1549,1039,151]]];
const W=pairs.map(([r,rows])=>run(rows.map(a=>rows.map((_,j)=>a>>j&1)),r));
if(JSON.stringify(W[0].parts)!==JSON.stringify(W[1].parts)||W[0].h[3]!==5||W[1].h[3]!==4)throw Error(JSON.stringify(W));
```

General bookkeeping from the uncrossing proof: global excess two allows (J,Q)=(0,0),(1,0),(2,0), with clean excess 2,1,0 respectively. In the J=1 case, first/last diagonal flags must already be read on the *local first-excess targets*, not just optima. In the J=2 case both successive toggles must cost one; literal contacts after the first toggle need not equal the original contacts. These are distinct new registers.

Archive parallels: [single-tooth fee](https://github.com/eliottcassidy2000/math/commit/2512434d564a2d541826fcb3fa540bb4d85880f7), [pair-only closure](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), and [short-vs-long profile via two reads](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) distinguish extensions of a finite read from a new degree of freedom.
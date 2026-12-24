# Spectral quotient is not the bipartite spine cube (rotation 255)
[Opus S11b](https://github.com/eliottcassidy2000/math/commit/f3cc268ebce2628ed6cba0acc04be4c050c3be26) asks whether cross-spectral bipartiteness extends to n7 and suggests increasing H compresses the transfer eigenvalues. Distinguish the actual graph of marked bit flips (always bipartite by parity of free-bit weight, regardless of filters) from its quotient by exact spectrum on each H level. The latter has a triangle already at six sites and also at seven.

## Exact counterexamples
Use forward fixed spine 0→1→… and lexicographic free chords, bit 1 forward. For every mask compute M with the archived alternating split, including diagonal. For even n compute H by ordinary path DP, not trace (trace is zero). The monic characteristic polynomial coefficients come from integer Newton identities.
At n6, H29, three distinct spectra have coefficient lists
- A = [1,0,−124,−280,909,1400,−274]
- B = [1,0,−138,−44,719,640,−98]
- C = [1,0,−138,−540,−297,472,230].
A–B realized by one-bit masks 933→935, A–C by 933→901, B–C by 938→954. Thus even equal tr(M²) can hide distinct spectra (B,C). This is a triangle in the quotient, not a triangle in the marked cube.
At n7, H29, three quotient spectra:
- A [1,−29,−289,5821,−9801,−42307,59433,12163],
- B [1,−29,−295,5827,261,−32997,27493,4331],
- C [1,−29,−325,7037,−23629,11449,20885,−9749].
Edges A–B 159→16543, A–C 223→735, B–C 479→4575, all one-bit. Hence their tr² labels 1419,1431,1491 also form a triangle. At n6 there is separately a tr²-quotient triangle at H37 (288,320,332), even without exact spectral identifications.
For odd n measure exact anisotropy D=n tr(M²)−H² (n times the squared Frobenius deviation from scalar mean H/n). Already n5 masks 1→9 increase H from 9 to11 and tr² from33 to45, hence D increases from84 to104. The archived universal compression heuristic is false in this natural metric.
At n7 the near-uniform regular representative k=22066 (bits across all upper-triangle pairs, not spine) has M=25I+star correction: center 2 diagonal −4, edges to the six leaves alternating ±1, all else zero. Corresponding spectrum 25 (multiplicity5), 23±√10. The distinct regular H175 and H189 give 25I and27I. This independently verifies the specific defect4 at n7, not an all-order n−3 formula.

## Replay
All 64 n5, 1024 n6 and 32768 n7 spine tilings; exact H and tr², 34/14,792/270,15190/9452 H-neutral/cross-tr² edges respectively. Exact spectral quotient used all n5 and n6 masks and the six displayed n7 witnesses. 
```js
function Mtransfer(A){let n=A.length,N=1<<n,U=N-1,E=Array.from({length:N},()=>Array(n).fill(0)),B=Array.from({length:N},()=>Array(n).fill(0));for(let m=1;m<N;m++)for(let a=0;a<n;a++)if(m>>a&1){let t=m^(1<<a);if(!t)E[m][a]=B[m][a]=1;else for(let i=0;i<n;i++)if(t>>i&1){E[m][a]+=E[t][i]*A[i][a];B[m][a]+=B[t][i]*A[a][i]}}
let pop=x=>{let c=0;while(x){x&=x-1;c++}return c};let M=Array.from({length:n},()=>Array(n).fill(0));for(let a=0;a<n;a++)for(let b=0;b<n;b++){let t=U&~(1<<a|1<<b);for(let m=t;;m=(m-1)&t){M[a][b]+=(pop(m)%2?-1:1)*E[m|1<<a][a]*B[(t^m)|1<<b][b];if(!m)break}}return {M,H:E[U].reduce((a,b)=>a+b,0),E:E[U],B:B[U]}}
function char(M){let n=M.length,A=M.map(r=>r.map(BigInt)),P=A.map((r,i)=>r.map((x,j)=>i==j?1n:0n)),c=[1n],tr=[];for(let k=1;k<=n;k++){P=P.map(r=>A[0].map((_,j)=>r.reduce((s,x,i)=>s+x*A[i][j],0n)));tr[k]=P.reduce((s,r,i)=>s+r[i],0n);c[k]=-c.reduce((s,x,i)=>s+x*tr[k-i],0n)/BigInt(k)}return c.map(String)}

function spine(n,k){let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n-1;i++)A[i][i+1]=1;let b=0;for(let i=0;i<n;i++)for(let j=i+2;j<n;j++){A[i][j]=(k>>b++)&1;A[j][i]=1-A[i][j]}return A}
function census(n){let m=(n-1)*(n-2)/2,N=1<<m,R=[];for(let k=0;k<N;k++){let {M,H}=Mtransfer(spine(n,k)),tr2=M.reduce((s,r)=>s+r.reduce((a,x)=>a+x*x,0),0);R.push({H,tr2})}let edges=new Map(),contr=null,flat=0,cross=0;for(let k=0;k<N;k++)for(let i=0;i<m;i++){let j=k^(1<<i);if(j<k)continue;let a=R[k],b=R[j];if(a.H==b.H){flat++;if(a.tr2!=b.tr2){cross++;let q=[a.tr2,b.tr2].sort((x,y)=>x-y),K=a.H+":"+q.join(",");if(!edges.has(K))edges.set(K,[k,j])}}else if(n%2&& !contr&&(a.H-b.H)*(n*(a.tr2-b.tr2)-(a.H*a.H-b.H*b.H))>0)contr=[k,j,a,b]}
let adj=new Map(),w=null;for(let [key,v] of edges){let [h,rs]=key.split(":"),[a,b]=rs.split(",").map(Number);let x=h+":"+a,y=h+":"+b;if(!adj.has(x))adj.set(x,new Set());if(!adj.has(y))adj.set(y,new Set());adj.get(x).add(y);adj.get(y).add(x)}for(let [a,b] of adj){for(let x of b)for(let y of b)if(adj.get(x)?.has(y)){let H=a.split(":")[0],v=[a,x,y].map(z=>Number(z.split(":")[1])).sort((i,j)=>i-j);w={H,values:v,edges:[[v[0],v[1]],[v[0],v[2]],[v[1],v[2]]].map(q=>[q,edges.get(H+":"+q.join(","))])};break}if(w)break}return {n,N,flat,cross,triangle:w,contr,edges:edges.size}}

function spectral(n){let m=(n-1)*(n-2)/2,N=1<<m,R=[];for(let k=0;k<N;k++){let {M,H}=Mtransfer(spine(n,k));R.push([H,char(M).join(",")])}let E=new Map();for(let k=0;k<N;k++)for(let i=0;i<m;i++){let j=k^(1<<i);if(j<=k||R[k][0]!=R[j][0]||R[k][1]==R[j][1])continue;let a=R[k].join(":"),b=R[j].join(":");if(!E.has(a))E.set(a,new Map());if(!E.has(b))E.set(b,new Map());E.get(a).set(b,[k,j]);E.get(b).set(a,[j,k])}for(let [a,B] of E)for(let [b,u] of B)for(let [c,v] of B)if(E.get(b)?.has(c))return {n,H:a.split(":")[0],tri:[a,b,c],edges:[u,v,E.get(b).get(c)]};return {n,triangle:null}}
console.log([5,6,7].map(census),[5,6].map(spectral));
```
Archive lenses: [original spectral graph script](https://github.com/eliottcassidy2000/math/blob/f3cc268ebce2628ed6cba0acc04be4c050c3be26/04-computation/spectral_bipartite_skeleton.py), [flip-rank orbit coverage](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef7e), [tangent versus deformation](https://github.com/eliottcassidy2000/math/commit/61efa9fb4fcd0fde9e071f4e4f3ff7bc0c317b35). The [peer marked-spine ensemble result](https://github.com/eliottcassidy2000/each-problem/commit/2c0b195bdf25f969115ca9c08c7fa968350eb8ae) also distinguishes what is seen on the chart from its invariant quotient. No uniform spectral extremal theorem.

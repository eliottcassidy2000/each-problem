# Rotation 264 — Opus S8: exact Paley extension and full μ-uniform correction

Historical [S8 n=8 deep dive](https://github.com/eliottcassidy2000/math/blob/52bf123639ae9c6a9c58fce9c62a5ba9f07f3050/03-artifacts/drafts/n8-anomaly-deep-dive.md) asks if T657 is the unique SC extension of Paley7 and if uniform D_v characterizes it. Exact replay distinguishes the archive's **triangle-only** weight from the full Hamilton complement weight. The distinction at n8 is decisive.

Define D_v=sum_{directed triangles C containing v} H(T\C). Define truncated D_v^(3) by replacing H(T\C) with 1+2c3(T\C). Since the complement has five vertices, full H=1+2(c3+c5); the omitted term is twice its directed 5-cycle count.

## Paley7 extension census (128 orientations)

Fix Paley7 with x→y iff y−x∈{1,2,4} mod7, and add one named vertex. Each of the 2^7 orientation masks is enumerated. Classify by H, exact automorphism count, existence of an anti-automorphism (SC), number of deletions isomorphic to Paley7, and sorted *full* D vector. Results:

- 2: H189, Aut21, not SC, 1 Paley deletion, D=(0,18,18,18,18,18,18,18).
- 14: H423, Aut3, not SC, 1 deletion, D=(39,41,41,41,44,44,44,57).
- 42: H579, Aut1, not SC, 1 deletion, D=(57,57,58,63,64,65,67,70).
- 42: H657, Aut1, not SC, 1 deletion, D=(64,67,70,71,73,76,77,78).
- 14: H657, Aut3, not SC, 1 deletion, D=(69,70,70,70,73,73,73,78).
- 14: H657, Aut3, SC, **2 Paley deletions**, D=(70,70,70,70,70,70,78,78).

All fourteen SC masks are isomorphic (explicit degree-preserving isomorphism test). Thus OQ-A yes: **exactly one SC Paley7 extension class**. OQ-B's proposed full μ-uniform characterization fails: no Paley7 extension has constant full D, including T657. The six 70s and two 78s on T657 are the corrected vector; the two high sites are precisely the two admissible Paley deletions (directly checked below). The truncated D^(3) is 54 at every vertex, exactly reproducing the historical numerical observation. The lost 5-cycle term is the cause: it increments six entries by 16 and two by 24. This is the same hidden complementary cycle mechanism as S2's long-cycle flip correction.

For reproducible T657, choose new vertex with mask 13 (an old vertex beats the new one iff its bit is set). Rows:
01101001
00110100
00011011
10001101
01000110
10100010
11010000
01001110

## Exhaustive all SC order-eight full D-uniform census

Every self-converse tournament possesses an anti-involution: Aut has odd order because an involutory vertex swap would reverse a fixed unordered edge; use Cauchy's theorem, then the odd-order square of an anti-automorphism. An anti-involution fixes at most one vertex (two fixed vertices would give an arc reversed in place). At even order it is fixed-point-free, hence conjugate to reversal of eight labels. Reversal has 16 free arc-orbit bits, so the 65,536 reversal-SC boards cover every SC isomorphism class. For each compute actual full D with exact 5-vertex Hamilton counts pretabulated by the 1,024 possible orientations. The complete list of uniform vectors by (D,H,sorted score):
- (0,1,01234567): 384 boards (transitive).
- (18,153,12225556): 128 boards (one isomorphism class, Aut9, anti9), all strong.
No other full D-uniform reversal-SC board exists. The positive class has two internal C3 components oriented ordinally in a six-site core, wrapped by two vertices in a directed macro triangle: guard u→core→v→u. Exact D=18 is transparent: each guard sees six mixed triangles with residual H=3; each core site sees one such mixed triangle and its own internal cyclic triangle with residual H=15 (the two guards plus the other C3). All equal 18. This is a genuine full-weight uniform counterexample to the Paley characterization, not a statement about non-SC order-eight boards.

Example rows for H153:
01111110
00010001
01000001
00100001
01110011
01111001
01110101
10000000

## Exact replay
First enumerate all 65,536 reversal-SC boards. Functions D and H return exact integers (small enough for exact JS numeric arithmetic).
```js
function H(n,b){let e=Array.from({length:n},()=>Array(n)),q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e[i][j]=e[j][i]=q++;let N=1<<n,d=new Float64Array(N*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(d[m*n+i])for(let j=0;j<n;j++)if(!(m>>j&1)&&((i<j)===Boolean(b>>e[i][j]&1)))d[(m|1<<j)*n+j]+=d[m*n+i];return d.slice((N-1)*n).reduce((a,b)=>a+b,0);}let h5=Array.from({length:1024},(_,b)=>H(5,b)),n=8,E=[],e=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){e[i][j]=e[j][i]=E.length;E.push([i,j]);}let orb=[],seen=new Set();E.forEach(([i,j],k)=>{if(seen.has(k))return;let l=e[n-1-j][n-1-i];orb.push((1<<k)|(1<<l));seen.add(k);seen.add(l)});if(orb.length!==16)throw Error("orbit");let tri=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){let x=(1<<e[a][b])|(1<<e[b][c]),y=1<<e[a][c],V=Array.from({length:n},(_,i)=>i).filter(i=>i!==a&&i!==b&&i!==c),bits=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)bits.push(e[V[i]][V[j]]);tri.push([a,b,c,x|y,x,y,bits]);}function D(mask){let v=Array(n).fill(0);for(let [a,b,c,m,x,y,bits] of tri){let z=mask&m;if(z!==x&&z!==y)continue;let B=0;for(let j=0;j<bits.length;j++)B|=((mask>>bits[j])&1)<<j;let h=h5[B];v[a]+=h;v[b]+=h;v[c]+=h;}return v;}let records=[],hist={};for(let b=0;b<1<<16;b++){let mask=0;for(let j=0;j<16;j++)if(b>>j&1)mask|=orb[j];let v=D(mask);if(!v.every(x=>x===v[0]))continue;let score=Array(n).fill(0);E.forEach(([i,j],k)=>score[mask>>k&1?i:j]++);let h=H(n,mask),key=[v[0],h,score.slice().sort((a,b)=>a-b).join("")].join(":");hist[key]=(hist[key]||0)+1;records.push([mask,v[0],h,score]);}return {hist,records};
```
Second enumerate Paley extensions and verify actual isomorphism/deletion types:
```js
function H(n,b){let e=Array.from({length:n},()=>Array(n)),q=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e[i][j]=e[j][i]=q++;let N=1<<n,d=new Float64Array(N*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(d[m*n+i])for(let j=0;j<n;j++)if(!(m>>j&1)&&((i<j)===Boolean(b>>e[i][j]&1)))d[(m|1<<j)*n+j]+=d[m*n+i];return d.slice((N-1)*n).reduce((a,b)=>a+b,0);}let h5=Array.from({length:1024},(_,b)=>H(5,b)),n=8,E=[],e=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){e[i][j]=e[j][i]=E.length;E.push([i,j]);}let orb=[],seen=new Set();E.forEach(([i,j],k)=>{if(seen.has(k))return;let l=e[n-1-j][n-1-i];orb.push((1<<k)|(1<<l));seen.add(k);seen.add(l)});if(orb.length!==16)throw Error("orbit");let tri=[];for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++){let x=(1<<e[a][b])|(1<<e[b][c]),y=1<<e[a][c],V=Array.from({length:n},(_,i)=>i).filter(i=>i!==a&&i!==b&&i!==c),bits=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)bits.push(e[V[i]][V[j]]);tri.push([a,b,c,x|y,x,y,bits]);}function D(mask){let v=Array(n).fill(0);for(let [a,b,c,m,x,y,bits] of tri){let z=mask&m;if(z!==x&&z!==y)continue;let B=0;for(let j=0;j<bits.length;j++)B|=((mask>>bits[j])&1)<<j;let h=h5[B];v[a]+=h;v[b]+=h;v[c]+=h;}return v;}function rows(mask){return Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?"0":+(i<j?!!(mask>>e[i][j]&1):!(mask>>e[i][j]&1))).join(""));}function isom(A,B,rev){let da=A.map(r=>r.split("").reduce((s,x)=>s+Number(x),0)),db=B.map(r=>r.split("").reduce((s,x)=>s+Number(x),0)),count=0;function rec(p,s){let i=p.length;if(i===A.length){count++;return}for(let j=0;j<B.length;j++)if(!(s>>j&1)&&da[i]===(rev?B.length-1-db[j]:db[j])){let ok=true;for(let k=0;k<i;k++)if((A[i][k]===B[j][p[k]])===rev)ok=false;if(ok)rec([...p,j],s|1<<j);}}rec([],0);return count;}let P=Array.from({length:7},(_,i)=>Array.from({length:7},(_,j)=>+[1,2,4].includes((j-i+7)%7)).join(""));let out={},examples={};for(let b=0;b<128;b++){let mask=0;for(let i=0;i<7;i++)for(let j=i+1;j<7;j++)if([1,2,4].includes((j-i+7)%7))mask|=1<<e[i][j];for(let i=0;i<7;i++)if(b>>i&1)mask|=1<<e[i][7];let A=rows(mask),h=H(8,mask),v=D(mask),aut=isom(A,A,false),anti=isom(A,A,true),del=0;for(let w=0;w<8;w++){let B=A.filter((_,i)=>i!==w).map(r=>r.slice(0,w)+r.slice(w+1));if(isom(B,P,false))del++;}let key=[h,aut,+(anti>0),del,v.slice().sort((a,b)=>a-b).join(",")].join(":");out[key]=(out[key]||0)+1;examples[key]=[b,mask,v,A]}return {out,examples};
```
The fourteen SC extension masks are one iso class; likewise all 128 positive uniform masks match the H153 representative using the same isom function. The truncated-versus-full D check comes from replacing h5 by the triangle-only H value 1+2c3 in the first routine. All reported rows and counts were reproduced by literal path and cycle evaluation.

Three roots S8 Paley/μ anomaly, [S2 omitted longer complement weight](https://github.com/eliottcassidy2000/each-problem/commit/240216341f34f9d4c01a049b3c26903f7fdd51c5), [S1 overlap covariance](https://github.com/eliottcassidy2000/each-problem/commit/8f8ec1407c3fa113d4e3e7dab5b097981da87aeb). Peer [S57 circulant fixed-sector reversal](https://github.com/eliottcassidy2000/each-problem/commit/6333c32e9071f650fe4fd216008b9b628075c6f5) and [S81 phase-gauge quotient](https://github.com/eliottcassidy2000/each-problem/commit/7bd4d041750317162341706f94d4756a188f9668) emphasize that symmetry parameters and named complement counts need independent checking. The correction does not challenge the unique skew Hadamard connection through Paley deletion; it removes a false uniformity mechanism. No general BlackSelf classification or Chan–Pak proof.

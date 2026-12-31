# Transfer 840 — exact Klein-orbit congruences, mixed self-flip class and first flip-invariant collisions

Source [opus S16](https://github.com/eliottcassidy2000/math/commit/3dc71a69ec7daf1d45a4dca651e8ebeb32cea4d8), actual THM-022, definitions of blue/black self-flip and parity script read. The archive's class-level mutual exclusivity through seven is false at eight; transfer835 supplied all order-eight witness permutations. Here we prove the replacement congruences at all orders and independently resolve the other archived claim that polynomial-preserving flips are necessarily self-flips.

## 1. Correct all-order parity obstruction and orbit law

Fix a directed Hamilton backbone and its chart. F complements all free bits (nonpath arcs); G reflects the marked backbone order while taking converse. G permutes the chord bits, hence they commute. A GS chart is G-fixed, equivalently the order-reversal permutation tau is an anti-automorphism. Blue=self-flipping and GS; black=self-flipping but not GS.

For GS, the interior score multiset is invariant under s↦n−1−s, since tau pairs interior sites and reverses arcs. Under F the interior scores change exactly by that map, so the two interior multisets cancel in the full score equality; endpoint changes cannot be "absorbed" into the interior. Write d for the first endpoint's score; last is n−1−d. After F the endpoints have scores n−d and d−1. Equality of products gives d(n−1−d)=(n−d)(d−1), equivalently n=2d. Thus **no blue exists at odd n** as an exact score argument, no exhaustive test required. Even n existence was constructively proved in transfer830; not every score-eligible chart is self-flipping.

There is a stronger all-order counting replacement for class-level exclusivity. Every ordinary tournament class has an odd number of backbone charts, equal to H/|Aut| (Rédei, and Aut acts freely on Hamilton paths and has odd order). If SC, G preserves the class and its number of fixed charts is odd. On its self-flip subset the two commuting involutions act. For n≥3, F has no fixed chart, and FG has no fixed chart because the chord joining first and last vertices is fixed by G but complemented by F. Hence blue orbits have size two and black orbits size four. In symbols:
```
SC class: #GS ≡ 1 mod2; #blue ≡ 0 mod2; #black ≡ 0 mod4.
non-SC class: #blue = 0, #black even; G bijects its charts with those of its converse class.
```
No class is entirely self-flipping, since its odd chart count cannot be partitioned into free F pairs. This law follows from actual commuting maps and does NOT imply that black and blue cannot coexist.

## 2. First mixed class at eight

The complete SC+SF census transfers834–835 proves just one mixed class at n8: the rigid H637 tournament, full lex-upper-pair backward bitmask 11670328. Its unique anti-involution is tau(i)=7−i. There are exactly ten self-flipping paths, two blue and eight black. The following explicit witness pair certifies coexistence without needing the whole census:

| path in physical vertex order | isomorphism T→T^P, image notation | GS? |
|---|---|---|
|0,2,4,1,6,3,5,7|2,3,6,0,7,1,4,5|yes|
|0,2,6,3,4,5,7,1|4,3,1,7,2,5,6,0|no|

Here T^P reverses only marked path arcs. Since T is SC, the complement of T^P (its nonpath flip) is isomorphic to T. Both path and isomorphism tests are checked literally below. The path reversal permutation is tau in the first case but not in the second. The other four kernel classes have (blue,black)=(2,0) at H621, (0,4) at H641, (2,0) at H653 and H657; the H621 count divides six physical paths by its automorphism order3. Thus all the congruences hold and the first mixed class is at eight, since the n≤7 census below verifies none earlier.

## 3. Independence polynomial preservation is strictly weaker than self-flip

Exhaust every backbone chart through order seven (actual free edges 1,3,6,10,15). Use exact canonical score-sorted keys, and literal directed odd-cycle support multiplicities rather than one representative per support. At these orders no three disjoint cycles fit, so I=1+a1 x+a2 x². Results count charts, not distinct ordinary classes:
| n | charts | H equal after F | I equal after F | I equal but noniso | H equal but I differs | self-flip |
|---:|---:|---:|---:|---:|---:|---:|
|3|2|0|0|0|0|0|
|4|8|2|2|0|0|2|
|5|64|14|14|6|0|8|
|6|1024|106|64|48|42|16|
|7|32768|940|400|312|540|88|

First flip-equal polynomial but nonisomorphic, nonconverse pair: order5 full backward masks 10 and356, I=1+4x and H=9. These are actual same-backbone flip partners, not arbitrary equal H pairs. First H-equal but polynomial-unequal flip: order6 masks82 and11660, polys (1+9x+x²) and (1+11x), both H=23. This sharply separates an H-neutral flip, an I-neutral flip, and a true self-flip. Converse-flip coincidences count 0,2,8,40,176 over the five orders respectively. All comparisons in the replay are exact.

## Exact replay
```js
function pack(A){let n=A.length,N=1<<n,C=new Int32Array(N),pop=new Uint8Array(N);for(let s=1;s<N;s++)pop[s]=pop[s>>1]+(s&1);for(let r=0;r<n;r++){let P=new Int32Array(N*n);P[(1<<r)*n+r]=1;for(let s=1<<r;s<N;s+=1<<r)if(s>>r&1)for(let i=r;i<n;i++)if(s>>i&1){let w=P[s*n+i];if(pop[s]>=3&&pop[s]%2&&A[i][r])C[s]+=w;for(let j=r+1;j<n;j++)if(!(s>>j&1)&&A[i][j])P[(s|1<<j)*n+j]+=w}}let a=[1,C.reduce((a,b)=>a+b,0)];for(let i=1;i<N;i++)if(C[i])for(let j=i+1;j<N;j++)if(!(i&j)&&C[j])a[2]=(a[2]||0)+C[i]*C[j];return a}
function run(n){let E=[],idx=Array.from({length:n},()=>Array(n).fill(-1)),free=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){idx[i][j]=idx[j][i]=E.length;E.push([i,j]);if(j>i+1)free.push([i,j])}let bit=(i,j)=>1<<idx[i][j],arc=(m,i,j)=>i<j?!(m&bit(i,j)):!!(m&bit(i,j)),score=m=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&arc(m,i,j)?1:0).reduce((a,b)=>a+b,0));function canon(m){let d=score(m),groups=Array.from({length:n},(_,s)=>Array.from({length:n},(_,i)=>i).filter(i=>d[i]===s)),ord=[],used=0,best=Infinity,goal=groups.flatMap(g=>g.map(()=>g));function rec(k,mask){if(mask>=best)return;if(k===n){best=mask;return}for(let v of goal[k])if(!(used>>v&1)){let h=mask;for(let i=0;i<k;i++)if(!arc(m,ord[i],v))h|=bit(i,k);ord[k]=v;used|=1<<v;rec(k+1,h);used^=1<<v;}}rec(0,0);return best}
let chart=[],C=new Map(),N=1<<free.length,maskAll=(1<<E.length)-1;for(let x=0;x<N;x++){let m=0,gm=0;for(let j=0;j<free.length;j++)if(x>>j&1){let [a,b]=free[j];m|=bit(a,b);gm|=bit(n-1-b,n-1-a)}let k=canon(m),gs=m===gm,c=C.get(k);if(!c){let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>+(i!==j&&arc(m,i,j)))),a=pack(A);c={key:k,ip:a.join(','),H:a.reduce((v,b,i)=>v+b*2**i,0),con:canon(m^maskAll),m,gs:0,blue:0,black:0};C.set(k,c)}c.gs+=+gs;chart.push({c,gs,m,x})}
let ipEqual=0,HEqual=0,ipNonIso=0,HNotIP=0,conEq=0,witness=null,diff=null,sf=0;for(let t of chart){let u=chart[t.x^(N-1)],c=t.c,e=u.c;if(c.ip===e.ip){ipEqual++;if(c!==e){ipNonIso++;if(!witness)witness={m:t.m,m2:u.m,x:t.x,ip:c.ip,H:c.H,con:c.con===e.key}}}if(c.H===e.H){HEqual++;if(c.ip!==e.ip){HNotIP++;if(!diff)diff={m:t.m,m2:u.m,x:t.x,ip:c.ip,ip2:e.ip,H:c.H}}}if(c.con===e.key)conEq++;if(c===e){sf++;if(t.gs)c.blue++;else c.black++}}
let mixed=[...C.values()].filter(c=>c.blue&&c.black);for(let c of C.values()){if(c.con===c.key&&(c.gs%2!==1||c.blue%2||c.black%4))throw Error('orbit congruence');if(c.con!==c.key&&c.black%2)throw Error('parity')}
return {n,charts:N,classes:C.size,ipEqual,HEqual,ipNonIso,HNotIP,conEq,sf,mixed,witness,diff}}
for(let n=3;n<=7;n++)console.log(JSON.stringify(run(n)));
```
```js
function witness840(){let n=8,m=11670328,E=[],ix=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){ix[i][j]=ix[j][i]=E.length;E.push([i,j])}let bit=(i,j)=>1<<ix[i][j],arc=(m,i,j)=>i<j?!(m&bit(i,j)):!!(m&bit(i,j)),tau=Array.from({length:n},(_,i)=>n-1-i);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(arc(m,i,j)===arc(m,tau[i],tau[j]))throw Error('anti');let data=[{P:[0,2,4,1,6,3,5,7],p:[2,3,6,0,7,1,4,5],blue:true},{P:[0,2,6,3,4,5,7,1],p:[4,3,1,7,2,5,6,0],blue:false}];for(let {P,p,blue} of data){let f=0;for(let i=0;i<n-1;i++){if(!arc(m,P[i],P[i+1]))throw Error('path');f|=bit(P[i],P[i+1])}for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(arc(m,i,j)!==arc(m^f,p[i],p[j]))throw Error('iso');if(P.every((v,i)=>tau[v]===P[n-1-i])!==blue)throw Error('blue')}return data}console.log(witness840());
```

Three archive lenses: [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871). Euler's [strict ordinal testing loss](https://github.com/eliottcassidy2000/each-problem/commit/adec9561df673b7bf28021d22100d636ccd140d8) similarly tests which marked information a coarser read forgets: here H loses I at n6 and I loses actual isomorphism at n5. This does not assert a global Hamilton extremum or unrestricted solvability.
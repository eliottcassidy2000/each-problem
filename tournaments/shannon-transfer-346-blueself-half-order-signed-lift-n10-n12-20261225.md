# Transfer 346 (KPS S18d): half-order signed lift compiler for blueself tilings

[Archived S18d](https://github.com/eliottcassidy2000/math/commit/65cb0b2a40a4255c8d2f02ae8ca1f4b9f9d1c09e) conjectured an even-order blueself global Hamilton maximizer from n=4,6; [the later n=8 audit](https://github.com/eliottcassidy2000/math/blob/42ae5d37a8a8e5e8e845d174680bcd95a0508c12/05-knowledge/results/sf_n8_verification.out) already reports non-kernel max661. Here: complete exact compiler for grid-symmetric self-flip tilings, not all self-flip paths, through n=12. New strict counterexamples at n=10 and n=12.

## Signed quotient and linear lift

By [S345 anti-involution quotient](https://github.com/eliottcassidy2000/each-problem/commit/cb619b4ee0a9b0849592c95380db324236f295c9), normalize each sigma pair so plus beats minus. Between two pairs Q points from the pair where exactly one source sign beats both sites of target, the opposite source sign loses both. T is specified by tournament Q and binary labels R_e naming the beating sign at each source. Every even SC tournament arises, and isomorphism reduces to colored quotient isomorphism because all anti-involutions are conjugate.

For a grid-symmetric marked Hamilton path of length 2m, take plus positions in the first half in path order, minus positions in reverse order. Before normalizing let p_i be the beating sign within pair i, central p_(m-1)=0. For pairs i<j let q_e=1 if Q points i to j. The edge selection label ell_e is forced to 0 if j=i+1 and q_e=1, to 1 if j=i+1 and q_e=0; otherwise arbitrary. Then R_e=ell_e XOR p_tail. There are E=binom(m,2) free bits for fixed Q.

Under the tiling flip (reverse all nonpath arcs), Q reverses exactly its m-1 adjacent quotient edges, p_i reverses except central, nonadjacent ell_e reverses, adjacent ell'_e is forced by Q'. This yields affine F2 forms R,R' in the E free bits. For each isomorphism pi:Q→Q', solve R_e=R'_(pi e) for every unordered pair e by bit Gaussian elimination. Union the solutions over pi without duplicates. Completeness follows because the full board isomorphism can be adjusted by a target automorphism to commute with the common anti-involution. Canonical comparison uses the colored quotient, not permutations of all 2m sites.

## Verified census

| n | all GS | actual blueself marked tilings | classes | max H |
|---:|---:|---:|---:|---:|
|4|4|2|1|5|
|6|64|4|2|45|
|8|4096|8|4|657|
|10|1048576|48|24|15565|
|12|1073741824|176|88|530293|

At n=8 the H values are 621,637,653,657. Independent full GS enumeration at n=4,6,8 confirms. The earlier five SC∩SF classes at n=8 must not be automatically equated with four actual GS self-flip classes; the witness definitions differ. No general raw/class ratio theorem is claimed.

An independent balanced SC bank: with normalized signs, if quotient outdegree of i is d and e_i outgoing labels are 0, plus score is m−d+2e_i. Near regularity iff e_i=floor(d/2). Choose these labels independently at each tail. For m=5, 12 quotient reps and 329 label assignments give balanced-SC maximum H15745, strictly above all blueself counts. Witness Q mask 76, R mask 358. At n=12 witness Q mask 32254, R mask 26323 has H531141>530293. Pair bit positions ordered lexicographically (i,j), i<j, least significant bit first. Q bit 1 means i→j, label 0 means plus at source beats both target sites. This certifies strict counterexamples at both orders, not unrestricted maxima.

## Exact replay

```js
function run(m){let pairs=[],idx=Array.from({length:m},()=>Array(m).fill(-1));for(let i=0;i<m;i++)for(let j=i+1;j<m;j++){idx[i][j]=idx[j][i]=pairs.length;pairs.push([i,j])}
let E=pairs.length,N=2**E,flip=0;for(let i=0;i<m-1;i++)flip|=1<<idx[i][i+1];let perms=[];
function perm(a){if(a.length===m){let map=pairs.map(([i,j])=>idx[a[i]][a[j]]),sg=pairs.map(([i,j])=>+(a[i]>a[j])),rev=sg.reduce((p,x,i)=>p|(x<<map[i]),0);perms.push({map,rev});return}for(let i=0;i<m;i++)if(!a.includes(i))perm(a.concat(i))}perm([]);
function pm(v,map){let w=0;while(v){let b=v&-v,i=31-Math.clz32(b);w|=1<<map[i];v^=b}return w}
function expr(q){let p=Array.from({length:m},(_,i)=>i===m-1?0:1<<i),K=1<<E,R=[],Rp=[],u=m-1;for(let e=0;e<E;e++){let[i,j]=pairs[e],b=q>>e&1,t=b?i:j;if(j-i>1){R[e]=(1<<u++)^p[t];Rp[e]=R[e]^(t===m-1?K:0)}else{R[e]=p[t]^(b?0:K);let tt=b?j:i;Rp[e]=p[tt]^((b^(tt!==m-1?1:0))?K:0)}}return[R,Rp]}
function parity(x){x^=x>>>16;x^=x>>>8;x^=x>>>4;return(0x6996>>(x&15))&1}
function solve(eq){let piv=Array(E).fill(0),c=1<<E;for(let a of eq){while(a&(c-1)){let i=31-Math.clz32(a&(c-1));if(piv[i])a^=piv[i];else{piv[i]=a;break}}if(a===c)return[]}let v=[0];for(let i=0;i<E;i++)if(!piv[i])v=v.concat(v.map(x=>x|(1<<i)));else v=v.map(x=>x|(parity(piv[i]&(x|c))<<i));return v}
function H(q,r){let n=2*m,A=Array(n).fill(0);function arc(i,j){A[i]|=1<<j}for(let i=0;i<m;i++)arc(2*i,2*i+1);pairs.forEach(([i,j],e)=>{let b=q>>e&1,t=b?i:j,u=b?j:i,sg=r>>e&1;for(let z=0;z<2;z++){arc(2*t+sg,2*u+z);arc(2*u+z,2*t+1-sg)}});let p=new Int32Array(n*(1<<n));for(let i=0;i<n;i++)p[(1<<i)*n+i]=1;for(let S=1;S<1<<n;S++)for(let i=0;i<n;i++){let v=p[S*n+i];if(!v)continue;let B=A[i]&~S;while(B){let b=B&-B,j=31-Math.clz32(b);p[(S|b)*n+j]+=v;B^=b}}let sum=0;for(let i=0;i<n;i++)sum+=p[((1<<n)-1)*n+i];return sum}
let raw=0,classes=new Map;
for(let q=0;q<N;q++){let qp=q^flip,candidates=perms.filter(p=>(pm(q,p.map)^p.rev)===qp);if(!candidates.length)continue;let[R,Rp]=expr(q),S=new Set;for(let p of candidates)for(let v of solve(R.map((a,e)=>a^Rp[p.map[e]])))S.add(v);raw+=S.size;for(let v of S){let r=R.reduce((s,a,i)=>s|(parity(a&(v|N))<<i),0),key=Infinity;for(let p of perms){let x=(pm(q,p.map)^p.rev)*N+pm(r,p.map);if(x<key)key=x}if(!classes.has(key))classes.set(key,H(q,r))}}
return{m,raw,classes:classes.size,max:Math.max(...classes.values()),witness:m===5?H(76,358):m===6?H(32254,26323):null};}
for(let m=2;m<=6;m++)console.log(run(m));
```

Three archived lenses: [April S15 detailed balance](https://github.com/eliottcassidy2000/math/commit/efd525c6fa6a5b45f0cc31a95358add5906b4811), [Klein S82 Cayley spectrum blindness](https://github.com/eliottcassidy2000/math/commit/7e454cb9ec97737e55a3154feb2e6e4b8803b4a9), [S346 folded two-variable kernel audit](https://github.com/eliottcassidy2000/math/commit/3e42569e9f7301b5fcde08fbbae5694207ea8960). The peer's [quaternion inverter obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1b1acfb4fb1da1a6eb3598daceebe17450cc392a) similarly distinguishes the quotient action from its lift; here the actual signed F2 system resolves the lift. No unrestricted H-spectrum, global maximizer or halting proof follows.

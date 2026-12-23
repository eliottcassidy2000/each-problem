# S181 — sharp adaptive modular reading of the actual fourteen-port board

2026-12-23 | Littlewood chronological pass 46 | proved structural statements; exact finite certificate

Historical inputs: [S181 multiport formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/multiport/PROOF.md), [literal named witness](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/multiport/candidate.json), [joint defect transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/transport/PROOF.md). S181's strong 170807→512425 child has a genuine two-port defect 3690. Do NOT identify its scalar evaluator with physical state. The present work asks exactly how much clock information is needed to recover the named port subset for that fixed suffix, not an arbitrary unknown tournament.

## 1. Extend S180's exact clock obstruction to multiple ports

For nonempty W in fixed strong B, write h=H(B), F_W=∑ E_w(B,2), J_W=∑_{u,v∈W} J(u,v). On a nonempty transitive prefix at clock s, H_s(W)=h−J_W+2^s F_W. The intercept c=h−J_W may be negative. Nevertheless J_W≤F_W and F_W≥h (split every Hamilton path immediately after any fixed w∈W).

Thus c≤F_W, H_s≥h+(2^s−1)F_W>0, and H_{s+1}=2H_s−c≥5H_s/3 because c≤H_s/3 (trivial if c≤0, otherwise H_s≥c+2F_W≥3c). The S180 narrow ternary depth-band argument still gives ≥2^n **distinct evaluator pairs (c,F)** for depth n, including arbitrary multiport families.

Likewise for a finite multiport bank, write F=2^v f, f positive odd. The S180 valuation compiler applies to signed intercepts with no change: away from finitely many isolated edges, c'=3c+d and f'=3f, at equal normalized exponents. Above any sufficiently large count H (use max |c| and max F to ensure both clocks have exponent larger than log₂(4max|c|+4)), even equal-count changes of representation keep f and c. The odd f grows by exactly three on each high transition and cannot stay inside a finite bank. This works even when c is negative and the earlier positive-offset argument is unavailable. No infinite single ray, much less two-branch closure, in this restricted grammar.

## 2. Exact observer dictionary

For fixed B and nonempty W, all clocks together determine precisely (F_W,J_W); any two distinct clocks already determine these integers by subtraction and back-substitution. They need not determine W without a separate injectivity certificate. The arithmetic is a **quadratic** subset observer, not a linear sum. For any two subsets with ΔF=0, all individual clocks separate them iff ΔJ≠0. With ΔF≠0 their counts collide at at most one clock, given exactly by 2^s=ΔJ/ΔF. If the full (F,J) profile is injective and D=max_W J_W−min_W J_W, every clock with 2^s>D is injective. This gives a finite all-clock collision test.

For modular readings H_s mod 2^k, every clock s≥k has the same response h−J_W mod 2^k. Thus **only clocks 1,…,k need testing**, even if clock depth is unbounded. This is a lossless finite reduction, not an imposed physical depth cutoff.

## 3. Actual S181 suffix: exact results

Named order [1,2,4,6,7,8,14,21,22,31,32,33,40,54]; binary adjacency rows [11134,632,2682,112,512,80,656,831,126,296,13311,10234,11263,1022] extracted from S181's full 17-name candidate by deleting prefix 50,51 and root 39. Recomputed h=18583, E vector [39007,185831,68248,311719,579012,428015,172103,56135,108009,198900,18583,25885,22761,60137]. J(4,21)=1206, J(21,4)=2484, F_{4,21}=124383, giving the archived target 512425.

All 16,383 nonempty named subsets:

* F has 16,347 distinct values; 36 doubleton collisions.
* J has 16,148 distinct values, with 316 unordered colliding pairs; exactly 14 zero-J subsets (singletons).
* The joint pair (F,J) is injective.
* Single-clock unordered collision counts at s=1,…,8 are 100,48,27,18,8,3,1,1. At s=1 two collisions are in one triple (98 collision groups, max fiber 3); from s=2 onward every collision group has size 2. From s=9 every exact scalar clock is injective. For the infinite tail, J≤2,255,762<2²²; check s=9,…,21; apply the theorem thereafter.
* All H are odd (also checked directly). Bit prices below count **raw residue widths**, including the known least-significant bit, not individual selected-bit queries.

### Exact one-/two-query budgets

| Method | optimal total raw bits | witness |
|---|---:|---|
| one fixed clock | 27 | clock 12 modulo 2²⁷ |
| two fixed clocks | 27 | clock 11 modulo 2²³ and clock 1 modulo 16 |
| two adaptive clocks | 24 | first clock 1 modulo 64; then chosen clock modulo 2¹⁸ |

Single-clock width 26 has no injection among clocks 1 through 26; width 27 works only at clock12 (up to identical plateau clocks). Two fixed reads of total width 26 also fail, and at width27 the displayed pair is unique up to read order and plateau equivalence. Two adaptive reads of total width23 fail for **every** first width and clock, even allowing the second clock and width to depend on the first residue. At width24 eleven first (width,clock) choices work. The witness at first width6 has 32 possible residues and maximum first-bucket size570. A compact explicit selector table for residues 1,3,…,63 is the following list of second clock numbers:

[4,2,3,6,2,7,3,2,4,3,2,4,2,2,3,5,6,3,2,3,4,6,4,3,2,3,11,2,3,2,2,3]

For each bucket use the corresponding clock modulo 2¹⁸. Raw total24 means 22 informative bits after subtracting the two deterministic odd bits; the one-read minimum has 26 informative bits. No claim of lower bound for more than two reads, arbitrary mixed moduli, or individual-bit probes.

**Completeness argument:** for a specified total budget T and nontrivial first width k, let b=T−k. It suffices to pad the second read to width b; smaller widths cannot distinguish more. The first clock is in 1…k and second in 1…b by the modular plateau identity. For a fixed pair, every ambiguity bucket of the first residue must be injectively read by the same second clock; for an adaptive pair, each bucket is allowed its own clock. This test is necessary and sufficient, including unequal read widths and early termination. A width-one query gives only the known parity and can be dropped. Any protocol of smaller total cost can be padded to the tested budget. Thus failures at 26 fixed, 23 adaptive prove the stated minima; exact finite loops implement these tests.

## 4. General extremal selection at fixed clock

For each w let L_w=∑_{v≠w}(J(w,v)+J(v,w)). The increment when adding w to W is 2^s E_w−∑_{v∈W}(J(w,v)+J(v,w)). Because all J≥0, increments decrease as W grows. Full-port W is a global maximizer iff every full-minus-one increment is nonnegative: necessity by deleting one vertex, sufficiency by adding missing vertices one at a time. Strict inequalities give uniqueness. (For |B|=1 the full port set is trivially optimal.) Thus the exact global full-port threshold is 2^s≥max_w L_w/E_w, checking nonempty sets; no optimization over 2^n candidates is needed. For the actual suffix the maximal ratio is 561650/18583 at physical 32. The full-port set becomes uniquely optimal at s=5. At s=1,2,3,4 the maxima are respectively 3842083,8082741,16838527,34702535; maximizers nested in this fixture (not asserted generally). Minimum over nonempty W is always attained by a least-E singleton: J_W≤F_W and for ≥2 ports H_s≥h+(2^s−1)·2min E≥h+2^s min E. Here the minimizing singleton is physical32 at every clock; no general uniqueness is needed.

## 5. Exact recomputation

Run with modern JavaScript (Node or browser console). All arithmetic in these specific finite loops is exact integer Number arithmetic: subset path counts bounded by 15·14! <2^53; observed total F is 2,274,345 and even multiplication by 2²⁷ stays below 2^53. Modulo uses ordinary arithmetic, NOT bitwise shifts on large counts. Assertions reject failed claims. No floating-point logarithms or external dependencies.

```js
const V=[1,2,4,6,7,8,14,21,22,31,32,33,40,54], A=[11134,632,2682,112,512,80,656,831,126,296,13311,10234,11263,1022];
const n=V.length,N=1<<n,all=N-1;
function check(x){if(!x)throw Error("failed")}
function DP(A){
  const D=Array.from({length:N},()=>new Float64Array(n));
  for(let i=0;i<n;i++)D[1<<i][i]=1;
  for(let m=1;m<N;m++)for(let i=0;i<n;i++)if((m>>i&1)&&D[m][i]){
    let x=A[i]&~m;
    while(x){let b=x&-x,j=31-Math.clz32(b);D[m|b][j]+=D[m][i];x^=b}
  }
  return D;
}
let R=A.map((_,i)=>A.reduce((m,r,j)=>m|((r>>i&1)<<j),0)),
    E=DP(A),S=DP(R),h=E[all].reduce((a,b)=>a+b,0),
    J=Array.from({length:n},()=>Array(n).fill(0));
for(let m=1;m<all;m++)for(let i=0;i<n;i++)if(E[m][i])
 for(let j=0;j<n;j++)if(S[all^m][j])J[i][j]+=E[m][i]*S[all^m][j];
let F=J.map((row,i)=>row.reduce((a,b)=>a+b,E[all][i])),
    f=new Float64Array(N),jv=new Float64Array(N);
for(let m=1;m<N;m++){
 let b=m&-m,i=31-Math.clz32(b),p=m^b;f[m]=f[p]+F[i];
 let v=0;for(let x=p;x;){let bb=x&-x,k=31-Math.clz32(bb);v+=J[i][k]+J[k][i];x^=bb}
 jv[m]=jv[p]+v;
}
check(h===18583&&f[all]===2274345&&jv[all]===2255762);
check(F[2]+F[7]===124383&&J[2][7]===1206&&J[7][2]===2484);
let vals=Array.from({length:28},(_,s)=>Float64Array.from(f,(x,i)=>h+2**s*x-jv[i]));
check(new Set(f.slice(1)).size===16347);
check(new Set(jv.slice(1)).size===16148);
check(new Set(Array.from(f.slice(1),(x,i)=>x+":"+jv[i+1])).size===N-1);
function collisions(a){let g=new Map(),r=0;for(let x of a){let k=g.get(x)||0;r+=k;g.set(x,k+1)}return r}
check(JSON.stringify(Array.from({length:8},(_,i)=>collisions(vals[i+1].slice(1))))===JSON.stringify([100,48,27,18,8,3,1,1]));
for(let s=9;s<=21;s++)check(new Set(vals[s].slice(1)).size===N-1);
for(let x of vals[1].slice(1))check(x%2===1);
function buckets(k,s){
 let M=2**k, g=new Map();
 for(let i=1;i<N;i++){let x=vals[s][i]%M;
  if(!g.has(x))g.set(x,[]);g.get(x).push(i)}
 return [...g.values()].filter(a=>a.length>1).sort((a,b)=>b.length-a.length);
}
function split(g,b,t){
 let seen=new Set(),M=2**b;
 for(let i of g){let x=vals[t][i]%M;if(seen.has(x))return false;seen.add(x)}
 return true;
}
function one(k){return Array.from({length:k},(_,i)=>i+1).filter(s=>buckets(k,s).length===0)}
function two(T,adaptive){
 let wins=[];
 for(let k=adaptive?2:Math.ceil(T/2);k<=T-2;k++)for(let s=1;s<=k;s++){
  let b=T-k,g=buckets(k,s);
  if(g.length&&g[0].length>2**(b-1))continue;
  let ts=Array.from({length:b},(_,i)=>i+1);
  if(adaptive){if(g.every(a=>ts.some(t=>split(a,b,t))))wins.push([k,s])}
  else for(let t of ts)if(g.every(a=>split(a,b,t)))wins.push([k,s,b,t]);
 }
 return wins;
}
check(one(26).length===0&&JSON.stringify(one(27))==="[12]");
check(two(26,false).length===0&&JSON.stringify(two(27,false))==="[[23,11,4,1]]");
check(two(23,true).length===0&&two(24,true).length===11);
let policy=[4,2,3,6,2,7,3,2,4,3,2,4,2,2,3,5,6,3,2,3,4,6,4,3,2,3,11,2,3,2,2,3],g=new Map();
for(let i=1;i<N;i++){let x=vals[1][i]%64;if(!g.has(x))g.set(x,[]);g.get(x).push(i)}
for(let [x,a] of g)check(split(a,18,policy[(x-1)/2]));
let maxima=[];for(let s=1;s<=5;s++)maxima.push(Math.max(...vals[s].slice(1)));
check(JSON.stringify(maxima)==="[3842083,8082741,16838527,34702535,70541861]");
check(J[10].reduce((a,b)=>a+b,0)+J.reduce((a,r)=>a+r[10],0)===561650);
for(let i=0;i<n;i++)check((J[i].reduce((a,b)=>a+b,0)+J.reduce((a,r)=>a+r[i],0))*18583<=561650*F[i]);
console.log("S181 verified");
```

## 6. Cross-archive transfer

S180 odd conductor compiler extends to signed intercepts as above. S171 integer subset-reader redundancy reminds us that exact numeric replies do not equal bits; here total bit widths are priced explicitly. S176 global two-head context reads distinguish a hidden orientation tape; present two-clock quadratic observer is instead a physically pinned 14-port subset. Peer U0CQY2BBA3D's S126 noisy 64-tile bank (four fixed versus three adaptive reads) motivates asking about noise-tolerant port queries: our exact two-query model proves a three-raw-bit adaptivity gain, no noisy guarantee. The next concrete target is a one-error or erased-residue variant or extend the decoding search to the other actual 170807 suffix. No general tournament spectrum or recursive closure is claimed.

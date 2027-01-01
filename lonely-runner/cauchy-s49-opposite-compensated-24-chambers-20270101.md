# Exact 24-board chamber law for opposite-compensated sector tournaments

Transfer [codex 2026-06-20 S49](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53587), [actual atlas](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_packet_tournament_atlas_codex_s49.py). The opposite-compensated gauge has a much smaller chamber space than arbitrary six-site tournaments. Unlike the same-sign K4 read, it distinguishes relative opposite differences but cannot recover absolute packet size.

Let P=(P_1,...,P_6) be real packet values, v_s=P_s−P_(7−s). Then v=(a,b,c,−c,−b,−a). For s<t, use the source's orientation from the sign of C_(s,t)(v_s+v_t), C=+1 for t−s≤3 and −1 otherwise; tie goes s→t. In the generic region a,b,c nonzero, pairwise distinct absolute values, there are three fixed ties s+t=7. Each interaction between two opposite pairs is entirely determined by the sign of the larger absolute value, since it dominates each sum. Thus order magnitude of a,b,c plus the sign of the largest two determines all arcs, and the smallest sign is invisible. Conversely each pair-pair block reveals which endpoint pair dominates and its sign: undo the fixed C sign; the dominant pair's two endpoints give constant sign rows, opposing one another, whereas the other pair's endpoint rows are mixed. Reading all three blocks recovers the order and the two dominant signs. Exactly 3!·2²=24 labelled boards, each represented by two of the 48 sign/order chambers. In a block two of four edges reverse the base carousel, hence six cross-pair reversals; the lex tie rule reverses just the opposite pair (1,6) and no other. Every generic board therefore has exactly seven flips relative to the carousel deletion, yet topology is not constant.

Exact isomorphism census by minimum bit encoding over 6! relabelings: 9 types, with counts of 24 distinct named boards 3,3,4,4,4,2,2,1,1 (canonical code 177,181,144,145,280,0,408,19,4 respectively). Eight fingerprint types: sorted score sequence / triangles / SCC sizes / Hamilton paths, with labelled-board multiplicities
- 433221 / 6 / 6 / 29 : 6 (two nonisomorphic classes)
- 433221 / 6 / 6 / 37 : 4
- 433221 / 6 / 6 / 33 : 4
- 333222 / 8 / 6 / 41 : 4
- 543210 / 0 / 1,1,1,1,1,1 / 1 : 2
- 333222 / 8 / 6 / 45 : 2
- 443310 / 2 / 4,1,1 / 5 : 1
- 542211 / 2 / 4,1,1 / 5 : 1

There are only 9 distinct named score vectors. Thus even the full score/cycle/SCC/Hamilton fingerprint misses two isomorphism classes.

## Physical realization in the actual B14 near-speed bank

Use the source's primitive low cores E'={0}+7-subsets of [1,14], and w=max(E')+1,...,+4. Exactly 13,684 generic and 40 degenerate inputs. EVERY one of the 24 boards is attained; moreover every board is attained even under the strict ++++++ packet sign condition. Hence the source's same-positive chamber does not forbid any generic opposite-compensated topology. The largest 12 spikes can still be more restricted, and no pointwise LRC bound follows from this census.

Exact computation uses a common integer grid L=7·lcm(1,...,14); integer triangular primitive G(y)=6y for y<L/7 and L−y otherwise at y=(wx−jL/7) mod L. Packet coordinate is a signed sum of G differences divided by 7L; sign comparisons use the integer numerator. Proof of the finite bank:

```js
function* perms(a){if(!a.length){yield [];return}for(let i=0;i<a.length;i++)for(const p of perms(a.filter((_,j)=>j!==i)))yield [a[i],...p]}
const b=(s,t)=>((t-s+7)%7<=3?1:-1);
function record(A){let scores=A.map(r=>r.reduce((a,b)=>a+b,0)),c3=20-scores.reduce((a,b)=>a+b*(b-1)/2,0);let dp=Array.from({length:64},()=>Array(6).fill(0));for(let i=0;i<6;i++)dp[1<<i][i]=1;for(let m=1;m<64;m++)for(let i=0;i<6;i++)if(dp[m][i])for(let j=0;j<6;j++)if(!(m>>j&1)&&A[i][j])dp[m|1<<j][j]+=dp[m][i];let hp=dp[63].reduce((a,b)=>a+b,0);let reaches=A.map((r,i)=>A.map((_,j)=>i===j||!!r[j]));for(let k=0;k<6;k++)for(let i=0;i<6;i++)for(let j=0;j<6;j++)reaches[i][j]||=reaches[i][k]&&reaches[k][j];let scc=[],seen=new Set();for(let i=0;i<6;i++)if(!seen.has(i)){let n=0;for(let j=0;j<6;j++)if(reaches[i][j]&&reaches[j][i]){seen.add(j);n++}scc.push(n)}return [scores.slice().sort((a,b)=>b-a).join(""),c3,scc.sort((a,b)=>b-a).join(","),hp].join("/")}
let bank=new Map(),type=new Map(),dists={},matrices=new Set(),sameScore=new Map();const P=[...perms([0,1,2,3,4,5])];for(let p of perms([1,2,3]))for(let mask=0;mask<8;mask++){let q=p.map((x,i)=>mask>>i&1?-x:x),v=[...q,...q.slice().reverse().map(x=>-x)];let A=Array.from({length:6},()=>Array(6).fill(0));let flip=0,ties=0;for(let s=0;s<6;s++)for(let t=s+1;t<6;t++){let a=b(s+1,t+1),o=a*(v[s]+v[t]);if(!o)ties++;if(o<0)A[t][s]=1;else A[s][t]=1;if((A[s][t]?1:-1)!=a)flip++}if(ties!==3)throw Error("ties");let d=record(A);let enc=(p)=>{let n=0,k=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)n|=A[p[i]][p[j]]<<k++;return n};let key=Math.min(...P.map(enc));let c=enc([0,1,2,3,4,5]);matrices.add(c);type.set(key,(type.get(key)||0)+1);bank.set(d,(bank.get(d)||0)+1);dists[flip]=(dists[flip]||0)+1;let sc=A.map(r=>r.reduce((a,b)=>a+b,0)).join("");let old=sameScore.get(sc);if(old)old.push(q);else sameScore.set(sc,[q])}
console.log({types:[...type.entries()],fingerprints:[...bank.entries()],flip:dists,distinct:matrices.size,distinctNamedScores:sameScore.size});
```

Physical replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;const L=2522520,D=L/7,B=new Set([0,L]);for(let e=1;e<=14;e++)for(let j=0;j<=7*e;j++)B.add(j*L/(7*e));const X=[...B].sort((a,b)=>a-b),S=X.slice(1).map((b,i)=>Array.from({length:14},(_,j)=>Math.floor((j+1)*(b+X[i])/(2*D))%7));
let generic=0,degenerate=0,boards=new Map(),signs=new Map(),missing=[];
function board(q){let v=[...q,...q.slice().reverse().map(x=>-x)],m=0,k=0;for(let s=0;s<6;s++)for(let t=s+1;t<6;t++){let a=(t-s<=3?1:-1)*(v[s]+v[t]);if(a>=0)m|=1<<k;k++;}return m}
for(let m=0;m<1<<14;m++){let ids=[];for(let j=0;j<14;j++)if(m>>j&1)ids.push(j);if(ids.length!==7||ids.reduce((g,j)=>gcd(g,j+1),0)!==1)continue;let runs=[];for(let i=0;i<S.length;i++){let mask=0;for(let j of ids)mask|=1<<S[i][j];let miss=126&~mask;if(miss&&!(miss&(miss-1)))runs.push([X[i],X[i+1],31-Math.clz32(miss)])}for(let w=ids.at(-1)+2;w<=ids.at(-1)+5;w++){let p=Array(7).fill(0);function G(x,j){let y=((x-j*D)%L+L)%L;return y<D?6*y:L-y}for(let [a,b,j] of runs)p[j]+=G(w*b,j)-G(w*a,j);let q=[p[1]-p[6],p[2]-p[5],p[3]-p[4]],abs=q.map(Math.abs);if(abs.includes(0)||new Set(abs).size!==3){degenerate++;continue}generic++;let key=board(q);boards.set(key,(boards.get(key)||0)+1);if(p.slice(1).every(x=>x>0)) signs.set(key,(signs.get(key)||0)+1)}}
console.log({generic,degenerate,boards:boards.size,samePositive:signs.size,distribution:[...boards.entries()].sort((a,b)=>a[0]-b[0]),positive:[...signs.entries()].sort((a,b)=>a[0]-b[0])})
```

The sign gauge's lost minimal coordinate is a concrete information-loss analogy to [named sector mean](https://github.com/eliottcassidy2000/each-problem/commit/216da58e93e8e969dd8dd1c90e1d22e436d22fe2), [exact boundary sector compiler](https://github.com/eliottcassidy2000/each-problem/commit/b598fe9afb7a2c1608bc3ae905c174dcdf1bd3a5), and [two read currencies](https://github.com/eliottcassidy2000/each-problem/commit/30bc7714b1ae8fd0880083b4b2e709bebb5270d8); the peers' named tournament ledgers distinguish full scores from actual path counts. The two colliding fingerprints here show why isomorphism tests are stricter than that scalar ledger. No unrestricted LRC or tournament Hamilton extremality claim.

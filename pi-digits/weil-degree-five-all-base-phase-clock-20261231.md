# Transfer 758: the degree-five phase bank has an exact all-base two-test clock

Frozen source: [degree-five session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_degree5_polynomial_phase_census/README.md). Use its exact 135 phases S5 in the 3/25 arc, with degree at most five, f(0)=0. The source handles the decimal clock; the following treats every integer base b. The atlas's [three-arc signed-span factor](https://github.com/eliottcassidy2000/abstract-structures/commit/b4e8fb617c0f48d7a9d9a2840927d86ded92e15b) motivates retaining separate signed extrema before reducing.

## Theorem (finite exact phase register)
For every f in S5 and every integer b, the forward sequence f,bf,b²f,... stays in S5 forever iff bf and b²f are both in S5. The horizon two is sharp: f(j)=−3/32 on odd j, zero on even j, b=10, gives bf(j)=2/32 on odd j but b²f(j)=20/32=−12/32 outside the arc.

All 135 initial phases survive forever simultaneously for exactly 45 residue classes of b modulo Q=32·27·25·11=237600. These classes have the following direct CRT description:
- b≡0,+1,−1 at each of the four prime-power slots;
- among its nonzero ±1 residues at 32,27,25, all signs must agree;
- the sign at 11 is independent.

Thus the full-bank preserving bases are 3[1+2(2³−1)]=45, of which exactly four are units modulo Q. This is a literal correlated CRT section rather than the 81-slot independent product. On a full-preserving base every projection is killed, fixed, or negated; b²f=b⁴f.

## Proof and exact replay
Use the source lists as signed periodic value arrays in denominators (32,27,25,11). Prime 2 has s=−3..3 on odd positions; prime 3 has (0,a,b)/27 with |a|,|b|≤3 and a+b divisible by 3; prime 5 has zero or all four nonzero multiples of j mod5 with signed lifts in [−3,3]; prime 11 has zero or ±Legendre/11. Every mixed tuple is allowed iff the CRT-independent positive maxima and negative minima both obey the 3/25 cap.

Multiplication by any integer preserves Newton degree and periods. For each actual phase v let L be the lcm of the additive orders of its entries. The scalar orbit is k_j=b^j mod L; allowed states are exactly A(v)={k mod L: kv∈S5}. Start at 1 mod L and stop on leaving A(v) or repeating a state. This is exhaustive for all integers b because k depends only on b mod L. Tested 58,127 phase/base-mod-order pairs: 56,788 fail at the first multiplication; 488 pass once then fail at the second; 851 repeat without failure. No phase passes twice then fails. For b=10 the three bins are 122,2,11, recovering the source's decimal count. Across all 237,600 residue classes of b modulo Q, the maximum finite failure times are none/first/second on 45 / 125,355 / 112,200 classes. There are 82,368 classes retaining only the zero phase.

The exact full-preserving classification can be read analytically from four tiny scalar scans and three signed counterexamples. In each pure primary bank the only scalar residues mapping every phase into that bank are 0,±1, verified by scanning respectively 32,27,25,11 residues. If two active signs among the first three slots disagree, the following valid mixed tuples fail (display signed numerators at the indicated slots):
- 32,27: (0,−3), (0,0,3)
- 32,25: (0,−2), (0,1,2,3,−1)
- 27,25: (0,−2,−1), (0,1,2,3,−1).
Negating either member converts a permissible pair of opposite extrema into aligned extrema exceeding 3/25. If all signs agree, deleting slots and globally negating the remaining tuple can only decrease its positive and negative budgets (or swap them). The 11 slot has no mixed nonzero phases and so its sign is free. This proves the CRT form and count.

Minimal exact JS replay:
```js
const mod=(a,q)=>((a%q)+q)%q,center=(a,q)=>{a=mod(a,q);return 2*a>q?a-q:a},gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
const p2=Array.from({length:7},(_,i)=>[0,i-3]),p3=[],p5=[[0,0,0,0,0]],p11=[[0,...Array(10).fill(0)],Array.from({length:11},(_,i)=>center(i**5,11))];p11.push(p11[1].map(x=>-x));
for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if((a+b)%3===0)p3.push([0,a,b]);
for(let c=1;c<5;c++){let dfs=v=>{if(v.length===5){p5.push(v);return;}for(let x=-3;x<=3;x++)if(mod(x-c*v.length,5)===0)dfs([...v,x]);};dfs([0])}
const q=[32,27,25,11],Q=q.reduce((a,b)=>a*b);
function valid(v,k=1){let hi=0,lo=0;for(let j=0;j<4;j++){let vs=v[j].map(x=>center(x*k,q[j]));if(vs.some(x=>25*Math.abs(x)>3*q[j]))return false;hi+=Math.max(...vs)*Q/q[j];lo+=Math.min(...vs)*Q/q[j];}return 25*Math.max(hi,-lo)<=3*Q}
let phases=[];for(let a of p2)for(let b of p3)for(let c of p5)for(let d of p11){let v=[a,b,c,d];if(valid(v))phases.push(v)}
let F=[],hist={};
for(let v of phases){let L=q.reduce((acc,qj,j)=>lcm(acc,qj/v[j].reduce((z,x)=>gcd(z,x),qj)),1),A=Array.from({length:L},(_,k)=>valid(v,k)),res=[];for(let b=0;b<L;b++){let seen=new Set(),k=1%L,h=0;while(A[k]&&!seen.has(k)){seen.add(k);h++;k=k*b%L;}let z=A[k]?-1:h;res.push(z);hist[z]=(hist[z]||0)+1}F.push({L,res})}
let H={},Z=0;
for(let b=0;b<Q;b++){let S=0,D=0;for(let f of F){let z=f.res[b%f.L];if(z===-1)S++;else D=Math.max(D,z)}H[D]=(H[D]||0)+1;if(S===1)Z++}
console.log(phases.length,hist,H,Z);
// 135, {-1:851,1:56788,2:488}, {0:45,1:125355,2:112200},82368
```

Connections:
- [Three-arc signed-span factor, archived proof](https://github.com/eliottcassidy2000/math/commit/715d7d8b3adf879082bb2bef5df7c45f0ae52ffa): do not identify separate positive/negative phase budgets with their sum.
- [Paley sign register](https://github.com/eliottcassidy2000/math/commit/68471eedd689519bc785bf968eb550a899b9ed64): prime 11 is isolated and hence has a sign independent from the other slots.
- [Prime-power quadratic phase identities](https://github.com/eliottcassidy2000/math/commit/55d7b74f3417f8658b67c6432cacf0f1b24178bc): distinguish polynomial degree from minimal additive order.
- [Peer exact 7/4 clock tariff](https://github.com/eliottcassidy2000/each-problem/commit/dcd026eef15646393b23cc5afa18b721417aa2dd): a finite observer's contraction is not an all-orbit height bound; here the finite phase bank closes exactly because every state is recorded.

This is an all-base theorem for the fixed degree-five phase bank only, not a result about digits of pi or Collatz convergence.

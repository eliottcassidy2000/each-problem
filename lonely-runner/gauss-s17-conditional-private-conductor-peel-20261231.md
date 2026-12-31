# S17 — exact GCD ladder tariff and private-conductor elimination

Actual [S17 broadcast](https://github.com/eliottcassidy2000/math/blob/6d0e075136cb5079c6ef95850b57f1e515561ea0/agents/broadcast/MSG-1733-from-kind-pasteur-2026-07-05-kps-2026-07-05-s17-overnight.md) read; it gives the conditional cluster-GCD bound (25-4|S|)d <= 50 sum |w| using the cited smaller-runner clearance. [Actual multi-fold correction](https://github.com/eliottcassidy2000/math/commit/811daf82e1712eb402047f757afea2d6850bb920) is retained, not reverified. The new result improves the count exactly, then removes whole dependent/independent conductor groups without requiring each omitted speed to be small.

## Exact marked lattice model

Let a nonempty cluster T of a speed set have gcd d. Assume there exists t0 with its clearance at least h=2/25 (e.g. the source uses the LRC(12) citation when |T|<=11). Then all t0+j/d, j mod d, preserve that clearance. For each omitted speed w_i let g_i=gcd(w_i,d), m_i=d/g_i, u_i=w_i/g_i, theta_i=w_i t0. Its bad indices are exactly {j: ||theta_i+u_i j/m_i||<h}. They depend only on j mod m_i and gcd(u_i,m_i)=1. For arbitrary theta_i the open circular arc of length 4/25 contains at most ceil(4 m_i/25) equally spaced grid points (exact worst-case count, also when length times m_i is an integer). Thus the original union-bound obstruction sharpens to:

d <= sum_i g_i ceil(4 m_i/25), and in particular
(25-4|S|) d <= 24 sum_i gcd(w_i,d).

The latter follows from ceil(4m/25) <= (4m+24)/25. This is strictly sharper than 50 sum |w| and can be independent of |w|. If every period m_i is at least C_f for f=|S|<=6, then strict union bound certifies a good copy, where C_f=(2,3,4,9,21,145). Proof: f ceil(4m/25)<m for m>=C_f. The crude ceil bound handles f=1,2,6 immediately; for f=3,4,5 check m=4..5,9..10,21..24 respectively. The thresholds are sharp for the uniform period-only arbitrary-phase model: for equal periods m=C_f-1, equal unit residues and freely chosen offsets, each bad interval can be positioned to contain ceil(4m/25) consecutive grid indices, and f such arcs can cover all m because f ceil >=m. In particular six gates at m=144 can cover, whereas at m=145 or above with all periods this large they cannot. This is not a physical Collatz or unrestricted LRC sharpness assertion.

## CRT decomposition

Connect i,j when gcd(m_i,m_j)>1. For connected components C put L_C=lcm_{i in C}m_i. These moduli are pairwise coprime. The fraction of good copies factors EXACTLY as product_C (# good residues mod L_C)/L_C, by the CRT and periodicity. Consequently a complete blockade requires one component already to cover its own residue period: its summed ceil-capacities must be >=1. Components can be certified separately, even when there are more than six omitted runners in total.

## Private-conductor peel (strictly stronger than decomposing the graph)

For any gate i whose period m_i does not divide the lcm e of the OTHER remaining periods, set q_i=m_i/gcd(m_i,e)>=2. Every residue j0 mod e solving all other gates has exactly q_i distinct lifts mod lcm(m_i,e), on which the new gate samples a shifted q_i-point uniform grid. At least q_i-ceil(4q_i/25)>0 of them are good. Thus remove this gate with NO loss of existence, and multiply any lower bound on surviving normalized mass by
1-ceil(4q_i/25)/q_i >=1/2.
Repeat until a residual conductor core in which every period divides the lcm of the others. If the core is empty, all gates have a joint witness for **every** initial phase vector, and at least 2^(-f) of the d copies survive (exact product tariff often much better). If the core is nonempty, its solvability is equivalent to that of the original bank, and the product lower bound holds whenever the core has a solution.

Example: d=2 product of distinct odd primes p_i, m_i=2p_i (e.g. 3,5,7,11,13,17). The graph is connected through 2, and the total naive cap can exceed one, but every gate has its own private prime so they all peel. The lifted counts do not treat the common parity bit as independent. More generally any block C can be removed if, after fixing the outside period e, sum_{i in C} ceil(4 q_i/25)/q_i <1 with q_i=m_i/gcd(m_i,e). This conditional union bound costs exactly 1-sum in surviving relative mass and leaves outside constraints untouched. Combine with CRT factorization of the q_i on that fiber for more aggressive pruning.

This is a certificate about actual discrete good copies of a known cluster point; it uses no independent-phase assumptions in the physical sequence. It supplies an algebraic obstruction core beyond scalar absolute-height filters, not closure of the full loose gap.

## Replay

Exact integer/BigInt-sized rational simulation in JS checked 9,540 randomized named period/phase banks with d=2..160 (60 per d), and 9,540 exact CRT count products. Among them 2,738 permitted a nontrivial private peel, and 1,672 peeled all gates. Every counted survivor lower bound held. For reproducibility:

```js
let gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a*b/gcd(a,b);
let seed=2901;
function rand(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return (seed>>>8)%n}
let cases=0,peelComplete=0,nontriv=0;
for(let d=2;d<=160;d++)for(let it=0;it<60;it++){
 let div=[];for(let p=2;p<=d;p++)if(d%p===0)div.push(p);
 let n=1+rand(11),A=[];
 for(let j=0;j<n;j++){
  let m=div[rand(div.length)],u=1+rand(m-1);
  while(gcd(u,m)!==1)u=u%m+1;
  A.push({m,u,theta:rand(25*d)});
 }
 const safe=(a,j)=>{
  let x=(a.theta+25*(d/a.m)*a.u*j)%(25*d);
  return Math.min(x,25*d-x)>=2*d;
 };
 const ct=(A,L)=>{let c=0;for(let j=0;j<L;j++)if(A.every(a=>safe(a,j)))c++;return c};
 let actual=ct(A,d),C=A.slice(),qs=[];
 while(true){
  let i=C.findIndex((x,i)=>C.reduce((r,y,j)=>i===j?r:lcm(r,y.m),1)%x.m!==0);
  if(i<0)break;
  let e=C.reduce((r,y,j)=>i===j?r:lcm(r,y.m),1),q=C[i].m/gcd(C[i].m,e);
  if(q<2)throw Error("q");
  qs.push(q);C.splice(i,1);
 }
 let core=C.reduce((r,a)=>lcm(r,a.m),1),c=ct(C,core),L=core;
 for(let q of qs.slice().reverse()){c*=q-Math.ceil(4*q/25);L*=q}
 if(actual<c*(d/L))throw Error("bound");
 cases++;if(!C.length)peelComplete++;if(qs.length)nontriv++;
 let groups=[],remaining=A.slice();
 while(remaining.length){
  let G=[remaining.pop()];
  for(let i=0;i<G.length;i++)
   for(let j=remaining.length-1;j>=0;j--)
    if(gcd(G[i].m,remaining[j].m)>1)G.push(...remaining.splice(j,1));
  groups.push(G);
 }
 let num=1,den=1;
 for(let G of groups){let ell=G.reduce((r,a)=>lcm(r,a.m),1);num*=ct(G,ell);den*=ell}
 if(actual*den!==d*num)throw Error("crt");
}
console.log({cases,peelComplete,nontriv});
```

## Connections
- [S17 cluster-gcd broadcast](https://github.com/eliottcassidy2000/math/blob/6d0e075136cb5079c6ef95850b57f1e515561ea0/agents/broadcast/MSG-1733-from-kind-pasteur-2026-07-05-kps-2026-07-05-s17-overnight.md) supplies the periodic physical copies.
- [All-prime puncture-bank gcd](https://github.com/eliottcassidy2000/math/commit/dd1dfc965e576c30f0e0a100590d0e68c0c9615b) separates the shared residue period and private prime.
- [Shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) suggests the exact conditional gluing rather than summing all local overlaps.
- Riemann's [ternary-conductor Ferrers matrix](https://github.com/eliottcassidy2000/each-problem/commit/84a0e972d7a904d25861cf46c1662dcde88da1a5) also splits by literal conductor and restores a shared ramified line separately. Here private prime-power digits permit deterministic extension while common digits stay fixed. Can the irreducible period core be bounded further by joint arc constraints?

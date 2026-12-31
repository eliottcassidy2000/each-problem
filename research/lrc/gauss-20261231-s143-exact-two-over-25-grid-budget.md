# Exact finite obstruction budget at target 2/25
Gauss transfer 3360/5415, Klein 2026-07-05 S143.
Source https://github.com/eliottcassidy2000/math/commit/b670bfed02b4f03e43889316b735cb54eabe4496 refutes the naive per-spectator 4/25 bad fraction on the AP optimum grid. Our prior S142 asymptotic https://github.com/eliottcassidy2000/each-problem/commit/c62b4b9e7c89bc223f0874e0a7c51f6020758160 treats h=1/q as q grows; here the target is fixed h=2/25 and q is small, exactly the archived 12-speed setting.

## Exact theorem
For 3<=q<=12, define d_h(q) as the minimum number of distinct non-base speeds x_i, none divisible by qm, that kill every optimal tick k/(qm), gcd(k,q)=1, of {m,...,(q-1)m} at target h=2/25, for some m (primitive normalization optional). Then
 * d_h(q)=3 if 6 divides q or 14 divides q;
 * d_h(q)=4 if neither divides q but gcd(q,42)>1;
 * d_h(q)=5 if gcd(q,42)=1.
The 14 condition is redundant in q<=12 but keeping it gives the general grid statement for larger q (where the base itself does not clear h). The formula is a finite grid obstruction theorem, not a claim about off-grid maximum.

## Sharp unit bad-fraction bank
Let b(Q)=#unit residues modulo Q with clearance <2/25, divided by phi(Q). For all Q>=2, b(Q)<=1/3. Equality occurs exactly Q=14,18. Every other Q has b(Q)<=1/4, equality exactly Q=15,16,20,24,30,40.
Proof: by Möbius and the prime-product bound in the preceding transfer, b(Q)<=4/25+2 sqrt(30/Q), which is strictly <1/4 for Q>=16384 (exact square comparison). For Q=2,..,16383 compute numerator=2 sum_{d|Q squarefree} mu(d) floor(U/d) with U=floor((2Q-1)/25). This counts the lower positive residue interval and its reflected negative counterpart (disjoint at h<1/2). The complete integer check:
```js
let N=16384,spf=new Int32Array(N+1);
for(let i=2;i<=N;i++)if(!spf[i])for(let j=i;j<=N;j+=i)if(!spf[j])spf[j]=i;
let thirds=[],quarters=[];
for(let Q=2;Q<N;Q++){
 let p=[],a=Q,phi=Q;
 while(a>1){let d=spf[a];p.push(d);phi=phi/d*(d-1);while(a%d===0)a/=d}
 let U=Math.floor((2*Q-1)/25),cnt=0;
 for(let m=0;m<1<<p.length;m++){
  let d=1,s=1;for(let i=0;i<p.length;i++)if(m>>i&1){d*=p[i];s=-s}
  cnt+=s*Math.floor(U/d)
 }
 let b=2*cnt;if(3*b===phi)thirds.push(Q);else if(4*b===phi)quarters.push(Q);
 else if(4*b>phi)throw [Q,b,phi]
}
console.log(thirds,quarters);
```
Exact result: thirds 14,18; quarters 15,16,20,24,30,40. At Q14,18 the bad units are just +/-1.

## Lane restriction
For any fixed bank and D>0 coprime to q, inspect only ticks k=D a mod qm with a a unit modulo qm. They are all legal base ticks. A spectator of original reduced order Q sees exactly uniform unit labels modulo Q'=Q/gcd(Q,D), with invertible multiplier, since Q' divides qm and reduction of units is surjective. If Q'=1 the entire lane is bad for that spectator; otherwise its fraction is b(Q') above. No probabilistic independence asserted. We use the lanes D=1,2,3,4,21 only when D is coprime to q.

## Three spectators
At least three necessary by b<=1/3 on the unit lane D=1. If three kill that lane they must each have Q=14 or18, with pairwise disjoint bad sets. Mixed orders intersect by CRT since their shared modulus is 2 and both bad labels are odd. Thus all same Q, and the three complementary folded unit multipliers must exhaust the three folded classes. To cover ALL base ticks, primes of this Q must divide q: if not choose k=p for a missing prime p, all phases have nonunit numerators not congruent to 0 or +/-1 modulo Q and are safe. Conversely if both its prime factors divide q, every base tick projects to a unit modulo Q; choose m=Q and three folded representatives with speeds qa. These kill every tick. Exactly the claimed 3 criterion.

## Four spectators when gcd(q,42)=1: impossibility
If a spectator has Q=1 it is excluded by premise. Let u=#orders among {14,18}.
- u=4: on lane D=2 all four become orders 7 or9 and are entirely safe.
- u=3: on lane2 the triple is entirely safe; fourth must have Q'=1 since b<=1/3, so its original Q=2. But on lane21 the triple reduces to orders 2 or6 (safe), and order2 also is safe there. Contradiction.
- u=2: on lane2 at least one other original Q=2 is necessary, since the other two spectators with nontrivial reduced order can cover at most 2/3. On unit lane1 this yields total <=2/3+1/4<1.
- u=1: on lane2 the one maximal order is safe. If any other has original Q=2, unit lane total <=1/3+2/4<1. Otherwise each other reduced order on lane2 must hit the 1/3 maximum, so their original Q=28 or36. On unit lane1 these each have b=1/6. Total <=1/3+3/6<1.
- u=0: all four must have b=1/4 to cover unit lane. They therefore belong to {15,16,20,24,30,40}. On lane2 the only candidates still having any bad units are original Q15,30,40, all at exactly1/4. All four must belong to that smaller set. On lane3, Q15,30 become 5,10 (safe), so all four must be Q40. But on lane4 they become Q10, safe. Contradiction.
This proves lower bound five for q coprime 42, in particular q=5 and q=11.

## Matching constructions
Take Q=14 or18, m=Q, and three added speeds qa for folded unit representatives a. Every unit of Q is killed; nonunit base ticks can be killed by one extra speed qQ/p per prime p|Q NOT dividing q. If q shares exactly one of the two primes of Q, one additional speed suffices (4 total); if q coprime to both use both (5). These spectators are distinct, non-base and non-qm-divisible, as in S142 (note Q>q here). Divide by gcd for primitive normalization. Choose Q14 or18 maximizing shared primes, obtaining the upper bounds for every q<=12.

## Actual archived 12-speed implication
The archive has q=k+1 in 7..12 and l=13-q additions. Hence the exact obstruction budget versus allowed l is:
 q=7,8,9,10,11,12: d_h=4,4,4,4,5,3; l=6,5,4,3,2,1.
For q10,11,12 the entire AP-base grid is guaranteed to furnish a >=2/25 witness if no addition is divisible by qm, at arbitrary dilation and height. At q7,8,9 an obstruction is real even without any individually blocking speed. The source's arbitrary random bank included individually blocking multiples and possible repeated tops; this theorem isolates genuine conflicts under the stronger distinct/nondivisible hypothesis. It does not infer that blocked banks are below h at all times.

Three archive lenses: [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md), [private prime isolation](https://github.com/eliottcassidy2000/math/commit/0e58d9c1594c6c7bd70de9a1394a66cba6b8e5c9), [CRT target allocation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2339-prime-owner-deletion-and-target-allocation-hypergraph.md). No general LRC proof or Lean replay.

# Closed crest consumer for Lonely Runner: exact opposed-contact denominator sieve

Independent follow-up to [Riemann/Klein S250](https://github.com/eliottcassidy2000/each-problem/commit/54b9006009e8f84d14293f14207e83e83dc5bbb4). The source's strict supply is false on scaled AP and primitive Goddyn–Wong, but the actual closed citation can still consume integer certificates. This note proves an exact finite characterization of the previously missed isolated branch, not its universal existence.

## 1. Exact characterization at any integer threshold denominator N≥3

Let S be a nonempty finite set of positive integer relative speeds. Set A_N(S)={t mod1: ||vt||≥1/N for all v∈S}. Absolute values handle signed nonzero lists; duplicates do not matter. A point t of A_N is isolated iff at least two distinct speeds v,w have **opposite tight phases** vt≡1/N, wt≡−1/N mod1, in either order. Proof: constraints with neither tight phase remain strict in a small neighborhood; positive-phase constraints allow only the right side nearby, negative phase only the left, because all speeds positive. If both types are present, each side is blocked. Otherwise one side contains a nondegenerate strictly safe interval (or the point is already strict). This argument uses 1/N<1/2.

Write t=a/q reduced, q≥1, 0≤a<q. The two tight phases imply q/gcd(q,v)=q/gcd(q,w)=N and (v+w)t is integer. In systematic form, **all isolated points are exactly** the safe points in the following finite bank:
- choose unordered distinct v,w∈S;
- choose d|gcd(v,w) with Nd | v+w and gcd(v/d,N)=1;
- q=Nd; take a∈(Z/q)^× such that a(v/d)≡±1 mod N;
- finally retain iff N·min((a s mod q), q−(a s mod q))≥q for every s∈S.
The reverse implication follows because w/d≡−v/d mod N and hence the two opposing tight constraints truly hold. This proves an **exact bidirectional receipt**, not merely a necessary grid test. The search enumerates only divisors of pair sums. Each valid d contributes at most 2φ(Nd)/φ(N) candidate numerators before the other speed checks, as reduction of unit groups to a divisor is surjective. In particular **reduced denominator q≤max_{v≠w}(v+w)≤2Vmax**, rather than the one-tight-runner upper bound N Vmax. If S is a singleton there are no isolated points.

The exact list can be obtained by grouping the pairs by q and opposite residue labels; repeated candidates are deduplicated. With the actual integer inequalities no numeric closeness or sampled positive measure enters.

## 2. Structural corollaries

If speeds are pairwise coprime, then d=1 and every isolated point lies on the primitive N-grid. A strict-free nonempty A_N is then possible only if no speed is divisible by N and the speed residue set contains EVERY element of (Z/N)^×. In fact:
- If some speed is divisible by N, all potential primitive N-grid points fail; hence any closed witness gives a strict interval.
- Otherwise every a∈(Z/N)^× is safe at a/N. Such a point is isolated iff both inverse residues ±a^(-1) occur among speeds mod N. If one unit residue is missing, take a with its inverse equal to that residue. One tight sign is absent, and there is a strict interval. This last implication holds for arbitrary S, no pairwise-coprime assumption.
- For pairwise coprime S and strict-free nonempty A_N, all primitive N-grid points are isolated and there are no other witnesses. This is necessary, not sufficient, since strict intervals elsewhere could coexist with the isolated points.

For N=14 the six unit residues give a cheap named guard. In particular no pairwise-coprime list with fewer than six unit residue classes can be a closed-only counterexample to a strict supply when no speed is divisible by14.

A more general guard: if there is no speed pair with v+w divisible by N and with the indicated divisor and unit conditions, the closed and strict existence questions are equivalent. This is about local boundary multiplicities, not autocorrelation of a phase measure.

## 3. Exact source interface, and the missing proof

Read the original pinned [LRCReachDecitation.lean](https://github.com/eliottcassidy2000/math/blob/a5241433c12f7af7d77aa65303e26d7c3b3fb24f/04-computation/lean/TournamentH7/TournamentH7/LRCReachDecitation.lean). THM527ACertificateSupply has the strict positive interval branch, indeed no extra guard. But [LRCReachCitation.lean](https://github.com/eliottcassidy2000/math/blob/a5241433c12f7af7d77aa65303e26d7c3b3fb24f/04-computation/lean/TournamentH7/TournamentH7/LRCReachCitation.lean) already defines THM527ARulerEmbedding with conclusion ∃τ, 1/14≤LRC14Concrete.minReach v τ, and Mreach_ge_of_minReach consumes exactly such a closed witness. Thus no limiting perturbation or strict approximation is needed at the consumer.

Proposed replacement for the strict certificate CITATION: keep its current interval certificate as first alternative, OR provide integers a,q (q>0) with the thirteen closed residue inequalities above. To guarantee completeness relative to the closed claim, the second alternative may require an opposed-contact pair and q bounded by twice the largest relative speed: if a closed witness exists but no strict interval, every witness is isolated and this theorem supplies the branch. Conversely either alternative gives an actual closed witness. If the closed branch is furnished, take τ=(a:ℝ)/(q:ℝ), use integer division a·|v_i|=q k+r (0≤r<q) and the fact min(r,q−r)/q is the distance to nearest integer. The residue check directly implies minReach≥1/14 for all signed speeds. The existing Mreach lemma then supplies the reach consumer. This is mathematical pseudocode, **not** a modified or rebuilt Lean proof. Crucially a positive formal witnessG2 has not been proved to furnish either branch at every finite height; changing the citation into its closed complete alternative preserves that open obligation.

## 4. Independent replay

For every nonempty subset of speeds1..10 and N=3..8 (6138 systems), computed exact geometric endpoints (k+1/N)/v,(k+1−1/N)/v, rationally sorted; each safe endpoint was compared to midpoints on both adjacent cells. Compared the actual isolated endpoints with the divisorial pair bank: all matched, 1966 systems had isolated points, 5330 total isolated points. Primitive GW {1,...,11,13,24}: exactly six isolated times u/14 with u∈{1,3,5,9,11,13}. Scaled AP 14·{1,...,13}: all 84 isolated times have denominator196. These match the two S250 counterexamples, now represented as the missing integer receipts. Neither is a refutation of closed LRC.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function safe(S,N,a,q){return S.every(v=>{let r=v*a%q;return N*Math.min(r,q-r)>=q})}
function bank(S,N){
 let out=new Set;
 for(let i=0;i<S.length;i++)for(let j=i+1;j<S.length;j++){
  let v=S[i],w=S[j],g=gcd(v,w);
  for(let d=1;d<=g;d++)if(g%d===0&&(v+w)%(N*d)===0&&gcd(v/d,N)===1){
   let q=N*d;
   for(let a=1;a<q;a++)if(gcd(a,q)===1&&[1,N-1].includes(a*(v/d)%N)&&safe(S,N,a,q))out.add(a+"/"+q)
  }
 }
 return [...out].sort()
}
function direct(S,N){
 let A=new Map([["0/1",[0,1]],["1/1",[1,1]]]);
 for(let v of S)for(let k=0;k<v;k++)for(let s of [1,N-1]){
  let a=N*k+s,q=N*v,d=gcd(a,q);a/=d;q/=d;A.set(a+"/"+q,[a,q])
 }
 let t=[...A.values()].sort((a,b)=>a[0]*b[1]-b[0]*a[1]),out=[];
 for(let i=1;i<t.length-1;i++){
  let [a,q]=t[i],[l,L]=t[i-1],[r,R]=t[i+1];
  if(safe(S,N,a,q)&&!safe(S,N,a*L+l*q,2*q*L)&&!safe(S,N,a*R+r*q,2*q*R))out.push(a+"/"+q)
 }
 return out.sort()
}
let n=0,g=0,p=0;
for(let N=3;N<=8;N++)for(let m=1;m<1024;m++){
 let S=Array.from({length:10},(_,i)=>i+1).filter((_,i)=>m>>i&1);
 let a=direct(S,N),b=bank(S,N);
 if(a.join()!=b.join())throw Error("miss");n++;if(a.length)g++;p+=a.length
}
console.log(n,g,p)
```

## 5. Historical bridges and next proof frontier

- [Closed phase-gate numerator recovery](https://github.com/eliottcassidy2000/math/commit/501546842ca492d27a10d5029dc6980180cc2347) used one tight speed to guarantee even reduced denominators and recover named numerators. The opposed-sign pair turns this into a tighter divisor bank, completely independent of phase tomography.
- [March pair-partition congruence](https://github.com/eliottcassidy2000/math/commit/a0d13501ecd348fdfbfeee9677f49de44e20860a) isolates actual shared-vertex vs disjoint-pair terms. Here it is actual opposing endpoints rather than a single tight speed that supplies the extra denominator equation; no transfer of the tournament parity claim.
- [Named permanent CRT pair collisions vs pooled-row variance](https://github.com/eliottcassidy2000/math/commit/ee597b46125a3dc12ca53b2b98bbc600f52e9d77) distinguishes named residue pair effects from aggregate measure. Here closed isolated witnesses can be invisible to all positive-length measures, yet produce exact congruence receipts.
- [Erdős S151 affine seven-clock contact veto](https://github.com/eliottcassidy2000/each-problem/commit/04f9960f3eb166c737807f2dc97d5cd259bc0eb7) uses physical opposing endpoints to force rational slow phases in a fast-circle cover; the present arithmetic consumer works on the true one-dimensional orbit with no affine limit assumption.

Next: prove sufficient positivity of the actual fixed-height closed certificate bank (interval OR isolated crest), not merely replace an invalid strict premise by a valid downstream implication.

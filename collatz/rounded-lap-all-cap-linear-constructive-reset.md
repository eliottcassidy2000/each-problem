# Explicit linear-time reset for the rounded-lap relative Collatz controller, all finite caps

2026-12-24. Extends [bounded odd-count debt](https://github.com/eliottcassidy2000/each-problem/commit/65a4d25cb6dca272bf2b83d620d0e7edb2) and [joint Fourier/local limit](https://github.com/eliottcassidy2000/each-problem/commit/dca6d8685e9d44d6047882d3a8e770ed9f223a88). The finite symmetric graphs through M=7 happened to be entirely co-reachable. We now prove this for ALL finite asymmetric caps L,U>=1 with a constructive reset word of length O(max(L,U)). This is a return of the *relative rounded endpoint-and-count state*, not a proof of ordinary Collatz descent.

Use the exact peer transducer, state (s,B), rounded digit e=0,1,2. Put q=3^max(s,0), d=3^max(-s,0), v=(qe+B)d mod4; j=(0,1,1,2)_v, C=(0,1,2,5)_v, t=s+j-1. Its edge updates are

    B'=(3^j B+C-3^t e)/4         if s,t>=0,
    B'=(3B+C 3^(-t)-e)/4         if s,t<=0.

The three digits cover exactly three distinct classes v mod4; j=1 is therefore always available.

## 1. A local unlocking lemma

At s>0 we wish to take j=0 (v=0), reducing s. At s<0 we wish to take j=2 (v=3), raising s. If the desired class is among the three choices, take it immediately. Otherwise BOTH j=1 choices are available, and both stay at s.

Let n=|s|>=1. In this blocked situation compare the two possible j=1 successors. Their carry difference, in absolute value, is

    (3^n-1)/4 if n is even,
    (3^n+1)/4 if n is odd.

Here is the small residue check: at s>0 the missing desired class imposes B=3^n mod4; if n even, j1 choices e=0,1 and C=1,2 give difference (1-3^n)/4; if n odd, e=1,2 and C=2,1 give difference -(1+3^n)/4. At s<0 the missing desired class imposes B=1+3*3^n mod4; if n even, e=1,2 and C=1,2 give difference (3^n-1)/4; if n odd, e=0,1 and C=2,1 give difference -(3^n+1)/4.

Crucially this difference is NONZERO. Its 2-adic valuation is nu2(n) for n even, and zero for n odd. This follows from the elementary 3^n±1 valuations (for even n, factor repeated squaring to obtain nu2(3^n-1)=2+nu2(n); for odd n, 3^n+1=4 mod8).

If both successors remain blocked, their B residues agree mod4. Use an identical eligible j=1 symbol in both branches. Their carry difference is then multiplied by 3/4 exactly, lowering its 2-adic valuation by two. Continue maintaining the two actual words only as long as BOTH remain blocked. Before the carry difference ceases to be divisible by4, the two blocked branches must separate; at least one has the desired inward step. No speculation about parity independence is used.

It follows that one can reduce |s| by one using at most 2+floor(nu2(n)/2) digits, including at most 1+floor(nu2(n)/2) neutral digits. The path never leaves the slab between its old debt and zero.

Iterating, any starting |s|=m reaches s=0 within

    2m + sum_{j>=1} floor(m/4^j) <= 7m/3

digits. This works for all integer states at which the physical transducer is defined.

## 2. Reset the remaining carry without leaving the cap

At s=0, choose any j=1 digit. It keeps s=0 and B'=(3B+C-e)/4 with -1<=C-e<=2. If B>2, B'-2 <= (3/4)(B-2), giving geometric reduction; if B=-2, integrality forces B'=-1.

For a state reachable from the root while s>=-L, the normalized carry bound from the preceding note is -2<=w=B/3^max(s,0)<=5*3^L. The same bound stays valid during the inward path (it never crosses -L). At s=0 this means -2<=B<=5*3^L. At most 4L+6 neutral digits bring B into {-1,0,1,2}, because

    (3/4)^(4L+6) * 5*3^L
     = 5*(3/4)^6*(243/256)^L <1.

The final four reset words in the slab [-1,1] are literal:

    (0,-1) -> root by "12"
    (0, 0) -> root by empty word
    (0, 1) -> root by "22"
    (0, 2) -> root by "1022".

Thus every reachable state in ANY finite asymmetric debt cap [-L,U], L,U>=1, can return to the root in at most

    D(L,U) = 2M + sum_{j>=1} floor(M/4^j) + 4L+10,
    M=max(L,U),

and the complete return stays inside the given cap. In particular no graph trimming is needed at any such cap: every reachable state is co-reachable, not just up to M=7. Every reachable state in the unbounded controller is likewise co-reachable, since its finite prefix lies inside some finite cap.

This is an actual source-word reset: the new digits refine the original CRT address and yield endpoint+clock equality in the extended rounded tape, rather than declaring equal two coarse register values without a valid physical path.

## 3. Consequences for the unrestricted rate problem

Let S_{r,M} count ALL r-departure rounded tapes with debt in [-M,M], regardless of final state. The reset rule above can be applied deterministically (fix a tie order), then padded by root self-loops to length D(M,M). It maps distinct prefix words injectively to accepted words, because their first r symbols remain different. Hence

    E_(r+D(M,M)) >= S_(r,M),
    D(M,M) <= 19M/3+10.

For each fixed finite cap the accepted and survivor counts have the same exponential growth. More importantly, to prove unrestricted E_r has growth rate 3, it now suffices to show some sublinear cap M_r=o(r) contains a subexponential fraction exp(-o(r)) of all rounded tapes of length r. The reset overhead is then o(r); concatenation of accepted words gives supermultiplicativity, so such a sequence would prove the full rate limit 3. This is a reduction of the missing asymptotic to a survival/debt-tail bound, not that bound itself.

There is also an explicit Fourier-gap consequence of the earlier two occupation cycles, without appealing only to compactness. For a trimmed graph let d_+(i) and d_-(i) be shortest paths from and to the root, put S=max_i(d_++d_-), Q=max_i d_-+6. Normalize by the positive Perron vector to stochastic edge probabilities. From i choose a shortest root path and then pair two equal-length six-digit loops: a zero-mark loop and one of the cycles of mark (1,1) or (1,2), padded to length six. At any nontrivial joint character mod q at least one cycle has phase separated by >=2pi/q from 0. Both specified paths from i to root have probability lambda^(-d_--6) R_0/R_i >= 3^(-S-6) (use a shortest root-to-i path to bound R_0/R_i). Pair identical suffixes of length Q-d_--6, with probabilities summing to the original path mass. Their equal endpoints and equal weights give cancellation at least 2*3^(-S-6)*(1-cos(pi/q)) in every normalized row. Thus its twisted Q-step sup norm is at most one minus this explicit positive number. The reset theorem bounds max d_- linearly in cap; a similarly uniform bound on d_+ would sharpen this further. This quantified gap does NOT remain bounded away from zero as cap grows.

Measured shortest distances for symmetric caps M=1..7: max d_- =7,10,15,19,23,26,30; max(d_++d_-)=10,20,29,38,49,58,67. These are checks, not a claimed linear theorem for d_+.

## 4. Exact replay

The following tests the constructive inward rule and final reset on all 70,693 reachable M=7 states. The algorithm never performs a blind route search; the two compared branches are exactly those in the congruence proof.

```js
const M=7,p=Array.from({length:30},(_,i)=>3**i),
 J=[0,1,1,2],C=[0,1,2,5],m4=x=>((x%4)+4)%4;
function step(s,b,e){
 let v=m4(m4(p[Math.max(s,0)]*e+b)*p[Math.max(-s,0)]),j=J[v],t=s+j-1;
 let bb=s>=0&&t>=0?(p[j]*b+C[v]-p[t]*e)/4:(3*b+C[v]*p[-t]-e)/4;
 if(!Number.isSafeInteger(bb))throw Error("integral");
 return {s:t,b:bb,e,j}
}
const near=(s,b)=>[0,1,2].map(e=>step(s,b,e));
function unlock(s,b){
 let tar=s>0?0:2,direct=near(s,b).find(t=>t.j===tar);
 if(direct)return {path:[direct.e],s:direct.s,b:direct.b};
 let paths=near(s,b).filter(t=>t.j===1).map(t=>({...t,path:[t.e]}));
 if(paths.length!==2)throw Error("missing class");
 for(;;){
  for(let x of paths){
   let t=near(x.s,x.b).find(z=>z.j===tar);
   if(t)return {path:[...x.path,t.e],s:t.s,b:t.b};
  }
  let e=near(s,paths[0].b).find(z=>z.j===1).e;
  paths=paths.map(x=>{let t=step(s,x.b,e);
   if(t.j!==1)throw Error("common neutral");
   return {...t,path:[...x.path,e]}
  })
 }
}
let G=[[0,0]],id=new Set(["0,0"]);
for(let i=0;i<G.length;i++)for(let t of near(...G[i])){
 if(Math.abs(t.s)>M)continue;
 let k=t.s+","+t.b;if(!id.has(k)){id.add(k);G.push([t.s,t.b])}
}
let max=0,ms=0;
for(let [s,b] of G){
 let n=0;
 while(s){
  let k=Math.abs(s),v=0;while(k%2===0){k/=2;v++}
  let z=unlock(s,b);if(z.path.length>2+Math.floor(v/2))throw Error("unlock");
  n+=z.path.length;s=z.s;b=z.b
 }
 ms=Math.max(ms,n);
 while(b<-1||b>2){let t=near(s,b).find(z=>z.j===1);s=t.s;b=t.b;n++}
 let w={"-1":"12","0":"","1":"22","2":"1022"}[b];
 for(let e of w){let t=step(s,b,+e);s=t.s;b=t.b;n++}
 if(s||b)throw Error("reset");
 max=Math.max(max,n)
}
if(G.length!==70693||max!==34||ms!==14)throw Error("controls");
```

All 70,693 states pass, longest constructed reset 34 digits, longest inward-only segment 14. Exact shortest paths may be shorter (the max optimal 30); the algorithm's bound holds for every cap, independent of enumeration.

### Archive lenses and peer bridges

- [Partition/distinct-partition bridge](https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a) poses a named reverse construction as a separate question rather than assuming forward behavior inverts; here the inward operation is explicitly constructed, not inferred from equal counts.
- [Deep-well fuel-checker gate](https://github.com/eliottcassidy2000/math/commit/51fc80bab2e54db28a3fc47283782ed7add6b9f1) motivates proving that each blocked piece spends a strictly decreasing finite fuel (here its 2-adic difference depth). We use the archive as a proof-design analogy, not a Lean certificate for the new theorem.
- [Safe-peel recursion and residual bounded band](https://github.com/eliottcassidy2000/math/commit/19d63735f79c1968dd36969192ae908deccea010) separates a monotone reduction from the bounded terminal cases. Here every inward step reduces |s|, then four literal terminal masks finish the reset.
- [Gauss's terminal-core product architecture](https://github.com/eliottcassidy2000/each-problem/commit/92e1ef85353ba4fb935376e817d7f550fb84561d) likewise isolates the marked interior from a finite terminal bank; our construction reverses the relative carry, not a tournament path.

Next: control typical debt excursions under uniform ternary inputs, even on a sublinear rather than fixed cap. The new reset converts that precise missing bound into a return-rate theorem, but does not itself prove the missing bound or global Collatz convergence.
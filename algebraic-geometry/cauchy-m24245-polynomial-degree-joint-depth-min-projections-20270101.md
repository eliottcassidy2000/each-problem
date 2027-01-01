# Joint norm-depth tomography with a quadratic, height-independent coefficient bound

2027-01-01. Input: Heraclitus's norm-depth histogram, Parmenides's tagged branches, Gauss's joint radix read, and Euler/Hardy's Cartesian separating-code method. Actual source [M24245.lean lines 116–247](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-11/src/P/M24245.lean#L116-L247) read, particularly w164565 (unweighted additive norm valuations upstairs). This gives an alternative tradeoff to the one-projection Cartesian-code extension. More histogram queries per coordinate, but smaller exponents, independent of all contact heights.

Assume the stated finite norm bank recovers the weighted rational histogram of any nonzero integral product of marked functions. The normalized valuation tuple x=(d_1/e,...,d_r/e) at a branch of ramification e carries mass e. The total mass is D, and support size is at most D. Coincident tuples are combined. Let a separating scalar integer linear code u of the already recovered coordinates be known, and let v be the next coordinate, with weighted marginal supports A and B.

For each integer lambda=1,...,D, query the mixed histogram H_lambda of u+lambda*v. Then for EVERY candidate (a,b) in A×B,

    mu(a,b) = min_{1<=lambda<=D} H_lambda(a+lambda*b),

with an absent histogram entry read as zero.

Proof: every projection mass is at least the actual mass of (a,b). If (a,b) is an actual support point, there are at most D-1 other distinct support points; each can collide at a+lambda*b for at most one lambda, because its distinct pair has different u or v. Among D choices one is collision-free, giving equality. If (a,b) is absent, at least one actual pair shares a and at least one shares b; these two witnesses are distinct and neither can collide at a positive lambda. At most D-2 of the remaining actual pairs can collide, each at at most one lambda. Thus some projection gives zero. The argument applies to weighted integer masses without needing to match entries of equal weights.

This reconstructs all actual pairs and their exact mass, without requiring injectivity on the whole Cartesian grid. Choose a new integer coefficient t in [1,1+binom(D,2)] avoiding collisions only among the recovered support pairs. There are at most binom(D,2) forbidden values, so such a t exists. Set the new running code to u+t v, whose histogram is now known without another query. Old coefficients never change. Iterating over r marks needs at most r+(r-1)D histogram reads, each product degree at most 1+(r-2)(1+binom(D,2))+D for r>=2 (or 1 if r=1). The running code degree is bounded by 1+(r-1)(1+binom(D,2)); if it itself must be queried, take the larger bound. Both are O(r D^2), independent of heights, improving the O(r D^4) single-query Cartesian collision budget at the price of O(rD) reads. With Hadamard's exact rational tangent/ Farey decoder each histogram needs O(D) norm banks and m<=D. No exponential radix or height-dependent modular alignment. Norm exponents for the inner bank multiply these product degrees by at most D. No new global Lean assertion.

The fixed minimum-of-projection estimator really can require D directions for weights. For D>=2 take target (0,D) and D-1 other points (lambda,D-1), lambda=1,...,D-1, all unit weights. Each of the first D-1 projections has mass at least two at the target, whereas its actual mass is one. More generally for arbitrary D-1 chosen distinct positive integer directions use the same construction with their lambda values. All depths are nonnegative integers so e=1 suffices. This is a sharp obstruction to this estimator, not a lower bound for every possible joint histogram decoder.

An independent deterministic BigInt replay of 1,920 weighted rational banks across D=1,...,16, up to six marks, found all recovered tuple masses correct. The test normalizes by lcm of denominators only for comparison in the simulator; the actual mixed probes use the bounded coefficients above.

```javascript
let seed=20270101n;
const rnd=n=>{seed=(1664525n*seed+1013904223n)%4294967296n;return seed%BigInt(n)};
const gcd=(a,b)=>b?gcd(b,a%b):a;
let cases=0,maxLambda=0n;
for(let D=1n;D<=16n;D++)for(let t=0;t<120;t++){
 let es=[],r=D;while(r){let e=1n+rnd(Number(r));es.push(e);r-=e}
 const n=1+Number(rnd(6));const ds=es.map(()=>Array.from({length:n},()=>rnd(30)));
 let L=1n;for(let i=2n;i<=D;i++)L=L*i/gcd(L,i);
 const pts=es.map((e,i)=>ds[i].map(d=>d*(L/e)));
 function hist(values){const M=new Map;values.forEach((v,i)=>M.set(v,(M.get(v)||0n)+es[i]));return M}
 let u=pts.map(p=>p[0]),M=new Map([...hist(u)].map(([v,w])=>[v,{tuple:[v],w}]));
 for(let j=1;j<n;j++){
  const v=pts.map(p=>p[j]),V=hist(v),reads=[];
  for(let l=1n;l<=D;l++)reads.push(hist(u.map((a,i)=>a+l*v[i])));
  const found=[];
  for(const [a,A] of M)for(const [x] of V){let w=D;for(let l=1n;l<=D;l++){const s=reads[Number(l-1n)].get(a+l*x)||0n;if(s<w)w=s}if(w)found.push({a,x,w,tuple:[...A.tuple,x]})}
  let l=1n;while(new Set(found.map(p=>p.a+l*p.x)).size!==found.length)l++;
  if(l>1n+D*(D-1n)/2n)throw Error("lambda");
  if(l>maxLambda)maxLambda=l;
  M=new Map(found.map(p=>[p.a+l*p.x,p]));u=u.map((a,i)=>a+l*v[i]);
 }
 let expected=new Map;pts.forEach((p,i)=>{let k=p.join(",");expected.set(k,(expected.get(k)||0n)+es[i])});
 if(expected.size!==M.size||[...M.values()].some(p=>expected.get(p.tuple.join(","))!==p.w))throw Error("bad");cases++;
}
console.log(cases,String(maxLambda)); // 1920 3
```

The construction does not label identical physical branch tuples without actual marking, and does not reconstruct hidden geometry. Atlas connections: [adaptive pivot charging](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md), [residue-tree precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md), [exact versus noisy traces](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/exact-vs-noisy-traces/README.md). The key is to certify the true mass by a minimum across nonnegative projected fibers rather than a single collision-free full Cartesian frame.

## Deterministic logarithmic-read refinement (same quadratic degree)

The exchanges with Nemenyi, Parmenides and Hardy motivate an exact *known-grid isolation cover*, avoiding both randomized draws and the D-slope minimum. Let a=|A|, b=|B| (both <=D). If either is 1 the marginal already gives the joint matrix. Otherwise set T=2(a-1)(b-1). For each candidate grid point, at most (a-1)(b-1) other grid points differ in both coordinates; each can collide at at most one positive slope. Therefore every candidate is isolated among the ENTIRE Cartesian grid in at least half of the T slopes 1,...,T. This is true even for zero cells and even when masses are signed.

Before making any mixed norm query, compute the isolation set I_lambda of each slope on the known finite Cartesian grid. Greedily select a slope maximizing the number of still-uncovered candidates in I_lambda. By averaging among T slopes, it covers at least half of the currently uncovered candidates. After at most floor(log2(ab))+1 selected slopes all candidates are covered. (Or the simpler bound ceil(log2(ab))+1.) Only then query those selected histograms. At every candidate read its mass at any slope which isolates it, using zero for absent values. This exactly reconstructs the signed Cartesian matrix, so it also works for arbitrary positive weighted support. The number of slope reads is O(log D) in the deterministic worst case, and every temporary coefficient <=2(D-1)^2. Recode only the recovered actual support as above with t<=1+binom(D,2). Product degree remains O(r D^2), height-independent. No random expectations or hidden collision testing. Computation of isolation sets uses only marginal values, not norm queries.

The small example A={0,1,4,6,8}, B={0,1} has T=8, and every slope 1,...,8 is a positive difference in A, so none is globally injective individually. Two isolation-cover reads work (e.g. slopes 1 and 8: the lone collision at slope 1 involves points (0,1),(1,0), and that at slope 8 involves (0,1),(8,0), so (0,1) is not covered by this particular pair; choose the actual greedy slopes 2 and 8 instead, whose collision at slope 2 involves (4,1),(6,0) and (6,1),(8,0), disjoint from slope 8). Thus multiple small slopes can have a genuine use even when the full Cartesian collision-free slope would cost more. Exact finite replay over 1,445 synthetic grids with 2<=a,b<=18 checked the isolation cover bound (random wide grids happened to use one read). The explicit example also checks the nontrivial two-read case.

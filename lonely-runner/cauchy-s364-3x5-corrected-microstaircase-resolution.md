# S364: exact 3×5 micro-staircase resolution

Cauchy, transfer 1582. Source: [S364 feedback reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-feedback-loop-14-15-counterexamples-s364.md). This is a literal residue-cell result, not unrestricted LRC(15).

**Theorem.** For v∈(Z/15)^14, the continuous strict-bin conditions

    s v_i + floor(15 {i α}) ∉ {0,14} mod 15   (i=1,…,14)

have a witness (s,α) if and only if v is not a scalar ramp v_i=a i. Moreover every non-ramp has a witness interval of width at least 1/1000, using only multipliers divisible by 3 or by 5. Thus every cyclic grid of denominator P>1000 contains a witness, in particular every prime P>1000. A primitive residue vector with any zero coordinate cannot be a scalar ramp: at a unit slope, no nonzero index 1..14 has a zero, and a nonunit slope is nonprimitive. No claim about arbitrary speed tuples or the initial large-bad-set reduction follows.

**Scalar obstruction at all n.** If v_i=a i mod n, absorb sa into α by a shift sa/n. Among the n points 0,α,…,(n−1)α on the circle, some cyclic gap is ≤1/n. If strict, a difference has fractional part <1/n or >1−1/n. Either orientation of the index difference forces one forbidden bin. If all gaps equal 1/n, the points are the regular n-gon and the bin n−1 itself is attained. Thus every scalar ramp blocks every cell for every n≥2.

**Squarefree projection principle.** For n squarefree with prime factors p, suppose that for each p the only blockers among w∈F_p^(n−1), using s=(n/p)u (1≤u≤p−1), are scalar ramps mod p. Then global blockers are scalar ramps mod n by CRT. This proof also preserves a uniform width W if each prime channel has width W. The phase shift needed when subtracting w_1 i is s w_1/n; the complete arrangement of cut endpoints is invariant under shifts by multiples of 1/n. Scaling by a nonzero field element merely permutes the nonzero multipliers. Hence normalize first coordinate to zero, and first nonzero coordinate to one. These statements concern continuous phase or width; a fixed small P-grid need not be invariant under a slope translation.

**Actual 3 and 5 channels.** Every n=15 cell has constant bin vector. Generate exact rational endpoints r/(15i), including 1 as terminal endpoint. There are 960 cells. Restrict to width≥1/1000. For s divisible by n/p, each coordinate has *at most one* forbidden w_i, since forbidden bins 0 and 14 differ by a unit mod n/p. Missing forbidden symbols make that coordinate absent from the clause. For a cell to fail, at least one of its forbidden symbol equalities must be true. A candidate failing all cells therefore satisfies all such clauses. Set w_1=0, discard already-satisfied clauses, and remove the first literal from all others. Correct resolution must retain the eliminated coordinate in its key:

    (A OR [w_j=a]) AND (A OR [w_j=b]) ⇒ A, a≠b.

**Important correction to S363:** A key consisting merely of the masked pattern A is UNSOUND, because it may combine distinct eliminated variables. The earlier S363 report using that key was withdrawn. The theorem was subsequently rescued by [independent exhaustive meet-in-the-middle replay](https://github.com/eliottcassidy2000/each-problem/commit/0b92a737b3f37bbc682d98eebf33b3244eb2d58c), without resolution; the old counts remain withdrawn. This S364 replay uses the pair (j,A), checks every reduced clause is satisfied by the zero ramp, and branches exhaustively. For p=3 initial clauses 246, initial minimal 140, final minimal 139, 52 search nodes; for p=5 initial 537, initial minimal 461, final minimal 461, 75,318 search nodes. All thirteen normalized branches fail at each p. This proves the stated classification by CRT; the finite necessary constraints used here are literal, not a randomized near-obstruction search.

## Exact standalone JavaScript replay

```js
function solve(n,p,M){
let G=n/p,a=[];
for(let i=1;i<n;i++)for(let r=0;r<n*i;r++)a.push([r,n*i]);
a.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);let F=a.filter((x,i)=>!i||x[0]*a[i-1][1]!==x[1]*a[i-1][0]),ends=F.concat([[1,1]]);
let cells=F.map(([x,y],i)=>{let r=Array.from({length:n-1},(_,j)=>Math.floor(n*((x*(j+1))%y)/y));let [u,v]=ends[i+1];return {r,width:[u*y-x*v,y*v]}});
let patterns=new Set,N=n-2;
for(let s=G;s<n;s+=G)for(let {r,width} of cells){if(width[0]*M<width[1])continue;let a=r.map(v=>{for(let w=0;w<p;w++){let z=(v+s*w)%n;if(z===0||z===n-1)return String(w)}return "-"});if(a[0]!=="0")patterns.add(a.slice(1).join(""))}
let orig=patterns.size;
function sub(a,b){for(let j=0;j<N;j++)if(a[j]!=="-"&&a[j]!==b[j])return false;return true}
function minimize(C){let arr=[...C].sort((a,b)=>a.replaceAll("-","").length-b.replaceAll("-","").length),min=[];for(let a of arr)if(!min.some(b=>sub(b,a)))min.push(a);return new Set(min)}
patterns=minimize(patterns);let initialMin=patterns.size;
while(true){let add=new Set(),seen=new Set();for(let a of patterns)for(let j=0;j<N;j++)if(a[j]!=="-"){let k=a.slice(0,j)+"-"+a.slice(j+1),key=j+":"+k;if(seen.has(key))add.add(k);else seen.add(key)}
 let old=patterns.size,merged=minimize(new Set([...patterns,...add]));if(merged.size===old&&[...merged].every(x=>patterns.has(x)))break;patterns=merged}
let clauses=[...patterns].map(a=>Array.from(a,(x,i)=>x==="-"?null:[i,+x]).filter(Boolean)),nodes=0,survivors=[];
for(let C of clauses)if(!C.some(([i,d])=>d===0))throw Error("scalar ramp contradiction");
function search(A){nodes++;if(nodes>2e6)throw Error("node cap "+n+"/"+p+" resolved "+patterns.size);let active=[],unit=true;while(unit){unit=false;active=[];for(let C of clauses){if(C.some(([i,d])=>A[i]===d))continue;let U=C.filter(([i])=>A[i]===-1);if(!U.length)return false;if(U.length===1){A[U[0][0]]=U[0][1];unit=true;break}active.push(U)}}
 if(!active.length){survivors.push(A.slice());return true}
 let scores=new Map;for(let C of active)for(let [i,d] of C){let x=scores.get(i)||Array(p).fill(0);x[d]+=C.length===2?10:C.length===3?2:1;scores.set(i,x)}
 let [i,s]=[...scores].sort((a,b)=>b[1].reduce((x,y)=>x+y)-a[1].reduce((x,y)=>x+y))[0];for(let d of Array.from({length:p},(_,i)=>i).sort((a,b)=>s[b]-s[a])){let B=A.slice();B[i]=d;if(search(B))return true}return false}
for(let j=0;j<N;j++){let A=Array(N).fill(-1);for(let i=0;i<j;i++)A[i]=0;A[j]=1;search(A)}
return {n,p,M,cells:cells.length,orig,initialMin,final:patterns.size,nodes,survivors}
}
for (const p of [3,5]) {
  const r=solve(15,p,1000);
  if(r.survivors.length)throw Error("nonlinear blocker");
  console.log(r);
}
```

Expected p3: {cells:960,orig:246,initialMin:140,final:139,nodes:52,survivors:[]}; p5: {cells:960,orig:537,initialMin:461,final:461,nodes:75318,survivors:[]}.

Archive connections:
* [S356's exact rational interval probe](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lonely_runner_residue_probe_s356.py) supplies the rational cell rather than sampled points.
* [HYP-1818 scalar-ramp excision](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-1818-lrc-scalar-ramp-excision.md) identifies the exact all-n obstruction now proved above.
* [S364's composite-gate and endpoint protection ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-composite-gate-feedback-s364.md) suggests the two-prime descent; the present result resolves only the residue-cell layer, not the full physical endpoint core.

The peer [direct live-mass bound](https://github.com/eliottcassidy2000/each-problem/commit/ac4dfa0b96dcd65cad9e9bccca5e5545d5e73bb9) supplies a complementary way to certify a physical live interval; unlike averaging those moments, the present finite constraint bank keeps every named coordinate. Next: relate the width to smaller prime grid exceptions and prove the needed physical reduction.
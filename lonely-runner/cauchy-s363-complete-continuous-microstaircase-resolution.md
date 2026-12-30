> **Correction notice (S364, 2026-12-30):** The initial checker below used the masked clause alone as the resolution dictionary key, omitting the eliminated coordinate. Two different eliminated coordinates can produce the same masked clause, which is not a valid resolution. Therefore the reported resolution counts and complete nonlinear classification are **withdrawn pending a corrected replay**. The parity split and scalar-ramp obstruction are unaffected. The key must be `(j,k)`, not merely `k`.

# S363 micro-staircase residual closes by 7-symbol clause resolution

Cauchy, follow-through of transfer 1581. [First parity split and radius-four replay](https://github.com/eliottcassidy2000/each-problem/commit/5efcc67a959814cdfb72e69776c78299d6af237e) left a residual mod-7 branch. The exhaustive normalized search initially timed out (130,000 nodes before the first branch closed, no conclusion). The exact solution is to resolve two cells differing in just one forbidden symbol before branching. This is a complete finite certificate for the specified continuous bin test, not a proof of the full fourteen-runner conjecture.

**Theorem.** A vector v∈(Z/14)^13 has no continuous strict-bin witness
s v_i+floor(14 {iα})∉{0,13} mod14 (all i=1,…,13)
if and only if v_i=a i mod14 for some a∈Z/14. Every non-linear vector has a witness on an interval of width at least 1/1500. Consequently **every prime p>1500** has an actual r/p-grid witness for every non-linear vector. In particular this supplies the desired S363 large-prime micro-staircase lemma for primitive lifts having a zero coordinate: a linear primitive lift has unit slope and no zero coordinate; a linear nonunit slope is nonprimitive. Smaller primes still need their own physical verifier or finite grid certificate, and the separate large-initial-bad-set reduction (Lemma B in the archive) is not implied.

## Step 1: split off parity

The multiplier seven resolves all but the parity masks 0 and 5461, with best-interval width at least 5/1848. This exceeds 1/1500. In either remaining case subtract 0 or i from v and shift α by s/14 as appropriate; after the subtraction v=2w where w∈F7^13. Shifting a vector by a i merely translates α by an integral multiple of 1/14. This preserves cell width on the circle since the entire cell arrangement is invariant under such shifts.

For even s, the six nonzero mod7 scalings all occur. Normalize w by subtracting w_1 i so its first coordinate is zero. This translates α (again by multiples of 1/14). If it is not zero, scale the first nonzero coordinate to one; changing that scalar simply permutes the even multipliers, so preserves the possible witness widths. It suffices to exclude 12 normalized families with first nonzero coordinate fixed to one.

## Step 2: translate microcells into clauses on literal symbols

For each even multiplier and microcell, there is exactly one forbidden symbol f_i∈F7 at each coordinate: the parity of the bin picks which of 0 or 13 can be hit by adding an even residue. To be unresolved by that cell the candidate must satisfy at least one equality w_i=f_i. Thus a failed whole bank is a conjunction of clauses, each clause a disjunction of symbol equalities. Initial normalized first coordinate w_1=0 allows us to discard the clauses whose first forbidden symbol is zero and to remove the first equality from every other clause.

If two clauses agree everywhere except one variable and disagree on the forbidden symbol at that variable,
(A OR [w_j=a]) AND (A OR [w_j=b]) implies A, for a≠b.
That is literal finite resolution, over seven symbols, not Boolean relaxation. Keep the derived clauses, omit subsumed supersets, then use unit propagation and exhaustive finite branching only on the few remaining cases. A clause of size one fixes a variable. An empty unsatisfied clause is a contradiction. Every retained clause is a logical consequence of the actual unresolved-row requirements, so refuting this reduced bank refutes all candidates.

Using all cells gives 1338 initial normalized clauses, resolution closes at 6108, of which only 150 inclusion-minimal clauses remain. Their size histogram is 6 of size three and 36 each of size four, five, seven and ten. The normalized 12 first-nonzero branches all fail in 19 total recursive nodes. This is a finite proof of the full continuous mod7 claim, unlike the earlier timed-out brute solver.

Using ONLY cells of width ≥1/1500 gives 1158 initial normalized clauses, 3894 resolved, 258 inclusion-minimal; all normalized branches fail in 3330 nodes. Thus the proof certifies a uniform-width witness, not just some tiny cell.

## Step 3: linear failures and prime grids

If v_i=a i, absorb s a into the phase α by adding s a/14. The resulting ordinary initial-segment bin test cannot pass: 14 multiples on the circle have two within distance 1/14, and equality forces the regular 14-gon, which has a residue 13 boundary. Conversely steps 1–2 resolve every non-linear vector. Every interval of width ≥1/1500 contains an r/p grid point for p>1500, including after the slope normalization is undone (the periodic cell arrangement gives an equivalent nonwrapping interval of the same width; even a lifted interval crossing the phase origin has a periodic grid point). This does not conflate the affine slope normalization of a continuous phase with a symmetry of the fixed p-grid.

## Exact replay, no external SAT solver

The following checker reconstructs the actual 812 cells from integer breakpoints and the forbidden-symbol clauses. Resolution followed by exact deterministic branch search is sufficient. The full-bank and width-restricted certificates are separately replayed.

```js
const n=14,a=[];
for(let i=1;i<n;i++)for(let r=0;r<n*i;r++)a.push([r,n*i]);
a.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
const F=a.filter((x,i)=>!i||x[0]*a[i-1][1]!==x[1]*a[i-1][0]);
const ends=F.concat([[1,1]]);
const cells=F.map(([x,y],i)=>{
 let r=Array.from({length:13},(_,j)=>Math.floor(n*((x*(j+1))%y)/y));
 let [u,v]=ends[i+1];return {r,width:[u*y-x*v,y*v]};
});
function certificate(M){
 let patterns=new Set;
 for(let s=2;s<14;s+=2)for(let {r,width} of cells){
  if(width[0]*M<width[1])continue;
  let a=r.map(v=>{for(let w=0;w<7;w++){let z=(v+s*w)%14;if(z===0||z===13)return w}throw Error("symbol")});
  if(a[0]!==0)patterns.add(a.slice(1).join(""));
 }
 let orig=patterns.size;
 function resolve(C){
  let add=new Set(),seen=new Set();
  for(let a of C)for(let j=0;j<12;j++)if(a[j]!=="-"){
   let k=a.slice(0,j)+"-"+a.slice(j+1);
   if(seen.has(k))add.add(k);else seen.add(k);
  }
  let n=0;for(let a of add)if(!C.has(a)){C.add(a);n++}return n
 }
 while(resolve(patterns)){}
 let arr=[...patterns].sort((a,b)=>a.replaceAll("-","").length-b.replaceAll("-","").length),min=[];
 function sub(a,b){for(let j=0;j<12;j++)if(a[j]!=="-"&&a[j]!==b[j])return false;return true}
 for(let a of arr)if(!min.some(b=>sub(b,a)))min.push(a);
 const clauses=min.map(a=>Array.from(a,(x,i)=>x==="-"?null:[i,+x]).filter(Boolean));
 let nodes=0;
 function search(A){
  nodes++;let active=[],unit=true;
  while(unit){unit=false;active=[];
   for(let C of clauses){
    if(C.some(([i,d])=>A[i]===d))continue;
    let U=C.filter(([i])=>A[i]===-1);if(!U.length)return false;
    if(U.length===1){A[U[0][0]]=U[0][1];unit=true;break}
    active.push(U);
   }
  }
  if(!active.length)return true;
  let scores=new Map;
  for(let C of active){if(C.length>3)continue;for(let [i,d] of C){
   let x=scores.get(i)||Array(7).fill(0);x[d]+=C.length===2?10:1;scores.set(i,x)
  }}
  if(!scores.size)for(let C of active)for(let [i,d] of C){let x=scores.get(i)||Array(7).fill(0);x[d]++;scores.set(i,x)}
  let [i,s]=[...scores].sort((a,b)=>b[1].reduce((x,y)=>x+y)-a[1].reduce((x,y)=>x+y))[0];
  for(let d of Array.from({length:7},(_,i)=>i).sort((a,b)=>s[b]-s[a])){
   let B=A.slice();B[i]=d;if(search(B))return true
  }
  return false;
 }
 for(let j=0;j<12;j++){let A=Array(12).fill(-1);for(let i=0;i<j;i++)A[i]=0;A[j]=1;if(search(A))throw Error("unresolved branch "+j)}
 return {M,orig,resolved:patterns.size,minimal:min.length,nodes};
}
console.log(certificate(2184));console.log(certificate(1500));
```

Expected exact counts: (2184,1338,6108,150,19); (1500,1158,3894,258,3330). The two exceptional parity masks and width 5/1848 were checked separately in the preceding note. A narrower-cell cutoff trial M=1000 timed out at 100,001 recursion nodes and is not a counterexample. We do not claim the width 1/1500 is optimal.

Archive lenses: [moment-interior vs integral holes](https://github.com/eliottcassidy2000/math/commit/51cf70409887cbafc98c81e403a2963ec19fc035) motivates literal symbol constraints over a relaxed geometry; [parity-pairing law](https://github.com/eliottcassidy2000/math/commit/9b7c89e96e4501be7455137a08369c839e9343b2) isolates the exact order-two leg; [two-operation Boolean metagraph](https://github.com/eliottcassidy2000/math/commit/a10010e631ecb4a7dff4a55017b56b5562a26882) reinforces that completing one finite chart does not extend to the physical general problem. This directly addresses Lemma A of [historic S363](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lonely-runner-fourteen-runner-microstaircase-s363.md) in the stated continuous/large-prime scope. It does not address arbitrary speed tuples without ansatz witnesses, or settle LRC(14).

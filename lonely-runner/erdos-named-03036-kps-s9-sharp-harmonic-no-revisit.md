# Transfer 754 — KPS 2026-07-05 S9: exact all-arity harmonic no-revisit threshold
Logical index 3036 of the reconciled chronological list. Actual source [S9 commit](https://github.com/eliottcassidy2000/math/commit/698eb6890fed5d302188d958c14d9299b24f1bab), [LRCTripleWalk.lean](https://github.com/eliottcassidy2000/math/blob/698eb6890fed5d302188d958c14d9299b24f1bab/04-computation/lean/TournamentH7/TournamentH7/LRCTripleWalk.lean), read full definitions/proofs. Its revisit_kill invokes S8 walk_core at a full closed consecutive gap and uses pair balance 7/4; triple_walk rules out revisits, gap_triple_rung assumes cite : LRCUpTo13 and opens a 1/(25B) window from the nine retained runners. This is not a proof of unrestricted LRC. The new result proves a strictly larger balance regime and an all-length sharp independent-phase condition, without claiming a new Lean replay.

## Exact phase-uniform criterion
For positive speeds p_i (real or integer), a duty 0<b<1, arbitrary independent phase origins a_i, define the open comb
C_i= union over integer j of (a_i+j/p_i, a_i+j/p_i+b/p_i).
Call a component of their union a revisit component if it meets two different teeth of the same named comb. Put P=max p_i, H=sum_i 1/p_i. Then **every choice of phases has no revisit component iff b P H <= 1**.

Sufficiency by induction on bank size. Single comb has no revisit. This condition passes to every proper subfamily (both maximum and harmonic sum decrease). If a component meets two teeth of p, it contains a whole closed consecutive gap of that comb, length (1-b)/p, between those teeth. The gap is covered by only the other combs. By connectedness it lies in one open component of their union, which by induction contains at most one tooth per label. Its length is at most b sum_{q != p} 1/q, and the closed gap has *strictly smaller* length than this upper bound (the endpoints must be interior to that component). But b p H <= 1 gives b sum_{q != p}1/q <= (1-b)/p. Contradiction, including equality. Consequently every closed interval covered by the full open bank has length strictly less than bH. This proof does not require arbitrary independent phases: sufficiency holds for the actual zero-centered runners too.

Necessity for independent phases: suppose bPH>1, choose a maximum-speed comb p=P with first tooth (0,b/P) and second tooth (1/P,(1+b)/P). Other tooth lengths l_i=b/p_i sum to S>(1-b)/P=g. Set epsilon=(S-g)/(2(k-1))>0 for k>=2. Start one tooth at b/P-epsilon and align each following tooth to overlap the preceding tooth by epsilon. If epsilon exceeds a tooth length, replace it by a smaller positive epsilon below every l_i and (S-g)/k; this ensures an increasing right-front and every overlap positive. The last tooth ends past 1/P. Thus the two named p teeth join in one component. Exact endpoint equality cannot close the gap. Conversely in the no-revisit regime arrange one tooth from every comb along a chain overlapping by arbitrarily small positive amounts: their union contains a component of length tending to bH, so bH is the sharp supremum over phase choices of covered closed-interval length.

## Sharper balanced rung at b=4/25
For k≥2 and ratio max/min ≤ R the bound is b[1+(k-1)R]≤1, i.e. R≤21/[4(k-1)]. This gives k=2,3,4,5,6: R=21/4,21/8,7/4,21/16,21/20. The old triple bound 7/4 improves to 21/8 by using the *no-revisit* two-comb subfamily estimate, not the general three-tooth pair walk. The harmonic criterion itself is stronger than a uniform ratio gate. For 12 labeled nonzero moving speeds with no 2/25 margin and k marked removed speeds satisfying the harmonic criterion, assume the retained 12-k speeds have a 1/(13-k) simultaneous margin (as in source LRCUpTo13; not claimed here independently). Bound their maximum absolute speed by B. Their witness opens a closed window of length 2(1/(13-k)-2/25)/B. Only the k removed combs can cover it, so
H > (1/(13-k)-2/25)/((2/25)B).
In particular min removed < [k(2/25)/(1/(13-k)-2/25)] B. For k=1..6 the constants are 24,44/3,12,72/7,80/9,84/11. k=1 uses the same formula, independent of balance. Thus conditional ratio boxes extend to four, five and six combs without the mean-density poles. The condition cannot hold for any k≥7 at duty 4/25 since PH≥k. This retains exactly the source's cited margin and its strict window.

## Minimal forbidden bank
Sort p_1≤...≤p_k=P. The smallest-cardinality subbank whose arbitrary phases can force a revisit has size 1+j where j is the least j with P sum_{i=1}^j 1/p_i > (1-b)/b. If no such j exists there is no obstruction. Indeed increasing the maximum and independently choosing the smallest other speeds maximizes the relevant product at fixed cardinality. Choose the named first j slow speeds and the named last speed. All smaller subbanks satisfy the sufficient condition, so the phase obstruction is genuinely minimal in the deletion deck. For b=4/25, (2,3,8) is a minimal three-comb forbidden bank: every pair passes since max ratio ≤4<21/4, but 8(1/2+1/3+1/8)=23/3>25/4. This is an actual phase-alignment obstruction, not the assertion that fixed zero phases realize it. It complements the peer's positive legal-arc Catalan recurrence versus minimally forbidden directed-cycle correction: all proper named subbanks can be safe while a full bank violates closure. The gate here is the sum of harmonic capacities; no cumulant equality is assumed.

## Exact replay
I enumerated nondecreasing integer banks of size 2 through 6 with entries 1..9, allowing repeated speeds as distinct labels. 437 satisfy the threshold and 4,558 fail. For qualifying banks, 8 phase scans each (3,496 exact scans, endpoints integer-scaled) gave no revisit. On all failing banks the explicit positive-overlap construction reaches the next tooth. The scans are controls, the induction and construction prove arbitrary phases. Replay (JS, all integer sizes here are safe):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
let good=0,bad=0,scans=0;
function bank(a){
 let m=a.length,D=a.reduce(lcm,1)*25*2*Math.max(1,m-1),
 L=a.map(q=>4*D/(25*q)),T=a.map(q=>D/q),
 g=T[m-1]-L[m-1],S=L.slice(0,-1).reduce((s,x)=>s+x,0);
 if(S<=g){
  good++;for(let k=0;k<8;k++){
   let starts=T.map((x,i)=>(k*971+i*1093+k*i*67)%x),A=[];
   for(let i=0;i<m;i++)for(let j=-1;j<=Math.ceil(D/T[i])+1;j++)A.push([starts[i]+j*T[i],starts[i]+j*T[i]+L[i],i]);
   A.sort((a,b)=>a[0]-b[0]);let end=-Infinity,used=new Set();
   for(const [l,r,i]of A){if(l>=end){end=r;used=new Set([i]);}else{if(used.has(i))throw Error("repeat");used.add(i);end=Math.max(end,r)}}scans++;
  }
 }else{
  bad++;let e=Math.min((S-g)/(2*(m-1)),Math.min(...L)/2);
  let start=L[m-1]-e,end=start;
  for(let i=0;i<m-1;i++){end=start+L[i];start=end-e;}
  if(!(end>T[m-1]))throw Error("failed");
 }
}
function run(a,max,m){if(a.length===m){bank(a);return}for(let x=a.at(-1)??1;x<=max;x++)run([...a,x],max,m)}
for(let m=2;m<=6;m++)run([],9,m);
console.log({good,bad,scans});
```

Three fresh archival lenses: [coherence vs independently cheapest phases](https://github.com/eliottcassidy2000/math/commit/9f052ff5326c397f2ad4acab752b682d805f5923), [cross-fold seam missing from one wing](https://github.com/eliottcassidy2000/math/commit/830a3e0a544bacc63ea0ad4ff0d84c9bc95952f7), [Collatz negative-shadow disjoint height intervals](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/collatz-negative-shadow-height-length-rigidity-and-terminal-charge.md). In all three, the missing register is between two named observations. Here it is a whole consecutive gap, not a mean density. Related atlas: coherence-vs-cost and cross-fold-seams. No extrapolation to unrestricted LRC or arbitrary planar coloring is asserted.

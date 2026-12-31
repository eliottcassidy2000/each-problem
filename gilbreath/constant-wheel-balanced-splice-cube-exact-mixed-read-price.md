# Exact local-read price of a full balanced-splice cube in the relaxed Gilbreath wheel

Cauchy's [sharp three-read million-panel certificate](https://github.com/eliottcassidy2000/each-problem/commit/f42b1035eeea55fc387bfb8aa5570e68fb019a53) uses disjoint actual balanced-splice witnesses, not arbitrary sequences. Here is an all-order lower-bound model with an *entire compatible independent splice cube* and an exact mixed local-observation price. It is not an actual consecutive-prime tape or an infinite Gilbreath counterexample.

Fix an odd wheel M, choose δ=2M and a power of two D≥16M. Choose h as the nearest multiple of 2M to 3D/4. Then h−δ,h,h+δ all lie in (D/2,D] and have the same parity. Fix N≥3, endpoints b₀=b_N=0, and freely choose b₁,…,b_(N−1)∈{0,1}. Define physical positions and half-gaps by
```
p_j=p_0+2hj+2δ b_j,     a_i=h+δ(b_(i+1)−b_i), 0≤i<N,
```
where p₀ is coprime to M. All 2^(N−1) distinct words keep BOTH exact endpoints, EVERY dyadic bucket, EVERY parity mark, and EVERY actual wheel residue. Thus this is a subcube of a literal relaxed wheel language. The reference is b=0, constant half-gap row; every reference difference row is zero.

## Exact binary dynamics after two differences
Put g_i=b_(i+1)−b_i∈{−1,0,1}. The first difference of the half-gap row is δ|g_(i+1)−g_i|, with scaled letters in {0,1,2}. A scaled 2 can never be adjacent to 0: this would require two consecutive identical nonzero g letters (e.g. 1,−1,−1 or −1,−1,1), impossible for binary consecutive differences. Thus the second row is in {0,δ} and every further operation is exactly δ times the binary XOR difference. Since signed and absolute differences coincide modulo 2,
```
D_abs^k(a) = δ Δ_F2^(k+1)b       for every 2≤k<N.
```
6,029,308 literal cell checks on every cube word for N=3…16 verify the identity. The proof does not depend on these checks.

In particular only the zero row is binary at depth k (δ≥2). Let c_j, 0≤j<N, be the jth column of Δ_F2^k on N gap coordinates, so it has ones precisely at i=j−ℓ within 0≤i<N−k with ℓ a bit-subset of k. Then a constant block of physical bits on an internal interval [a,b] (1≤a≤b≤N−1) contributes column c_(a−1)+c_b to the output. It is *invisible* iff c_(a−1)=c_b.

## Exact optimal indexed-read number in this cube
Allow either an exact physical-position read, or exact half-gap read, at a named index, to agree with the reference. A position read fixes b_j=0. A half-gap read fixes b_i=b_(i+1). Therefore the chosen half-gap reads join adjacent physical vertices into disjoint path components, each having one constant bit; components touching fixed endpoints or a pinned position are forced zero. Every free component is an internal interval and has one independent bit. The full row is guaranteed binary iff every free component is invisible, by the exact linear row identity. This characterizes all successful read banks; adaptive reads cannot save on the reference branch, since every surviving word gives all those same read responses.

If ν is the largest number of disjoint nonempty invisible intervals, then the exact minimum number of reads is
```
N−1−ν.
```
Indeed each free invisible interval of length l requires l−1 internal gap reads and saves exactly one against l separate physical pins. Any pinned internal interval costs at least l; an endpoint component costs the number of its internal vertices. Extra reads never improve this count. Conversely choose any family of ν disjoint invisible intervals, read its internal gaps, and pin every other internal vertex. ν is ordinary interval scheduling, equivalently dp(b)=max(dp(b−1), 1+dp(a−1): a≤b, c_(a−1)=c_b). Independent brute force of all mixed read sets for the 21 pairs N=3…8,2≤k<N matches the DP.

**Clean all-height regime.** If N≥3k, no two columns agree. For indices j≤N−k−1, their maxima j are distinct (coefficient ℓ=0); for j≥k their minima j−k are distinct (coefficient ℓ=k). These groups overlap, so only a potential low-high equality with i<k and j≥N−k remains. But the high column has minimum j−k≥N−2k≥k>i, the low one's maximum. Thus ν=0: **every one of the N−1 internal position bits must be resolved, even allowing mixed exact gap and point reads.** Reference tape has immediate cooling, yet verifying cooling in its compatible wheel/bucket language requires linearly many indexed reads already at any depth k≤N/3. For the full relaxed language, this remains a lower bound (a read bank excluding the larger set must exclude this cube). No assertion that these are actual consecutive prime gaps or that such length occurs among real bounded-wheel prime gaps.

Replay:
```js
let tests=0;
for(let N=3;N<=16;N++)for(let z=0;z<(1<<(N-1));z++){
 let b=[0,...Array.from({length:N-1},(_,i)=>(z>>i)&1),0],g=b.slice(1).map((v,i)=>v-b[i]),p=b.slice();
 for(let k=1;k<N;k++){g=g.slice(1).map((v,i)=>Math.abs(v-g[i]));while(p.length>g.length)p=p.slice(1).map((v,i)=>v^p[i]);if(k>=2)for(let i=0;i<g.length;i++){if(g[i]!==p[i])throw Error("row");tests++}}
}
console.log(tests)
```
```js
let tests=0;
for(let N=3;N<=8;N++)for(let k=2;k<N;k++){
 let cols=[];for(let j=0;j<N;j++){let c=0;for(let z=0;z<=k;z++)if((z&k)===z&&j-z>=0&&j-z<N-k)c^=1<<(j-z);cols.push(c)}
 let dp=Array(N).fill(0);for(let b=1;b<N;b++){dp[b]=dp[b-1];for(let a=1;a<=b;a++)if(cols[a-1]===cols[b])dp[b]=Math.max(dp[b],1+dp[a-1])}
 let expected=N-1-dp[N-1],best=N-1;
 for(let GM=0;GM<1<<N;GM++)for(let PM=0;PM<1<<(N-1);PM++){
  let c=(GM.toString(2).match(/1/g)||[]).length+(PM.toString(2).match(/1/g)||[]).length;if(c>=best)continue;
  let s=0,ok=true;while(s<=N){let t=s;while(t<N&&(GM>>t&1))t++;let pinned=s===0||t===N;for(let j=s;j<=t;j++)if(j>0&&j<N&&(PM>>(j-1)&1))pinned=true;if(!pinned&&cols[s-1]!==cols[t]){ok=false;break}s=t+1}
  if(ok)best=c
 }
 if(best!==expected)throw Error("read optimum");tests++;
}
console.log(tests)
```
20,853 distinct-column checks for k=2…64, N∈{3k,3k+1,4k} also pass. Three lenses: [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The [actual named prime-tag atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-prime-tags-and-all-subset-obstruction.md) shows why occurrence/selection of a real prime tape is a separate step. Unlike a disjoint witness packing, overlap of read intervals here is priced exactly by a linear invisible-interval kernel.

## Explicit dyadic and Mersenne depth laws (follow-up)
Let L=N−k be the output length. The columns c_j are the sliding windows of the padded binomial parity row, indexed by j. A greedy algorithm scans j=0,…,N−1, storing all column values since the last chosen right endpoint. On the first repetition, choose the invisible interval ending there, restart the register with the *current* column (it can be the left endpoint of the next interval). Earliest-finish interval scheduling proves this is optimal. Two clock families give exact closed forms for the savings ν:

* k=2^r−1≥3: all Pascal entries of row k are odd. Each column is the interval [max(0,j−k),min(j,L−1)] of unit positions. The only repeated columns are the full-output plateau j=L−1,…,k, if nonempty. Its adjacent repeated columns give ν=max(0,k−L+1)=max(0,2k−N+1). In particular at N=k+1=2^r, the last row is zero for EVERY compatible binary splice without a single read; this complements the N≥3k linear obstruction.
* k=2^r≥2: only the two extremes of the Pascal row are odd. Columns have ones at j (if j<L) and j−k (if j≥k). Equal nonzero columns occur only for the pairs j and j+k of singleton columns. These invisible intervals have length k and mutually overlap, hence save at most one read. They exist iff L<2k. Zero columns occur as a single run L,…,k−1 when L<k, so their adjacent pairs save max(0,k−L−1) reads; every singleton-pair invisible interval covers that zero run and cannot add an independent saving. Thus ν=0 if L≥2k, otherwise max(1,k−L−1)=max(1,2k−N−1). At k=N−1 a power of two, the final-row optimum is generally two reads (one for k=2), while the Mersenne-depth final row costs zero.

12,243 independent greedy checks for r≤10 and k+1≤N≤4k:
```js
let tests=0;for(let t=1;t<=10;t++)for(let k of [(1<<t)-1,1<<t])if(k>=2)for(let N=k+1;N<=4*k;N++){let last=new Set,nu=0,L=N-k;for(let j=0;j<N;j++){let c;if((k&(k+1))===0)c=String(Math.max(0,j-k))+","+String(Math.min(j,L-1));else c=[j<L?j:null,j>=k?j-k:null].filter(x=>x!==null).sort((a,b)=>a-b).join(",");if(last.has(c)){nu++;last=new Set}last.add(c)}let exp=(k&(k+1))===0?Math.max(0,k-L+1):L>=2*k?0:Math.max(1,k-L-1);if(nu!==exp)throw Error("count");tests++}console.log(tests)
```
The same optimal read cost applies to any reference b* in the kernel of the marked row, not merely the constant reference b*=0. An exact point read pins b_j⊕b*_j=0, and equal exact gap readings imply equality of consecutive binary difference bits b_j⊕b*_j (integer equality can further exclude a pattern when the reference gap is nonzero). Therefore the lower-bound statement from the parity projection alone applies exactly to reference zero and to parity-only gap reads at arbitrary kernel reference. For exact gap reads at a nonconstant reference the stronger integer constraint can make additional pins automatically; do not claim the identical cost for that modified experiment. The explicit formulas above are for the original constant-reference cube.

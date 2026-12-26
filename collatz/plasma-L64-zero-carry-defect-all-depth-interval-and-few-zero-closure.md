# Plasma L64: all-depth nonnegative zero-carry defect and exact closing thresholds through j=17

Read pinned [L64 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/drift/L64_zero_state_carry_defect/_proof.md) in full and lemma table L76–80 (L63–67). It proves the mirror count difference is the difference of the two nonzero-input reachability indicators at (A,u)=(1,0),(1,1) mod2^j, and reports finite uniform sign through j=6. Here the sign and interval structure are all-depth consequences, and the later closing thresholds are located by few-zero arithmetic rather than enumerating 2^l boards.

Let a_j=ord_(2^j)(3) (a₁=1, a₂=a₃=2, a_j=2^(j−2) for j≥3). Let b_j be the least l at which state (1,1) mod2^j is reached by a nonzero input in the plus rig, in source convention 0≤s<2^l.

**All-depth law**
`
a_j < b_j ≤ 2a_j,
N_−(l,j)−N_+(l,j) = 1[a_j≤l<b_j].
`
Proof: neither state occurs before a_j by source order divisor argument. At l=a_j the only possible a is l itself, so the word is all odd, residue s=2^l−1; its terminal is 3^l−1≡0 mod2^j, not1. Any reached nonzero state at l is reached at l+1 by prepending an even step: input 2s lies in the correct new canonical range, its first step gives s, leaving identical count and endpoint. Thus both indicators are monotone. Finally s=1 runs on the literal shortcut cycle 1→2→1, has a_j odds in 2a_j steps and terminal1, giving the upper threshold. Source mirror formula proves the claim. In particular the −1 difference is impossible at *any* l,j; once saturation occurs it cannot reopen. No claim about arbitrary integer orbit convergence follows.

## Few-zero exact arithmetic

For l=a_j+r<2a_j the permitted odd count is exactly a_j; enumerate only r zero locations instead of all parity words. Define A=3^a and N=2^l. The shortcut shift x+1 has odd multiplier 3/2 and even transform (x+1)/2+1/2. Hence its affine numerator is
`
2^l T^l(s)= A s+ρ,
ρ=A−N+Σ_{i even-position} 2^i 3^(#odd positions after i).
`
For fixed zero locations this has just r correction terms. Solve s=−ρ A^(−1) modN in the range [0,N); this is the unique parity-residue input. Check the terminal residue by ((A s+ρ) mod(2^j N))/N. This avoids evaluating massive intermediate paths during the search, but sample witnesses are also checked on literal T iterations.

|j|first deviation a_j|first saturation b_j|zero positions in closing word (0-based)|arithmetic tests|
|---:|---:|---:|---|---:|
|1|1|2|1-cycle fallback|0|
|2|2|4|1-cycle fallback|3|
|3|2|4|1-cycle fallback|3|
|4|4|7|1,4,5|43|
|5|8|10|3,7|37|
|6|16|18|5,13|100|
|7|32|33|15|16|
|8|64|66|1,41|170|
|9|128|130|6,33|915|
|10|256|258|5,83|1610|
|11|512|513|295|296|
|12|1024|1026|4,810|5925|
|13|2048|2050|1,38|4135|
|14|4096|4098|1,1209|9402|
|15|8192|8193|4333|4334|
|16|16384|16386|1,14011|46780|
|17|32768|32770|3,22051|153121|

All b_j through j=17 are exact: every candidate at lower r is exhausted, or the all-depth upper bound 2a_j is reached after exhausting the intervening lengths. 226,890 few-zero checks and 65,558 actual shortcut steps verifying the witnesses. The newly verified r=b_j−a_j is 1 or2 for j=7..17. This is finite data, not an all-j upper bound of 2.

## Replay
```js
function first(j,maxR){let a=j<3?j:2**(j-2),A=3n**BigInt(a),P=[1n];for(let j=1;j<=a;j++)P.push(3n*P[j-1]);let checks=0,mask=(1n<<BigInt(j))-1n;for(let r=1;r<=maxR;r++){let n=a+r;if(n>=2*a)return {j,a,n:2*a,rootLoop:true,checks};let N=1n<<BigInt(n),mod=N*(mask+1n),Ai=1n;for(let bits=1;bits<n;bits*=2)Ai=(Ai*(2n-A*Ai))&((1n<<BigInt(Math.min(2*bits,n)))-1n);let found=null,base=A-N;
function rec(pos,left,zeros,rho){if(found)return;if(!left){let s=(-rho*Ai)&(N-1n),u=((A*s+rho)&(mod-1n))/N;checks++;if(u===1n)found={zeros,s:s.toString(),u:((A*s+rho)/N).toString()};return}for(let i=pos;i<=n-left;i++){rec(i+1,left-1,[...zeros,i],rho+(1n<<BigInt(i))*P[a-i+zeros.length]);if(found)return}}
rec(0,r,[],base);if(found)return {j,a,r,n,checks,found}}return {j,a,checks,lower:a+maxR+1,upper:2*a}}
let out=[];for(let j=1;j<=17;j++){let z=first(j,j<=4?3:2);out.push(z);console.log({j,a:z.a,n:z.n,checks:z.checks,zeros:z.found?.zeros})}
```

L63 comparison: the previous [coprime-six distinctness carry](https://github.com/eliottcassidy2000/each-problem/commit/19a132539bef9e588d4262cc834a1799b3b991c2) also strengthens L63's elementary 1/6 logarithmic packing exponent to 1/9 for actual positive nonrepeating trajectories; the stronger global bounded-carry theorem remains known. No new proof of L65 recharge or L66 unlikely-intersection gap.

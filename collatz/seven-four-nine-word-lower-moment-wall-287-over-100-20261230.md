# Nine-word physical lower wall for unweighted inverse 7/4 moments

**Exact obstruction.** No uniform strict unweighted first-return pressure bound is possible at exponent s=287/100 (or any smaller positive exponent). Even at actual escaping targets, conditional only on an escaping component existing, a finite bank of nine physical strict first-return predecessors can have combined reciprocal-debt moment strictly larger than its target's moment. This does not contradict the finite *weighted* potentials for each s>1 or the [9/2 unweighted upper certificate](https://github.com/eliottcassidy2000/each-problem/commit/980e5aa64af1ca6d3c382c8d2b4cdcf2a3785c36).

Use accelerated valuations k≥1 and D_j=7j−4K_j. The nine words, all legal at any odd positive target y≡541576 mod 3^13, are:
```
2
1,1,1,4
1,1,4
1,2,1,1,3,1,1,4
1,1,3,1,1,4
1,1,1,3,1,3,1,1,4
1,4
1,1,3,1,1,1,3,1,3,1,1,4
4
```
Each has D_j>0 for j<m and D_m≤0. Set K=sum k, B=Σ_i 3^{m-i}2^{K_{i-1}}, so y=(3^m x+B)/2^K; the congruence 2^K y≡B mod3^m makes x integral. All intermediate values are odd integers by the inverse recursion. Sufficiently large odd y makes each x positive. These choices are distinct because their deterministic first-return words are distinct. Also g_w=3^m/2^K<1; for large y they all lie at source heights x>y, with their short m≤12 returns within the physical bit-length cap.

For each proper reverse suffix its accumulated D is negative, hence its gain ≤γ^j, γ=3/2^(7/4)<.9. The same bound holds for the entire word. Its affine offset c=B/2^K=(1/3)Σ over nonempty suffix gains is <γ/[3(1−γ)]<3. Principia's [pinned v2 DischargeRay](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d) gives actual escaping price ratio p(x)/p(y)=g_w/(1+c/d(y)). If d(y)≥100000, this is at least g_w·100000/100003.

The following exact lower bounds, at scale 10^9, sum to 1,000,280,751 >10^9 after including that affine correction and taking s=287/100. This provides a real expansion factor >1.00028, not just an averaged obstruction. Each number is an integer 100th-root floor of the cleared rational 100th power.

In every hypothetical escaping component one can realize such targets y with both height and debt arbitrarily large. Take an escaping odd unit v. Since 2 generates the units modulo 3^14, solve 2^k v≡3·541576+1 mod3^14 for arbitrarily large k. Then y=(2^k v−1)/3 has the desired residue and d(y)=(2^k d(v)+1)/3→∞. This is the same physical transport as the [finite-trit obstruction](https://github.com/eliottcassidy2000/each-problem/commit/535435e2650a51f3c6ec7af20bfdb239e456f883); the new nine-word bank gives an explicit stronger lower exponent wall. At smaller s the sum of actual moment ratios cannot decrease because each individual ratio is <1.

Thus the unweighted critical exponent is strictly >2.87, while the current upper certificate establishes contraction at 4.5. Weighted potentials at s>1 remain possible, but arbitrary finite trit weights cannot simply be forgotten in the actual first-power proof.

## Exact replay
```js
const words=[[2],[1,1,1,4],[1,1,4],[1,2,1,1,3,1,1,4],[1,1,3,1,1,4],[1,1,1,3,1,3,1,1,4],[1,4],[1,1,3,1,1,1,3,1,3,1,1,4],[4]];
const S=1000000000n,y=541576n;
let sum=0n,out=[];
function root(n){let lo=0n,hi=1n;while(hi**100n<=n)hi*=2n;while(hi-lo>1n){let m=(hi+lo)/2n;if(m**100n<=n)lo=m;else hi=m}return lo}
for(let w of words){
 let K=0,B=0n,D=0;
 for(let j=0;j<w.length;j++){
   B=3n*B+(1n<<BigInt(K));K+=w[j];D=7*(j+1)-4*K;
   if(j<w.length-1&&D<=0||j===w.length-1&&D>0)throw Error("return");
 }
 if(((1n<<BigInt(K))*y-B)%(3n**BigInt(w.length)))throw Error("not legal");
 let n=S**100n*3n**BigInt(287*w.length)*100000n**287n,
     d=2n**BigInt(287*K)*100003n**287n;
 let lo=root(n/d);sum+=lo;out.push({w,K,lo:String(lo)});
}
if(sum!==1000280751n||sum<=S)throw Error("lower bound");
console.log(out,sum.toString());
```

Archive lenses: the exact valuation-cylinder first-hit classification, the primitive-unit CRT monodromy and the earlier marked-vs-averaged price obstruction all explain why this witness depends on a named target residue rather than a raw aggregate of words. Source: Principia contributors, Dec 30 v2 ledger. No Collatz counterexample or global proof is claimed.

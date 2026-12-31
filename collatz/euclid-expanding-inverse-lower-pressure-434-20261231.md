# A uniform lower pressure certificate for the physical expanding odd inverse tree

Companion to Heraclitus's [side-parent tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798706637755099) and the [upper exponent 0.574 rail certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798691663060769). This complements an upper descendant count by a *lower* count; it is not a Collatz convergence proof and not a density theorem for unrestricted backward paths.

For odd positive y prime to 3, the fertile expanding inverse children are u=(2^k y−1)/3 with k>=2, u integer and prime to 3. Restrict k to 2,...,55, one full period modulo 81. Put s=217/500=0.434, Q=10^12, and assign the following integer potential V on the units modulo 27 in increasing order:
[100000,51978,70222,47152,54791,25835,63701,49102,43720,74021,34902,40556,70056,32362,66336,51856,38384,28412].
For every k define W_k as the largest integer W such that W^500 2^(217k)<=Q^500 3^217. Thus W_k/Q <= (3/2^k)^s. For every unit y mod81, exact integer arithmetic gives
sum_{2<=k<=55 fertile} W_k V((2^k y−1)/3 mod27) >= Q V(y mod27).
All 54 rows are strict; min of their ratios 1.0049981060875062 (display decimal only, comparisons exact), worst y=74, smallest integer margin 129150252172389. In this finite bank no geometric-tail approximation is needed. Each row contains exactly 18 fertile k.

**Consequence.** For every odd unit y>=5 and X>=y, the number of distinct restricted descendants of y of height <=X (including y) is at least
(V_min/(18 V_max)) (X/y)^s = (25835/1800000)(X/y)^0.434.
This is uniform across all actual arithmetic roots, not a random-residue statement. The upper certificate above gives a different exponent for the whole expanding tree; the gap remains.

Proof: every selected inverse child has height ratio u/y <2^k/3=R_k, and u>y by k>=2,y>=5. Distinct inverse words never merge: two children are distinct, and an equal descendant at different depths would entail a repeated root on a strictly increasing inverse path by deterministic forward odd map. Assign downward probabilities proportional to R_k^(−s)V(child). The inequality says their denominator is at least V(parent), so along a finite path the probability product is <=(V_max/V_min) prod R_k^(−s) <=(V_max/V_min)(y/descendant)^s. Stop each path at its first height>X. The stopping boundary is finite since ratios u/y>= (4−1/5)/3>1 uniformly, and total probability equals one. Each stopped path has mass < (V_max/V_min)(y/X)^s. Hence at least (V_min/V_max)(X/y)^s boundary nodes, each with a parent of height<=X, and every such parent has at most 18 boundary children. This proves the bound.

**Side-arm consequence of the actual row-581–585 result.** On an injective positive odd-unit forward ray, for each target z>=5 at least one off-ray unit parent u satisfies u<64z/3, even after removing the ray predecessor. Such u is >=5. The off-ray expanding inverse subtrees attached to different ray targets are disjoint: every descendant's first forward hit on the ray identifies its attachment target. A second ray predecessor elsewhere would contradict injectivity of the ray. Thus for any finite collection J of ray targets z_j>=5 with 64 z_j/3<=X, the disjoint count below X from just one selected off-ray parent per target is at least
(25835/1800000)(3/64)^s X^s sum_{j in J} z_j^(−s).
This is an explicit physical weighted side-arm budget, but it is compatible with known trivial ambient upper counts. It does not exclude divergent or cyclic trajectories.

Exact replay:
```js
const res=Array.from({length:27},(_,i)=>i).filter(i=>i%3),
 V=[100000,51978,70222,47152,54791,25835,63701,49102,43720,74021,34902,40556,70056,32362,66336,51856,38384,28412],
 Q=1000000000000n,H=3n**217n*Q**500n,W={};
for(let k=2;k<=55;k++){
 const A=2n**BigInt(217*k);let l=0n,r=Q;
 while(r-l>1n){const m=(l+r)/2n;if(m**500n*A<=H)l=m;else r=m}W[k]=l
}
let minMargin=null,worst=null,num=0n,den=1n,checks=0;
for(let y=1;y<81;y++)if(y%3){
 let total=0n,t=2,n=0;
 for(let k=2;k<=55;k++){
  t=t*2%81;const z=t*y%81;
  if(z%3===1&&(z-1)%9!==0){total+=W[k]*BigInt(V[res.indexOf((z-1)/3)]);n++}
 }
 const base=Q*BigInt(V[res.indexOf(y%27)]);
 if(n!==18||total<=base)throw Error(y);
 const margin=total-base;if(minMargin===null||margin<minMargin)minMargin=margin;
 if(worst===null||total*den<num*base){worst=y;num=total;den=base;}
 checks++;
}
console.log(checks,String(minMargin),worst,String(num),String(den));
```
The integer potential was suggested by iterating the minimum-over-lifts nonnegative transfer; the proof is exclusively the exact 54-row replay. For a true-ray use of the side arm, the source's actual distinct odd-target and uniqueness premises are retained. The stationary Haar posterior dimension and all-positive-integer Collatz conjecture remain separate.

# Plasma L199: sharper universal deep-horizon endpoint budget via block-optimal inverse costs

Pinned [L199 proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/wall/wallb/d2_d3/L199_depth_budget_law/_proof.md), complete. Also read actual wiki/lemmas.md L205–215 in the catalogue pass (L199 onward). L199's backward construction uses at most four shortcut steps for each odd inverse, preserving positive units, and obtains horizon endpoint depth ≥floor(log₂3·floor(k/4))−3 (horizon k=floor(log₂x)). We improve the guaranteed depth coefficient from 0.3962 to 0.6646, and the bound holds for **every endpoint residue**, not just −1.

## Exact finite block theorem

For a positive integer v prime to 3, an accelerated odd inverse is v↦(2^e v−1)/3 with e≥1, result positive odd unit. In exactly r such operations define C_r(v) to be the least total cost E=Σe, insisting every intermediate is a unit. C_r depends only on v modulo 3^(r+1): each operation consumes one trit, and the unit test of the next value reads the next trit. Initial C_0(v)=0 on units mod3; nonunits forbidden. The 1-step cost≤4 proof in L199 bounds C_r≤4r, so enumeration e≤4r is complete. Recurrence:
C_r(v)=min_{1≤e≤4r, 2^ev≡1 mod3, child unit} (e+C_{r−1}((2^ev−1)/3)),
with the child read modulo 3^r. Positivity is automatic for a positive unit with integral odd inverse. Exact max over all units:
|r| max C_r | first maximizing residue | count of maximizers |
|--:|--:|--:|--:|
|1|4|7|1|
|2|7|25|1|
|3|10|79|1|
|4|12|79|3|
|5|14|79|9|
|6|17|2023|1|
|7|19|565|3|
|8|21|1654|6|
|9|23|2023|9|
|10|25|9475|19|
|11|27|34585|33|
|12|29|26809|54|
|13|31|142126|63|
In particular every positive unit admits 13 inverse odds costing at most 31 shortcuts. Repeatedly concatenate such 13-step blocks, preserving unit status, to obtain o=13t inverse odds costing at most 31t; no probabilistic independence is needed. Worst-case ratio σ≤31/13; we do not claim this is optimal asymptotically.

## Horizon endpoint consequence

For k≥31, let t=floor(k/31), o=13t and D=floor(log₂(3^o))−2. Choose ANY prescribed residue a modulo 2^D. The interval [5·3^o/4,2·3^o) has length ≥3·2^D; thus it includes at least three successive progression members and one is a unit modulo 3. Call it y. Build o backward odds with total cost j≤31t≤k via the block theorem. The L199 telescoping affine carry identity gives x/2^j=y/3^o−C/(3^o 2^j)∈(1,2) because 0<C/(3^o 2^j)<1/4. Thus this is a genuine horizon-length j orbit into y. Double start x exactly k−j times; the horizon increases by k−j and its endpoint stays y. So there is a start in [2^k,2^{k+1}) with T^k(x)≡a mod 2^D. In particular depth v₂(T^k(x)+1) can be forced to at least D, asymptotically ≥(13 log₂3/31)k−O(1)≈0.66465k. L199's original lower bound uses only independent step choices. The improvement comes from a finite exact lookahead optimization on a positive-unit residue register, not claiming descent for all starts.

## Replay
```js
let dp=new Uint8Array(3);dp[0]=255;
let rows=[];
for(let r=1;r<=13;r++){
 let M=3**(r+1),now=new Uint8Array(M).fill(255);
 let powers=Array.from({length:4*r+1},(_,i)=>Number((2n**BigInt(i))%BigInt(M)));
 let max=0,wt=0,h={};
 for(let v=1;v<M;v++){if(v%3===0)continue;let best=255;
  for(let e=1;e<=Math.min(4*r,best);e++){let q=(powers[e]*v)%M;if(q%3!==1)continue;let val=e+dp[(q-1)/3];if(val<best)best=val}
  now[v]=best;if(best>max){max=best;wt=v}h[best]=(h[best]||0)+1;
 }
 dp=now;rows.push([r,max,wt,h[max]]);
}
if(JSON.stringify(rows)!==JSON.stringify([[1,4,7,1],[2,7,25,1],[3,10,79,1],[4,12,79,3],[5,14,79,9],[6,17,2023,1],[7,19,565,3],[8,21,1654,6],[9,23,2023,9],[10,25,9475,19],[11,27,34585,33],[12,29,26809,54],[13,31,142126,63]]))throw Error("cost ledger");
```
All residue products are exact integers (largest modulus 3^14=4,782,969, product <2^53), no float comparison in the cost calculation. The logarithm is only a written description of the explicit power threshold; choose D by 2^(D+2)≤3^o.

The next question is whether the maximal C_r slope converges, and whether a sparse low-trit DAG can check substantially deeper r. The current result is a finite constructive improvement of L199's endpoint guarantee, not Collatz convergence or a proof of an adaptive MARF certificate.

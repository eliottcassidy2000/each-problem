# Transfer 2061 — exact inclusion-exclusion compiler for the all-zero staircase, new large terms and fixed-break rational series

Source: [monad-compute S8](https://github.com/eliottcassidy2000/math/commit/9848a8ea451144d203bd078641d52499b7fa5a38) validates H9=262755369 by Held–Karp and records the difficult k13 handoff. The later [Cauchy sharp logarithmic asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/fca183da4e905ab4f7c272af374c6e14d1180cc3) and [pi-squared correction](https://github.com/eliottcassidy2000/each-problem/commit/69325a92460f5068a857067ed08b6bf541574f9a) use a homogeneous gap-sum upper bound and a lower bound avoiding collocated seams. Here we count the *actual* forbidden matched seams by exact inclusion-exclusion, replacing 2^(2k)-state Held–Karp by a signed word compiler with O(poly(k)3^k) arithmetic operations and O(poly(k)2^k) integers of storage.

## 1. Physical breaks and seam inclusion-exclusion

T_k has ordered vertices A1,...,Ak,B1,...,Bk, all arcs increasing except B_i→A_i. In a Hamilton path choose the r labels S whose backwards edges are used. In their actual traversal order those are the r breaks of r+1 increasing runs. Between them, A_j for an unselected j can use the first run or a run after a break of lower label; B_j can use the final run or a run before a break of higher label. The entire assigned vertex order in each run is unique. Temporarily allow forward matched seams A_j→B_j (the only impossible transitions). An illegal seam occurs when A_j is last A and B_j first B in the same run. Apply ordinary inclusion-exclusion over a set T of s unselected labels forced to have such a seam. Each marked seam occupies a different run. A seam t can lie only on a run with previous S label <t (or start sentinel) and next S label >t (or end sentinel).

Now erase all unmarked/unselected labels U, retaining the sorted active word w of length q=r+s in symbols S,T. For a U label in a given gap of w let a,t count S,T to its left; to its right are r−a,s−t respectively. Its A can use a+1 original eligible runs, but the t earlier T's runs must be excluded (would put A after the marked last A). Those t runs are necessarily eligible before exclusion because their previous selected labels are smaller than those T labels, and distinct by construction. Likewise its B has r−a+1 eligible runs minus the s−t later T's runs. No other restriction is required for the forced seams; the remaining U labels have independent assignments in the inclusion-exclusion superset. Thus its pair of placements has exactly
  W_g=(a+1−t)(r−a+1−(s−t))
choices in gap g, independent of the selected-break permutation and the actual placement of marked seams. For feasible active words all these weights are nonnegative. Summing over the numbers N_g of U labels in gaps with ΣN_g=k−q gives exactly the complete homogeneous polynomial h_(k−q)(W_g); there is no missing multinomial, because the actual full label sequence is uniquely recovered from w and the gap lengths.

## 2. Count the named seams without permuting all breaks

Let K(w) count assignments of the marked T labels to distinct valid seams of a permutation of the selected S labels. Add start and end sentinels. Every T gets a predecessor from a smaller S or start and a successor from a larger S or end. These choices are injective separately (one outgoing and one incoming required adjacency per S or sentinel). For predecessor choices, sort T by increasing rank; its candidate predecessor sets are nested and previously chosen ones must be excluded. Process successors in reverse rank. The number of independent compatible injections is
  P(w)=∏_(T position) (1+#S before−#T before)(1+#S after−#T after).
If any factor is ≤0, set P=0, not a possibly signed product. Each pair of injections forms a disjoint union of directed increasing chains (no directed cycles, because edges strictly increase, with sentinels extreme). Among q+2 vertices the 2s forced edges give exactly c=r−s+2 chain components. If the sentinels occupy different components, arbitrary ordering of the c−2 other components gives (r−s)! permutations. If they occupy the same component and others remain, there is no valid permutation.

Let Q(w) count the assignments in which start and end are in the same chain. The unique such full sentinel chain, omitting sentinels, is an increasing alternating subsequence T S T ... S T of w. Conversely choose such a subsequence, use its exactly forced consecutive edges including sentinel endpoints, and remove all its nodes. Both sentinels are then unavailable, as are the in/out slots of all removed S. Match the remaining T independently to remaining S with nested candidate sets, now WITHOUT sentinel factors:
  P0(v)=∏_(T position in v) (#S before−#T before)(#S after−#T after),
again zero if any factor ≤0. Thus Q(w) is the sum of P0(w minus chain) over those alternating subsequences (nonempty, odd length, starts/ends T). Each counted matching has exactly one sentinel chain, so no overcount.

For r≥s, K(w)=(P(w)−Q(w))(r−s)!.
For s=r+1, there is exactly one component, containing both sentinels, so K(w)=P(w).
For s>r+1 it is zero.
This is an exact physical chain count, not an unsigned overcount or a guess at a transfer recurrence.

Combine the signed sum:
  **H_k=Σ_(q=0)^k Σ_(w∈{S,T}^q) (−1)^s K(w) h_(k−q)(W_0,...,W_q).**
Restrict to r=#S for H_(k,r). All terms use exact integers. Across all active words of length q, the total number of alternating subsequence choices is ≤3^q: for each subset chosen as the chain its type pattern is forced, with remaining sites binary. Precompute P0 for all words by length; evaluate homogeneous polynomials via geometric factor updates. This gives O(poly(k)3^k) arithmetic rather than O(poly(k)4^k), with O(poly(k)2^k) integers (excluding integer bit-cost factors). It is an exact alternative to the prohibitively large subset table at 2k vertices.

## 3. New exact values

The formula reproduces the entire archived k1..12 sequence, and an independent marked-by-break-count Held–Karp replay for every r through k7, not just its total. New calculated values through k18 (36 vertices):
```
0 1
1 1
2 5
3 29
4 233
5 2489
6 33773
7 562685
8 11222321
9 262755369
10 7110764837
11 219612027389
12 7658921303353
13 298916752762073
14 12955514875375005
15 619401250352325949
16 32475188834793054721
17 1857538215325035975881
18 115377375304495282568789
```
For k18 the full r histogram (r=0..18) is:
```
["1","2359262","131917025730","302766341015472","98030610100800192","7486837671594726960","187222117381502046640","1905114653087825140224","9158820965216516832896","23094942289846448183172","32882496595297016870240","27828933539559401832960","14483920635125448318720","4724990409265361464320","970042378671894528000","123558011109627494400","9360128082803097600","382008297775104000","6402373705728000"]
```
and for k13:
```
["1","53224","116063128","22185893584","839497569960","9585463297360","42749454916055","87397642994989","90404603091972","50066577904200","15171049333440","2473632120960","200302502400","6227020800","0","0","0","0","0"]
```
Independent direct marked DP values through k7:
```
[[1,[0,1]],[2,[1,2,2]],[3,[1,9,13,6]],[4,[1,26,94,88,24]],[5,[1,72,559,1077,660,120]],[6,[1,182,3066,11172,13112,5520,720]],[7,[1,436,15628,104877,216749,168714,51240,5040]]]
```
At k18 the code evaluated 36,429,468 alternating-chain leaves for the feasible words across all lengths; all totals are BigInt. This extends the archived k13 handoff without claiming a constant-coefficient recurrence of the full superexponential sequence.

## 4. Fixed number of breaks: exact rational series and closed leading constant

For fixed r, s≤r+1. Sum over all q=r+s active words:
  F_r(z)=Σ_{s=0}^{r+1} Σ_{w:r S,s T} (−1)^s K(w) z^(r+s)∏_(g=0)^(r+s)(1−W_g z)^−1.
It is a finite rational generating function for H_(k,r). All its potential poles are reciprocals of positive integers from the actual gap bank. This does not imply rationality for the total H_k (r ranges up to k).

Every W_g is the product of two nonnegative factors with sum r+2−s, so for s≥1 its maximum is ≤ floor((r+1)²/4), strictly smaller than M=floor((r+2)²/4) for r≥1. The dominant poles therefore come only from the s0 word S^r, whose K=r! and weights W_a=(a+1)(r−a+1), a=0..r. For fixed r and k→∞, all nonzero-mark contributions are exponentially lower, even allowing polynomial pole multiplicities. Let μ=1 when r even, 2 when r odd. Extracting the highest poles gives
 H_(k,r) ~ r! M^(k−r) (k−r)^(μ−1)/(μ−1)! · ∏_{a:W_a<M}(1−W_a/M)^−1.
The last product is explicitly
 - r=2t: M^(2t)/(t!)^4, since M−W_a=(a−t)²;
 - r=2t+1: M^(2t)/(t!(t+1)!)², since M−W_a=(a−t)(a−t−1).
This is an exact leading coefficient on the fixed-r slice. It strengthens the prior homogeneous gap approximation in that slice but does not assert uniform convergence for r growing near the full saddle scale. For r=1 the explicit finite formula reduces to H_(k,1)=k·2^(k−1)−2(k−1)+1_(k=3) for k≥1, since the one-mark words ST and TS each contribute h_(k−2)(1,0,1), and the sole two-mark TST contributes only for k=3.

## 5. Standalone exact replay

```js
const result=(()=>{
const K=18;
const fac=[1n];for(let i=1;i<=K;i++)fac.push(fac.at(-1)*BigInt(i));
const pop=x=>{let s=0;while(x){x&=x-1;s++}return s};
let P0=[],H=Array(K+1).fill(0n),by=Array.from({length:K+1},()=>Array(K+1).fill(0n)),stats=[];
function calc(q,w,z){let r=q-pop(w),s=q-r,A=0,T=0,P=1n,W=[];for(let i=0;i<=q;i++){
 if(z===1)W.push((A-T+1)*(r-A-s+T+1));
 if(i===q)break;
 if(w>>i&1){let l=A-T+z,rr=r-A-(s-T-1)+z;if(l<=0||rr<=0)P=0n;else P*=BigInt(l*rr);T++}else A++;
 }return {P,W,r,s}}
for(let q=0;q<=K;q++){P0[q]=Array(1<<q);for(let w=0;w<1<<q;w++)P0[q][w]=calc(q,w,0).P}
let qleaves=0;
function Q(q,w){let sum=0n;
 function rec(i,rem,kept,len){if(i===q){if(rem%2===1){let p=P0[len][kept];if(p)sum+=p;qleaves++}return}
  let b=w>>i&1;rec(i+1,rem,kept|(b<<len),len+1);
  if(b===(rem%2===0?1:0))rec(i+1,rem+1,kept,len);
 }
 rec(0,0,0,0);return sum;
}
for(let q=0;q<=K;q++){let num=0;for(let w=0;w<1<<q;w++){let {P,W,r,s}=calc(q,w,1);if(!P||s>r+1)continue;let C;
 if(s===r+1)C=P;else C=(P-(s?Q(q,w):0n))*fac[r-s];
 if(C<0)throw Error("negative");if(!C)continue;num++;
 let h=Array(K-q+1).fill(0n);h[0]=1n;
 for(let v of W){if(v<0)throw Error("bad weight");let d=BigInt(v);for(let i=1;i<h.length;i++)h[i]+=d*h[i-1]}
 let c=s%2?-C:C;for(let i=0;i<h.length;i++){H[q+i]+=c*h[i];by[q+i][r]+=c*h[i]}
 }stats.push([q,num])}
return {H:H.map(String),stats,qleaves,by:by.map(x=>x.map(String))};
})();
console.log(JSON.stringify(result));
```
The code precomputes P0 for all binary active words, applies the exact Ferrers and chain formula, and accumulates both the total and counts marked by r. All arithmetic which can exceed safe integer range is BigInt. The independent reviewer checked the physical seam assignments, injection choice product, sentinel cycle/chain subtraction, and the fixed-break pole formula. No external model, fitted recurrence, or asymptotic extrapolation was used to obtain the new integers.

Three archive lenses: [named Ferrers tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [degree-sensitive tail](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). The [Cauchy next-saddle correction](https://github.com/eliottcassidy2000/each-problem/commit/69325a92460f5068a857067ed08b6bf541574f9a) is recovered at the unmarked gap layer; the marked run exclusions here are exact, illustrating where lower sublinear corrections still require analysis. No unrestricted Hamilton extremal theorem.

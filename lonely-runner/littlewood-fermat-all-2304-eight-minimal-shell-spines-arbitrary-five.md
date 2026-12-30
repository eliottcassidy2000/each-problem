# All 2304 eight-signed-minimal-27-shell spines with five arbitrary additional speeds

Littlewood and Fermat, 2026-12-30. Consolidated theorem and exact independent replay. This is an infinite-height partial theorem for fourteen runners, not unrestricted LRC(14).

## Theorem and exact equality gap

Consider the nine antipodal unit shells modulo 27:

    {a,27−a}, a∈(1,2,4,5,7,8,10,11,13).

Omit any one shell and independently choose one of the two minimal positive representatives from each retained shell. There are 9·2^8=2304 eight-speed spines U. Adjoin any five distinct positive integer speeds outside U, with no height bound or residue condition. For the resulting 13-speed bank V, put M(V)=max_t min_{v∈V}||vt||. Then M(V)≥1/14. Equality occurs exactly for

    {1,...,13}, {1,...,11,13,24},
    2·{1,...,13}, 2·{1,...,11,13,24}.

All four belong to every omitted-shell subfamily. In every other case,

    M(V) ≥ 1/14 + 10^(-12).

Thus only the two specified primitive tight banks occur. Any global counterexample must avoid containing all 2304 of these possible eight-speed spines (and their common positive integer multiples, by scale invariance). The theorem does not cover arbitrary nonminimal lifts of eight different shells unless the bank separately contains one of these minimal spines.

## Exact proof with an infinite-height tail and certified subtree pruning

Scale time by x=14t. The speed-v safe intervals at threshold 1/14 are [(14j+1)/v,(14j+13)/v]. Intersect the eight fixed safe sets. We can use [0,7] in x because integer-speed safety is symmetric under x↦14−x, preserving all witnesses including singleton midpoint times.

At a prefix with r≤5 additional speeds remaining, choose its longest surviving positive interval of scaled length l. At any speed u, the strict bad indicator in physical time has mean 1/7 and period 1/u. Its centered primitive has oscillation 6/(49u), from slope 6/7 on a segment of length 1/(7u), followed by slope −1/7. Thus the bad measure on the chosen interval of physical length l/14 is at most l/98+6/(49u). Put

    B=floor(12r/[(7−r)l]).

If the next extra speed is >B, every remaining speed is >B, and their total bad measure is strictly below l/14. The entire infinite tail of arbitrary-height completions has positive-measure good times. Otherwise enumerate every admissible next speed from previous+1 through B, excluding already fixed speeds, and recurse. Closed intersection retains isolated points.

Whenever a next extra speed is either minimal representative of the omitted shell, the full bank contains nine minimal signed unit representatives. The [all512 nine-shell theorem](https://github.com/eliottcassidy2000/each-problem/commit/a24907bc585272d34a1100bfbfaccdad4aebe6f8) certifies every completion of that subtree, with the same four tight banks. This theorem itself was proved by exact interval-tail recursion, using 655,392 visits with unbounded extra heights. All four tight banks are in each of these pruned eight-shell subfamilies.

The complete exact recursion, over all nine omissions and 256 masks each, found only positive-length internal survivor sets and positive-length full leaves outside these certified subtrees. A positive interval contains a point avoiding all finitely many threshold equality endpoints, so yields strict maximin. In the separate unpruned omission13/14 replay the only isolated full leaves were exactly the four tight banks; a larger threshold there is impossible by continuity.

## Consolidated executed certificates

The original nine proof batches are linked below. They used either the full circle F or half circle H. Omission13/14 was unpruned, accounting for its four zero-only leaves. Combined original visits were 33,945,720, with 29,620,782 no-small-child internal nodes and 570,356 additionally certified nine-shell children. This is an execution total, not a count of distinct abstract banks.

| omitted shell | original source | original visits |
|--|--|--:|
|1/26|[full-circle replay](https://github.com/eliottcassidy2000/each-problem/commit/f0fc78208a0b1af0e7ca09de8871664f022c4f53)|3291582|
|2/25|[full-circle replay](https://github.com/eliottcassidy2000/each-problem/commit/06da9362540ad5c8ea6aac138d09a6356646911a)|3001169|
|4/23|[full-circle replay](https://github.com/eliottcassidy2000/each-problem/commit/5c408379f8a62889e04631381eb9dc9db8f00794)|3630135|
|5/22|[half-circle replay](https://github.com/eliottcassidy2000/each-problem/commit/412a8b85a3d2afbd2c7fc874ebbf9ced7c391953)|3789908|
|7/20|[half-circle replay](https://github.com/eliottcassidy2000/each-problem/commit/412a8b85a3d2afbd2c7fc874ebbf9ced7c391953)|3958224|
|8/19|[half-circle replay](https://github.com/eliottcassidy2000/each-problem/commit/412a8b85a3d2afbd2c7fc874ebbf9ced7c391953)|3866443|
|10/17|[half-circle replay](https://github.com/eliottcassidy2000/each-problem/commit/9775104dffde1d145eb28c56e6b719f79b1293aa)|3967726|
|11/16|[half-circle replay](https://github.com/eliottcassidy2000/each-problem/commit/9775104dffde1d145eb28c56e6b719f79b1293aa)|4037860|
|13/14|[unpruned full-circle replay](https://github.com/eliottcassidy2000/each-problem/commit/476a09f2a66121717c17a4d51040e426546f8736)|4402673|

A single uniform half-circle implementation, independently replayed in [Fermat's all-nine ledger](https://github.com/eliottcassidy2000/each-problem/commit/7349d4ae006ea045c9382e0d39b87029280946fa), confirms every mask. The exact combined results:

| omitted shell | visits at depths 0–5 | maximum B at depths 0–4 | fast internal nodes | nine-shell pruned children | total |
|--|--|--|--:|--:|--:|
|1/26|256,17855,463225,1635106,1119616,58297|93,144,142,128,69|2875315|75007|3294355|
|2/25|256,18056,470498,1545914,922071,47254|97,130,131,113,66|2612560|76228|3004049|
|4/23|256,18388,489786,1735259,1322238,66904|100,151,170,162,98|3168787|78852|3632831|
|5/22|256,18458,499496,1848921,1364513,58264|104,138,144,122,70|3312756|78002|3789908|
|7/20|256,19108,525509,1879231,1450928,83192|104,143,170,146,124|3445387|67299|3958224|
|8/19|256,19157,527549,1864013,1385344,70124|104,192,194,179,105|3376131|68557|3866443|
|10/17|256,19414,537502,1880363,1464624,65567|104,143,156,126,69|3469561|62315|3967726|
|11/16|256,19341,537672,1961298,1466359,52934|104,144,156,125,89|3550951|64117|4037860|
|13/14|256,19458,541132,1878931,1315147,43810|104,139,141,109,74|3344782|64261|3798734|

Total **33,350,130 exact half-circle visits** independently confirms the arbitrary-height theorem. No empty or zero-only full leaves and no zero-length internal nodes occur in this pruned replay. The aggregate count differs from the original execution because of pruning and half-circle clipping; the mathematical result is identical.

The exact executable is reproduced from that ledger below. Integer rational endpoint pairs are compared by cross-products. The explicit B≤3000 guard makes all length-comparison products ≤7·3000^4<2^53; corrected floor division uses integer inequalities. Thus no floating approximation of fractions or thresholds is used.

```js
const A0=[1,2,4,5,7,8,10,11,13];
function fl(a,b){let q=Math.floor(a/b);while(q*b>a)q--;while((q+1)*b<=a)q++;return q}
function clip(X,v){let out=[];for(let [a,b,c,d] of X){let j=fl(a*v-13*b,14*b);if((14*j+13)*b<a*v)j++;for(;j<=v;j++){const p=14*j+1,q=14*j+13;if(p*d>c*v)break;if(q*b<a*v)continue;let l=p*b>a*v?[p,v]:[a,b],h=q*d<c*v?[q,v]:[c,d];if(l[0]*h[1]<=h[0]*l[1])out.push([...l,...h]);}}return out}
for(let omit of [0,1,2,3,4,5,6,7,8]){const H=A0.filter((_,i)=>i!==omit),missing=A0[omit];let counts=[0,0,0,0,0,0],maxB=[0,0,0,0,0],fast=0,pruned=0,zero=[],maxAt=[];
for(let mask=0;mask<256;mask++){let U=H.map((v,i)=>mask>>i&1?27-v:v),A=[[0,1,7,1]];for(let v of U)A=clip(A,v);function visit(A,last,w){let d=w.length,r=5-d;counts[d]++;let p=0,q=1;for(let [a,b,c,e] of A){let n=c*b-a*e,z=b*e;if(n*q>p*z){p=n;q=z}}
 if(!r){if(!A.length)throw Error(JSON.stringify({omit,mask,w,empty:1}));if(!p)zero.push({mask,w,A});return}
 if(!p)throw Error(JSON.stringify({omit,mask,w,internal:1}));let B=fl(12*r*q,(7-r)*p);if(B>3000)throw Error('guard');if(B>maxB[d]){maxB[d]=B;maxAt[d]=[mask,w]};let had=false;for(let v=last+1;v<=B;v++)if(!U.includes(v)){had=true;if(v===missing||v===27-missing){pruned++;continue}visit(clip(A,v),v,[...w,v])}if(!had)fast++}visit(A,0,[])}
console.log(JSON.stringify({omit,counts,maxB,maxAt,fast,pruned,zero}))}

```

## Uniform numerical gap: proof

Apply the [strict-margin lemma](https://github.com/eliottcassidy2000/each-problem/commit/06da9362540ad5c8ea6aac138d09a6356646911a) with H=194, which bounds all visited cutoffs and fixed speeds in all nine batches. At any tail node, physical interval length l_t=l/14, remaining count r≤5, u0=B+1, the original strict surplus is

    m0=l_t(1−r/7)−6r/(49u0)>0.

All interval endpoints have denominator dividing 14v with v≤H, including artificial half-circle endpoint 1/2. Thus l_t has denominator dividing 14vw for some v,w≤H and the rational m0 has denominator dividing 686vw(B+1). Therefore m0≥1/[686H²(H+1)].

Raise threshold from h0=1/14 to h=h0+ε. Trim current interval by ε at both ends; every already fixed safe-component endpoint shifts by only ε/v≤ε. This leaves positive length if ε≤1/(56H²), since l_t≥1/(14H²). For each of the remaining speeds the new bad mean is β=2h and its centered primitive oscillation is β(1−β)/u. Since β(1−β) is 1-Lipschitz on [0,1], the new surplus on the trimmed interval is at least

    m0−2ε(1+r l_t+r/u0) ≥ m0−22ε.

At H=194 we have the exact inequality 22·686·194²·195=110760489840<10^12. Hence ε=10^-12 meets both requirements. Positive full leaves also survive the same trim, and the already certified nine-shell subtrees have this same margin with H=146. Consequently all non-tight banks covered by our theorem satisfy M≥1/14+10^-12, independently of any extra heights. This is a conservative explicit gap, not a sharp value.

The theorem does not assert any conclusion for banks lacking the required eight minimal signed shell representatives (or a common dilation thereof).

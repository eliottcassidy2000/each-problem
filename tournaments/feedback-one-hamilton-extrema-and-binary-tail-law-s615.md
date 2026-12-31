# S615: sharp Hamilton-count range and normalized tail law for strong feedback-one tournaments

Source [HYP-2178](https://github.com/eliottcassidy2000/math/blob/7506846fccecda5c0d9fc19d8c24b85fd3110ba3/05-knowledge/hypotheses/HYP-2178-tournament-gap-transfer-exponent.md) and [actual S615 arithmetic gap scan](https://github.com/eliottcassidy2000/math/blob/7506846fccecda5c0d9fc19d8c24b85fd3110ba3/04-computation/tournament_gap_transfer_exponent_s615.py). The archive asks for a physically normalized exponent rather than raw H. Here is an explicit family with exact all-order extremal laws and a limiting normalized count distribution. We do not identify this family with all tournaments or all single conflict cores.

Let a directed tournament on m+1 vertices have a marked vertex x whose deletion leaves a transitive order 1→2→...→m. Write A_i=1 if x→i and 0 otherwise. The tournament is strongly connected iff A_1=1 and A_m=0: otherwise vertex 1 has indegree zero or vertex m has outdegree zero; with these marks one can go x→1→every vertex→m→x. Every directed cycle uses x. Hence no two cycles are vertex-disjoint. By the archived odd-cycle factor theorem (OCF), H=1+2*(number of odd cycles). A cycle is uniquely specified by its first and last old vertices i<j, A_i=1,A_j=0, and an even-sized subset of the j−i−1 intermediate vertices. Therefore

    H=1+2 Σ_{i<j} A_i(1−A_j) w(j−i),
    w(1)=1, w(d)=2^(d−2) for d>=2.

This is an exact weighted binary inversion count.

## Extremal H

At fixed numbers a,b of ones and zeros, interchanging adjacent 01 to 10 increases the inversion sum strictly: it adds the weight of the new adjacent inversion, and moves every affected earlier-one or later-zero interaction weakly farther away. Consequently the maximum is 1^a0^b; the minimum among strong words is 10^(b−1)1^(a−1)0. Summing the geometric series at the maximum gives

    H_max(a,b)=(2^a−1)(2^b−1)+2.

The maximum over a+b=m is attained at the balanced split by minimizing 2^a+2^b.

For the unrestricted strong minimum, the first and last vertex form an unavoidable pair of weight w(m−1). Each interior position i contributes at least min(w(i−1),w(m−i)) from its contact with these extremes. Choose zeros in the left interior and ones in the right interior, selecting either at an exactly tied median: this attains all those local minima simultaneously, with no interior inversion. Summing gives the exact strong minimum

    m=2: 3; m=3: 5.
    m=2r>=4: 1+2^(m−2)+2^r.
    m=2r+1>=5: 1+2^(m−2)+3·2^(r−1).

For m<=5 the exact strong count sets are {3}, {5}, {9,11}, {15,17,19,23}. For m>=6 the minimum is at least 25. Thus H=7 and H=21 are excluded in this restricted family by a short all-order formula and two finite binary enumerations. This is not a new proof of the unrestricted gaps (the archive already has THM-029/079). The extrema were independently verified on every 16,383 strong binary word through m=15.

## Exact normalized carrier and limiting law

Put L_m=Σ A_i 2^(−i), R_m=Σ(1−A_j)2^(j−m−1). Then

    H/2^m = L_m R_m + O(m/2^m),

uniformly over words. Indeed multiplying the two binary fractions gives all ordered i,j pairs with weight 2^(j−i−m−1); deleting the i>=j terms costs at most m/2^(m+1) times the geometric factor 2. Correct the adjacent weights by at most m/2^m and the constant by 1/2^m. A universal error bound (2m+1)/2^m thus suffices. For strong words, both fractions lie in [1/2,1]. The normalized sharp minima and maxima of H/2^(m+1) converge to 1/8 and 1/2, respectively.

Under the uniform marked strong-word model, the first and last bits are fixed and the intermediate bits iid fair. The two tails become independent in the limit: truncate each binary fraction after k bits; for m>2k those truncated fractions depend on disjoint fair bits with leading one, and the error is at most 2^(−k). The limiting variables are independent uniforms U,V on [1/2,1]. Therefore H/2^m converges in law to UV, whose density is

    4 log(4s) for 1/4<s<1/2,
    −4 log(s) for 1/2<s<1,
    0 otherwise.

The expectation converges to 9/16 (and to 9/32 when normalizing by 2^(m+1) instead). This is an explicit nontrivial carrier-normalized distribution, not an unlabelled-tournament measure and not the unit-distance exponent 1.014. The binary address tails are the correct retained marks for this model.

Three archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) retain the two physical endpoints, [hierarchical clocks](https://github.com/eliottcassidy2000/math/commit/1d62da1b7ab4d1355c263879d5a31ee4a9da69ee) explain disjoint digit windows, [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431) retain the named walls. The [recent rooted carousel's single-defect repair](https://github.com/eliottcassidy2000/each-problem/commit/967cb8391ab5a65723194a05308a388ede7a0268) similarly separates a rooted marked representation from full isomorphism.

## Replay

```js
function H(w){let v=1n;for(let i=0;i<w.length;i++)if(w[i])for(let j=i+1;j<w.length;j++)if(!w[j])v+=j-i===1?2n:1n<<BigInt(j-i-1);return v;}let R=[];for(let m=2;m<=15;m++){let min=null,max=0n,hs=new Set;for(let k=0;k<1<<(m-2);k++){let w=[1,...Array.from({length:m-2},(_,i)=>(k>>i)&1),0],h=H(w);if(min===null||h<min)min=h;if(h>max)max=h;hs.add(String(h));}let r=Math.floor(m/2),lo=m===2?3n:m===3?5n:m%2===0?1n+(1n<<BigInt(m-2))+(1n<<BigInt(r)):1n+(1n<<BigInt(m-2))+3n*(1n<<BigInt(r-1)),hi=(2n**BigInt(r)-1n)*(2n**BigInt(m-r)-1n)+2n;if(lo!==min||hi!==max)throw Error(m);R.push({m,min:String(min),max:String(max),values:m<=5?[...hs].map(Number).sort((a,b)=>a-b):undefined,distinct:hs.size});}console.log(R);
```

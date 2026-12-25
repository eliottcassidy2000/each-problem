# Degree-57 Moore trade rigidity through cover 262: sum deferred-row costs over the matching

2026-12-25. Strengthens [cover239 feasible-star/deferred-column theorem](https://github.com/eliottcassidy2000/each-problem/commit/56a018dc0d9ab28fdd30195534cfdefc9a021e9a). For two actual degree-57 Moore graphs whose difference has a vertex cover C of size c≤262, they are isomorphic by a permutation supported within C plus at most FIVE named outside vertices. New improvement: defer row/column costs only once per actual incidence, rather than paying the worst number at every matching endpoint.

## 1. Reuse the proved budget-feasible star lemma

Assume c≥58, c<58 already treated. Original unmatched-center extra-size budget ≤c−58≤204. Set X={outside original rows of size≥47}. Six such rows have union≥6·47−15=267>262, so t=|X|≤5. Ignore these rows for cross reconstruction. The other rows have size≤46. In the [earlier theorem's feasible-star bound](https://github.com/eliottcassidy2000/each-problem/blob/main/moore-57/heraclitus-cover239-feasible-star-deferred-columns-20261225.md), replace budget 181 by 204. Thus K(s,j) is computed by maximizing 1+a+B with a,b≤s−1, b≤a and b≤B≤(k−1)b, subject to (k−2)+a(b−1)+B(a−1)≤204 and 2≤k≤j. Any feasible large clique with small seed is a complete retained center star. Threshold H=max(K+1,floor(204/(j−1))+1). After peeling all those stars and exhausting residual singleton banks, every remaining center satisfies

    d_C(v)≥58−H−d_X(v).

Summing over any retained residual row of size z, its internal neighbor sets are disjoint, while its intersection with each omitted row has size≤1. Hence z≤floor((c+5)/(59−H)), as in the previous theorem with updated constants.

The two passes are
    (s,j,K,H)=(46,6,50,51) and (33,6,38,41).
The first gives cap floor(267/8)=33. The second gives d_C(v)≥17−d_X(v). Exact replay:

```js
function K(s,j) {
 let out=0;
 for(let k=2;k<=Math.min(j,s);k++)
   for(let a=1;a<s;a++)for(let b=1;b<=a;b++){
     let R=204-(k-2)-a*(b-1);
     if(R<0)continue;
     let B=a===1?(k-1)*b:Math.min((k-1)*b,Math.floor(R/(a-1)));
     if(B>=b)out=Math.max(out,1+a+B);
   }
 return out;
}
if(K(46,6)!==50||K(33,6)!==38)throw Error();
```

## 2. No-private saturation with aggregate deferred-row incidence

After singleton exhaustion let R0 be the still-unmatched centers, r=|R0|, S=Σ_(v∈R0)d_C(v). The incidence to X is at most r+binom(t,2)≤r+10, since every two X sites share at most one neighbor. Indeed for sets N(x)∩R0, summation of their sizes is bounded by their union size plus their total pair intersection count. Consequently retained outside incidence is at least 56r−S−10. Counting common-neighbor pairs as before,

    r(r−1) ≥ S²/c−2S+56r−10.
    r(57−r) ≤ c+10 ≤272.

For 6≤r≤51 the product is at least 306, impossible. If r≥52, sum d_C(v)≥17−d_X(v) across R0 to give S≥16r−10>c. Substitute into the increasing quadratic; weakening denominator to 262 gives

    r(r−1) ≥ (16r−10)²/262 +24r+10.

Equivalently 6r²−6230r−2720≥0, impossible at 52≤r≤262. Therefore r≤5. Align all recovered complete columns, and choose any bijection of remaining columns; defer R0 as before rather than assuming their row data are reconstructed. Relabel B on C using this identification. The only changes outside C∪X now go toward R0.

## 3. Aggregate the mixed identity over a same-sign matching

For each changed internal edge uv with both endpoints resolved and sign +1, use BD+DA+D=0 exactly as in the cover239 argument. Keeping actual degrees rather than worst-case sizes gives the sharpened edge bound IN A:

    d_C(u)+d_C(v) ≥ 57 − d_X(u) − d_X(v) − d_R0(v).

Indeed outside retained neighbors of u count at least 57−d_C(u)−d_X(u). Negative BD witnesses are among A-neighbors of v in C∪X (at most d_C(v)+d_X(v)), one per outside neighbor by the B common-neighbor axiom. Negative DA witnesses are A-neighbors of v in R0 (at most d_R0(v)), again at most one using the A common-neighbor axiom. For sign −1 the identical argument in B uses AD+DB+D=0 and positive witnesses.

Suppose seven disjoint changed edges of the same sign exist. The 14 endpoints form U, with seven distinguished v endpoints V. Charge X contacts by actual union:
    Σ_(w∈U)d_X(w) ≤ |U|+binom(5,2)=24.
Charge R0 contacts similarly:
    Σ_(v∈V)d_R0(v) ≤ |V|+binom(5,2)=17.
Both counts are in the same actual graph as the edge inequalities. Hence summed endpoint internal degree≥7·57−24−17=358.

The ordinary pairwise common-neighbor upper bound gives Σ d_C≤c+binom(14,2)≤353, already a contradiction. (A sharper general bound for 2k endpoints is c+binom(2k,2)−k: if h endpoints have a neighbor among themselves, the union misses at least 2k−h of the C labels, and their induced edges count ≥h/2 while each edge prohibits a pairwise intersection; subtract h/2 and use h≤2k. Not needed for c=262.) Thus seven disjoint edges of either sign are impossible. A matching of thirteen internal resolved changes would have seven of one sign. Endpoints of a maximal matching cover all those edges using ≤24 sites; add X and R0 for every remaining change, final cover≤34. Apply the previously established [small-cover relabeling](https://github.com/eliottcassidy2000/each-problem/commit/c2ca663c1e2ae40fea740a9e7fc63ba8ebc039cf), then compose. Full support is contained in C∪X, ≤267 sites.

This is an isomorphism theorem conditional on actual Moore axioms, not an unrestricted degree-57 nonexistence, not a rank-only result, and not necessarily support contained in C alone. At c=263 the second global seed threshold becomes 42 instead of 41; refining actual omitted-degree classes may address that next.

Three archive lenses: [independent-index vs physical deletion](https://github.com/eliottcassidy2000/math/commit/1b6e83aa214363095b5f19547b9ea34ed625eac0), [named unit contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687), and [subset budget versus shared-apex charging](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4) support the exact union correction instead of an independent-row estimate.

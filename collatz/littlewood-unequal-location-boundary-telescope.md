# Unequal-location boundary telescopes: exact directed failure reductions

A supplement to the [3:4 rail and two odd mergers](littlewood-summable-no-return-seeds-boundary-harmonic-rail.md). Principia's actual criterion is [PowerBoundarySummable.open_steps_iff](https://github.com/PrincipiaMathOrg/collatz-low-clocks/blob/principia-sync/Collatz/Ledger/PowerBoundarySummable.lean). This result reduces semantic boundary failures even when literal endpoint paths have **different clocks or different destinations**. It does not resolve all failure indices or prove global reciprocal summability.

Let A(u)=ReachesOne(1+729u), B(u)=ReachesOne(2+729u), F₊={u>0:A(u)∧¬B(u)}, F₋={u>0:B(u)∧¬A(u)}. The actual Collatz identities give B(2v)=A(v) (one halving) and A(4v)=A(3v) (one tripling-plus-one and two halvings). Write c_h=2^(h mod2)3^floor(h/2), h≥0.

## General smooth telescope theorem

For a positive 2,3-smooth integer P, put h(P)=v₂(P)+2v₃(P). Repeatedly applying A(4x)=A(3x) gives A(Pw)=A(c_h(P)w) for all w>0. Consecutive h have
[
 B(2c_h w)=A(c_h w),\qquad A(2c_h w)=A(c_{h+1}w).
]
The second identity is immediate for even h, and for odd h uses 4→3.

Suppose literal verified forward paths from the two endpoints of a family of u land at 1+729Pw and 1+729Qw respectively, where w is a positive integer affine function of the family's integer parameter, and P,Q fixed 2,3-smooth integers. If h(P)=h(Q) the family contains no actual failures. Otherwise, any actual failure forces a failure at one of the finitely many candidate indices
[
 2c_h w,\qquad\min(h(P),h(Q))\le h<\max(h(P),h(Q)).
]
For h(P)<h(Q), choose the first edge having the needed signed change of the binary label along A(c_h w): if old orientation was F₊, the needed target is F₋, and conversely. For h(P)>h(Q) the orientation is unchanged. Such an edge always exists because the net signed label difference telescopes. There can be more than one changing edge for a longer path; select deterministically the first of the required orientation, or bound incoming load by charging all candidate edges. This uses semantic labels only at the conceptual choice step; the list of possible target indices is arithmetic and explicit.

If each candidate index is strictly smaller than u, this is a decreasing actual failure reduction. If each affine w(t) has positive slope, a fixed target index has at most one possible input from each listed branch; its upper reciprocal weight is the ratio of target/source times the target reciprocal. Thus all candidates can be charged conservatively even if only one is actually a failure. There is no need to assume that arbitrary syntactic candidates satisfy failure semantics.

## Three exact families

Use shortcut Collatz (even half; odd triple-plus-one then half), record the parity of each step as 0 or1. For a family u=u₀+2^L t, t≥0, matching the parity word of the t=0 source guards all t through any clock j≤L. Indeed the initial endpoint difference is 729·2^L t, and after j steps it is 729·2^(L−j)3^r t with r odd steps so far. This also proves the affine endpoint claims once the base words are verified.

| family u | A endpoint word | B endpoint word | destination indices | candidates |
|:---|:---|:---|:---|:---|
|3551+32768t|000101010101010|1011101001000|w,4w; w=79+729t|2w,4w|
|25711+65536t|0001100010101010|1011001101001000|w,3w; w=286+729t|2w,4w|
|100087+262144t|000001101010101010|101011101001000|w,8w; w=835+2187t|2w,4w,6w|

Both destinations are A-type endpoints in every case; the first and third have unequal clocks, and the second has equal clocks but different boundary locations. All three have increasing h from A to B, so their possible child failures flip orientation.

Base terminal endpoint values (A path, B path) are respectively (57592,230365), (208495,625483), (608716,4869721). These values are all 1 mod729 and give exactly the displayed base destination indices. The parity words yield the affine slopes by the preceding argument. The three base comparisons w(0)·2^L−u₀·slope(w) equal −7,−23,−29, respectively. Hence w/u≤slope(w)/2^L uniformly t≥0, and all candidates are strictly smaller than u.

## Uniform additive harmonic charge for these three families

Each w≡1 mod3, so the candidate families separate into target residue classes:
* target ≡2 mod3 can receive only a 2w branch, total weight ratio ≤10935/131072 ≈.08342742920;
* target ≡1 mod3 can receive only a 4w branch, total ≤10935/65536 ≈.16685485840;
* target ≡0 mod3 can receive only the final family's 6w branch, total ≤6561/131072 ≈.05005645752.

These are upper bounds obtained by charging every matching branch, without using overlaps or the actual semantic choice. Each ratio bound follows by summing the indicated slopes relative to the input power of 2; the intercept inequalities above ensure no larger ratio appears near the starts.

Consequently an existing decreasing failure reduction bank with pointwise incoming load q_j/v on target residue j mod3 can be combined with these families whenever
[
 \max(q_2+10935/131072,\ q_1+10935/65536,\ q_0+6561/131072)<1.
]
Resolve overlaps by selecting one rule per source, charge all possible incoming branches, and then use geometric summation at each terminal index. This formula is deliberately additive; it does not assume disjointness of source or target masks. One can also improve it by a named target-residue trie.

This telescope is a reduction of **directed semantic failure mass**, not necessarily of the per-7/4-seed mass: even if both original paths end at record minima, the chosen interior cut may have a different bad endpoint from the original one. A seed-preserving variant requires checking the relevant actual record/merge condition for that chosen edge.

## Minimal exact replay of the three base words

```js
const rows=[
 [3551,15,"000101010101010","1011101001000",79,4,729],
 [25711,16,"0001100010101010","1011001101001000",286,3,729],
 [100087,18,"000001101010101010","101011101001000",835,8,2187]
];
for(let [u,L,a,b,w,Q,h] of rows){
 for(let [side,word,mult] of [[1,a,1],[2,b,Q]]){
   let x=side+729*u,r=0;
   for(let c of word){
     if(x%2!==Number(c))throw Error("parity");
     if(c==="1"){x=(3*x+1)/2;r++;}else x/=2;
   }
   if(x!==1+729*mult*w||2**(L-word.length)*3**r!==mult*h)
     throw Error("target");
 }
 if(!(w*2**L<u*h))throw Error("base ratio");
}
```

The general telescope converts unequal-location semantic paths to smaller boundary failures with explicit conservative weights. It does not show that all residual odd families have such a path, nor that the remaining terminal normal forms are summable.

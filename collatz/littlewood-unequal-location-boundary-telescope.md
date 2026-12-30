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


## Independent combined trie replay: all 17 unequal-location families through a small atlas

A larger exact search for proportional destination affines gives the following 17 prefix-free source cylinders, each with at least a two-step smooth telescope and strictly decreasing candidates. These cover 34 odd residues when lifted to depth18 **before** accounting for overlap with other reductions. The source rows are validated directly below; no claim that every possible unequal-location pair has been enumerated is needed for the load theorem.

The actual combined harmonic majorant can be computed on Littlewood's [5,045-rail ternary trie](https://github.com/eliottcassidy2000/each-problem/commit/22a038605357bb543c6f6c3e241ef6c39a2c9637). Run its exact replay first (retaining variables root, node, den=2^26), then insert all potential child indices for the new families. Where a source already has a reduction, choose one; summing all potential branches only enlarges the upper tariff.

The following code checks every literal base path and affine coefficient, verifies prefix-freeness of the new bank, and inserts all candidate charges. A row consists of [u₀,L,j_A,j_B,w₀,w₁,P,Q]. The ternary target class is modulo the largest power of 3 dividing the child slope; ignoring its other divisibility constraints is a safe upper bound.

```js
const extra=[
 [3551,15,15,13,79,729,1,4],
 [22145,16,16,14,739,2187,1,4],
 [25711,16,16,16,286,729,1,3],
 [34541,17,17,15,1729,6561,1,4],
 [75335,17,17,17,419,729,1,3],
 [80609,17,17,17,1345,2187,1,3],
 [85903,17,17,15,4300,6561,1,4],
 [29247,18,18,16,244,2187,1,4],
 [42805,18,18,16,3214,19683,1,4],
 [70001,18,18,18,584,2187,1,3],
 [73517,18,18,18,1840,6561,1,3],
 [85943,18,17,18,239,729,2,9],
 [100087,18,18,15,835,2187,1,8],
 [128415,18,18,16,3214,6561,1,4],
 [185191,18,18,16,515,729,1,4],
 [251809,18,18,16,18907,19683,1,4],
 [255951,18,18,16,6406,6561,1,4],
];
function mincheck(u,L,j,side,w0,w1,mult){
 let x=side+729*u,odds=0;
 for(let i=0;i<j;i++){let p=x%2;odds+=p;x=p?(3*x+1)/2:x/2;}
 if(x!==1+729*mult*w0||2**(L-j)*3**odds!==mult*w1)
   throw Error("literal path");
}
function heights(P){
 let h=0;while(P%2===0){P/=2;h++;}
 while(P%3===0){P/=3;h+=2;}
 if(P!==1)throw Error("smooth");return h;
}
function insert(u,L,w0,w1,z){
 const v0=z*w0,v1=z*w1;let i=0,q=1;
 if(v0>=u||v1>=2**L)throw Error("nondecreasing candidate");
 while(v1%(3*q)===0){q*=3;i++;}
 const g=Math.max(Math.ceil(v1*den/2**L),
   Number((BigInt(v0)*BigInt(den)+BigInt(u)-1n)/BigInt(u)));
 let n=root,path=[root],v=v0;
 for(let j=0;j<i;j++){
   let d=v%3;v=Math.floor(v/3);
   if(!n.c[d])n.c[d]=node();n=n.c[d];path.push(n);
 }
 n.w+=g;
 for(let j=path.length-1;j>=0;j--){
   let p=path[j];p.max=p.w+Math.max(...p.c.map(c=>c?.max??0));
 }
}
if(root.c.map(c=>c.max).join()!=="56848908,57955501,57395629")
 throw Error("wrong starting trie");
for(let i=0;i<extra.length;i++)for(let j=0;j<i;j++){
 let [a,L]=extra[i],[b,M]=extra[j],d=2**Math.min(L,M);
 if(a%d===b%d)throw Error("prefix overlap");
}
for(let [u,L,ja,jb,w0,w1,P,Q] of extra){
 mincheck(u,L,ja,1,w0,w1,P);mincheck(u,L,jb,2,w0,w1,Q);
 let a=heights(P),b=heights(Q);
 if(Math.abs(a-b)<2)throw Error("not multi-edge");
 for(let h=Math.min(a,b);h<Math.max(a,b);h++)
   insert(u,L,w0,w1,2*2**(h%2)*3**Math.floor(h/2));
}
if(root.c.map(c=>c.max).join()!=="56848908,57955501,61874605")
 throw Error("combined trie");
if(root.max!==61874605||root.max>=den)throw Error("contraction");
```

Independent execution of the baseline replay plus **all 17** insertions gives per-residue maxima [56848908,57955501,61874605]/67108864. The maximum is .92200346291<1. Thus all these branches can be added simultaneously, with no need to reject any for harmonic contraction (the cap 7/8 is no longer retained). Restricting to just the three original families (3551,100087,25711) gives the independently reproduced final maxima [56848908,57955501,58888621]/67108864 and maximum .877508834. This establishes a rigorous combined decreasing reduction with bounded harmonic load into its residual normal forms. It does not say those residual normal forms, or the actual semantic failures among them, are summable.

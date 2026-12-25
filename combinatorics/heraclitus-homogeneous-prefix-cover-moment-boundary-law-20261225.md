# Homogeneous prefix covers: exact mean, covariance and boundary tariff

Read actual [crypto-notes map.md L1–100](https://github.com/anthropics/crypto-notes/blob/a9d52cd52f439085d5bcb306a8c318cd258878e9/notes/000001-threshold-ml-dsa/map.md#L1-L100): the introductory decision atlas, eight questions, leaf paths versus joined cells and conventions. Next L101. We use only the abstract classification-tree idea, not the operational content, implementation, or security claims. A pure mathematical transfer follows.

Let a finite rooted tree have labeled leaves (colors). A cell in the prefix model is a full descendant-leaf set of a node, permitted when its leaves share a color. The minimum disjoint cover by cells is uniquely the maximal monochromatic subtrees. Proof: each leaf belongs to its highest monochromatic ancestor; these roots are disjoint, and every permitted cell lies inside one of them, so splitting cannot save cells. Let I_v denote mixed (at least two descendant colors) and d_v the number of children. The exact cost is
    C=1+Σ_internal v (d_v−1)I_v.
Expand each mixed internal node, increasing frontier size by d_v−1, until all frontier nodes are monochromatic. This is a prefix model, more restrictive than an arbitrary merger of adjacent classification paths; no assertion about the atlas's specific cells follows.

Give each leaf an independent color, possibly with different distributions. Put P_v=1−Σ_c∏_(leaf i under v) p_(i,c). Then
    E C=1+Σ_v w_v P_v
    Var C=Σ_v w_v² P_v(1−P_v)+2Σ_(u strict ancestor of v) w_u w_v P_v(1−P_u),
where w_v=d_v−1. Incomparables depend on disjoint independent leaf sets; nested mixed indicators satisfy I_u I_v=I_v. This supplies all cross-depth covariance without assuming independence of internal nodes.

For uniform binary colors and complete binary depth h, with n=2^h, at subtree size m=2^j we have P=1−2^(1−m), and n/m nodes. Thus the exact expected compression fraction tends to Σ_(j≥1)2^(−j)(1−2^(1−2^j)). For any fixed branching bound and one leaf-color edit, only ancestor markers can change; the worst change in cost is Σ_(ancestors)w_v, attained when an initially monochromatic tree has that single leaf relabeled to a different color. More precisely the mixed ancestors are a terminal segment from the first mixed ancestor to the root; before versus after a point edit the symmetric difference is a single interval along the path, giving an exact boundary tariff.

## A two-interval example of the loss of prefix geometry
For n=2^h ordered leaves, give the first k and last n−k opposite colors, 1≤k<n. There are only two monochromatic contiguous intervals, but the prefix cover needs popcount(k)+popcount(n−k)=h+1−v2(k) cells. Each initial or terminal interval decomposes greedily into maximal aligned dyadic blocks, whose sizes are its binary digits. The identity then follows from complementing k−1 in h digits. An odd boundary can cost h+1 cells, while a midpoint costs two. Thus a scalar total of color counts is not in general a prefix-compression invariant (higher branching and rearrangements change where the boundary lies). This is a literal counting problem; no security result.

Exact replay:
```js
for(let h=1;h<=4;h++){
 let n=1<<h,N=1<<n,sum=0,sq=0;
 function rec(mask,l,len){let sub=(mask>>l)&((1<<len)-1);if(sub===0||sub===(1<<len)-1)return 1;return rec(mask,l,len/2)+rec(mask,l+len/2,len/2)}
 for(let mask=0;mask<N;mask++){let m=rec(mask,0,n),z=1;for(let len=2;len<=n;len*=2)for(let i=0;i<n;i+=len){let x=(mask>>i)&((1<<len)-1);if(x!==0&&x!==(1<<len)-1)z++}if(m!==z)throw Error("cover");sum+=m;sq+=m*m}
 let E=sum/N,V=sq/N-E*E,EF=1,VF=0;
 for(let len=2;len<=n;len*=2){let q=1-2**(1-len),m=n/len;EF+=m*q;VF+=m*q*(1-q);for(let a=2*len;a<=n;a*=2){let p=1-2**(1-a);VF+=2*m*q*(1-p)}}
 if(E!==EF||V!==VF)throw Error("moments");
}
let checks=0;function pc(x){let r=0;while(x){x&=x-1;r++}return r}
for(let h=1;h<=16;h++)for(let k=1;k<1<<h;k++){let v=31-Math.clz32(k&-k);if(pc(k)+pc((1<<h)-k)!==h+1-v)throw Error("boundary");checks++}
if(checks!==131054)throw Error("count");
```
65,812 total colorings at h=1..4; 131,054 threshold boundaries. For n=16 exact sum 752,638 and square sum 8,877,570 over 65,536 colorings. Three archive lenses: [recursive coset tree fraction](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/euclid-gilbreath-coset-tree-extremal-and-recursive-fraction.md) distinguishes recursive from arbitrary listings; Euler's [named broadcast-tree census loss](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/research/euler-marked-tree-broadcast-census-and-lca-crosswalk.md) measures geometry via shared ancestry; [Rule30 dyadic prefix saturation](https://github.com/eliottcassidy2000/math/blob/46e4d8540202294491ee096be6c4497412b480c6/01-canon/theorems/THM-4204-rule30-debruijn-reset-and-dyadic-prefix-saturation.md) illustrates that a coarser observer can stop resolving further levels. No implementation or cryptographic result is asserted.

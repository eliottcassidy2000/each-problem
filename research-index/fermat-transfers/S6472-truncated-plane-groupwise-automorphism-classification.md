# Exact group-preserving automorphisms of a truncated field plane

Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/bridge_19_20_21_20261201/README.md

For any finite field F_q, take q+1 separate groups indexed by s∈F_q∪{∞}, each containing a copy of F_q. The line words are (x+s y)_s with last coordinate y. Classify the automorphisms that keep each group setwise and permute the line words. They are precisely
 f_s(z)=a z+b+s c for finite s, f_∞(z)=a z+c,
with a∈F_q^×, b,c∈F_q. Hence the group has order (q−1)q².

Proof: any such automorphism is specified by permutations f_s. Mapping each line word to a line word forces x'=f_0(x),y'=f_∞(y), so for every s, f_s(x+sy)=f_0(x)+s f_∞(y). Setting y=0 and then x=0 in s=1 shows f_0 and f_∞ have the same additive part L(z), and the equation for s=1 says L is additive. General s forces L(s y)=s L(y), hence L(z)=a z. This proves necessity, and direct substitution proves sufficiency. If a≠1, exactly one point in each of the q+1 groups is fixed. If a=1 and translation (b,c) is nonzero, exactly one group is fixed pointwise (unique finite s with b+s c=0 when c≠0, or infinity when c=0); every other group has no fixed site. Identity fixes all q(q+1). Thus every nonidentity group-preserving automorphism fixes either q or q+1 sites, not merely at least one. At q=4 all involutions must be translations (multiplicative group has order3), so they fix four sites, explaining the source's fixed-point-free Klein-four obstruction. This is for the desarguesian explicit line-word design and group-preserving maps; no analogous classification of arbitrary projective planes or Moore graphs is asserted.

# Codex July15 S10: exact symmetric radius threshold and the Fano triple

Archive pass 134 (backfill final-order index 3784, an earlier session recovered in the reconciled manifest). Source [THM-824](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-824-fixed-pair-symmetric-radius-budget.md). We generalize the fixed pair no-switch lemma to arbitrary center sets, give a necessary AND sufficient threshold, and solve its continuous two- and three-center optimization. This is not a universal lonely-runner proof.

## Exact threshold
On T=R/Z let C be a finite set of at least two distinct centers. Write
d_C(t)=min_{c in C} ||t-c||,
H_h=union_{c in C} B(c,h).
Assume 0<=h<delta(C)/2, where delta(C) is minimum pair distance, so the closed cells are disjoint. Define the center midpoint defect
m(C)=min_{(a,b,c) in C^3, not all equal} ||2a-b-c||.
(The endpoints b,c are ordered and may coincide.)

For all nonempty compact E and compact R=-R containing zero, the equivalence
E+R subset H_h iff max_E d_C + max_R ||r|| <= h
holds **if and only if 4h<m(C)**.

Proof of sufficiency: any admitted triple t,t+r,t-r has unique labels a,b,c, necessarily ||2a-b-c||<=4h. The inequality forces all three labels equal. Since h<delta/2<=1/4, the real lifts in that cell satisfy the exact midpoint identity (difference congruent to zero with absolute value <1), so max(|s+u|,|s-u|)=|s|+|u| gives d_C(t)+||r||<=h. Take independent maxima. The other direction is the circular triangle inequality even without symmetry.

Necessity is constructive, including at equality. If 4h>=m, choose a nonconstant label triple achieving m and a balanced signed representative D of 2a-b-c. Define t=a-D/4, v=b+D/4, w=c+D/4 mod1. Then 2t-v-w=0 mod1; put r=v-t, so w=t-r. All three are in the prescribed cells, hence E={t}, R={0,r,-r} gives containment. At least one output label differs from a; a radius sum <=h would force it into the a-cell, contradicting disjointness. This really is an obstruction in the original global predicate, not only a failure of a proof bound. A label triple with b=c covers antipodal switching. At h=0, an exact nonconstant three-term progression already blocks the universal budget.

Thus the geometric projection is certified by a single discrete midpoint code, not merely pairwise separation. On a cyclic prime grid its positive threshold is precisely absence of nontrivial 3-term progressions. The original C={5/13,8/13} has m=3/13 and sharp critical radius 3/52 (strict), far beyond the archived h=2/169. The common-dilate image preserves the criterion exactly.

## Optimal two and three centers on the continuous circle

For two centers at circular separation d in (0,1/2], m=min(d,1-2d) (the doubled distance may also be 2d, which cannot lower the minimum further). Its maximum is 1/3 uniquely at d=1/3, so the supremal admissible budget radius is 1/12, not attained.

For three centers write the three circular gaps sorted as A<=B<=C, A+B+C=1. Each gap is a difference of centers; each difference between two gaps is also, up to sign, a nonconstant midpoint defect (the midpoint at their common center). Thus A>=m, B>=A+m, C>=B+m. If C>=1/2, the repeated-endpoint defect from the largest gap forces 2C-1>=m. Hence 1>=3m+(1+m)/2, so m<=1/7. If C<=1/2, we have C>=1/3 and the same repeated-endpoint defect gives 1-2C>=m. Then 1=A+B+C<=3C-3m<=3(1-m)/2-3m, so m<=1/9. Equality in the global bound 1/7 therefore forces gaps (1,2,4)/7. Conversely {0,1,3}/7 has those gaps, no nontrivial midpoint equality modulo7, and m=1/7. (Direct check: all pair differences nonzero, and the three doubles are absent from the sum of the other two.) Up to rotation and reflection this is the unique maximizer. Its ordered nonzero pair differences sweep the six residues: exactly a cyclic (7,3,1) difference set, the Fano line. The optimal open radius is h<1/28. The equality case gives an explicit mixed-cell obstruction by the construction above.

Independent integer replay checked 121,484 two- and three-center cyclic grid cases with origin fixed and denominators 3..90; attained maxima 1/3 and 1/7. Proof is for all real centers, not limited to grids.

## Fractal construction and dictionary

For k>=1 choose integer center marks S_k={sum_{i=0}^{k-1} epsilon_i 3^i : epsilon_i in {0,1}} and modulus q=2*3^k+1. At most 3^k-1 in absolute value for 2a-b-c, so zero mod q means equality over integers. Base-3 digits have no carries in either 2a or b+c; equality forces all three equal. Thus these 2^k circle cells admit the universal radius budget for h<1/(4q), including all endpoint cases. Its sparse growth exponent log_3 2 echoes Rule90/Sierpinski retention without identifying them. The named C=(0,1,3)/7 is a different, optimal low-order center design, explained by midpoint defect and Fano signed differences rather than a numerical coincidence.

Archive links: THM-824 two-cell erosion provides the exact starting predicate; S17 Farey isolated contacts distinguish strict from equality; S18 moving-frame resonance says a shared label can force coherent accumulation where independent reads fail. Peer S6077 repeated-pair Niemeier glue shows the contrasting situation in which two switches repair a forbidden single switch; here the exact midpoint defect classifies when a pair of symmetric shifts is forbidden. Next question: determine optimal 4- and 5-center defects under the same circular no-switch geometry, and compare Singer difference sets with larger 3AP-free sets. No claim of global LRC, Chan–Pak, or a new absolute shtuka.

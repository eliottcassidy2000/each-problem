# Adjacent-flip strong-card killer histogram, exact at all retained sizes

This combines [Shannon's carousel killer histogram](https://github.com/eliottcassidy2000/each-problem/commit/21b71214872689734585023c4d92cfd3784acb27) with [the adjacent-flip all-deletion enumerator](https://github.com/eliottcassidy2000/each-problem/commit/78eaa9eccac9b2ceae27b066f459ff85f0cff09d). Let n=2m+1, m≥2; reverse 0→1 in R_n and denote τ={0,1,m+1}. For retained size k≥4, among the positive H1 cards of the flipped tournament there are at most two killing single deletions (ones reducing H1 to zero). Put
   B=n binom(m+1,k−1), C=binom(m−1,k−3),
   P=binom(n,k)−n binom(m,k−1)−binom(n−3,k−3).
Then the exact counts with two, one, zero killers are respectively
   B−2C,
   (k−4)(B−C),
   P−(k−3)B+(k−2)C.
The surviving H1 maps are integral primitive. The formulas count positive H1 cards, not all strongly connected cards (some strong cards may already have H1=0).

Proof: every positive flipped card S has short circular gaps and does not contain τ. The same holds for all its positive subcards except possibly the gap condition, because no deletion can add τ. Thus its killer profile is exactly that in the original carousel. Start from Shannon's all-positive original counts B, (k−4)B, binom(n,k)−n binom(m,k−1)−(k−3)B. We must only subtract original cards containing τ, all of which are positive before the flip.

Let r=k−3. The τ gaps have sizes 1,m,m. Additional spots split into X⊆{1,...,m−1} between 1 and m+1, measured clockwise from 1, and Y⊆{1,...,m−1} between m+1 and 0, measured clockwise from m+1. Their total size is r. In a card containing τ, deleting an extra spot cannot kill the original winding since τ itself remains cyclic. Deleting 0 kills exactly if Y empty (merge its final gap with the length-one edge), and deleting 1 kills exactly if X empty. Deleting c=m+1 kills iff the merged gap exceeds m, which is exactly min(Y)>max(X), with default max(empty)=0 and min(empty)=m.

Since r≥1, if X or Y is empty there are exactly two killers; count =2 binom(m−1,r). If both nonempty, the only potential killer is c, and it kills iff every X offset is less than every Y offset. Choose r distinct offsets from m−1, then split the sorted list at one of its r−1 internal cuts; count =(r−1)binom(m−1,r). All other τ-containing cards have zero killers, count binom(2m−2,r)−(r+1)binom(m−1,r). Subtract the first two counts from original histogram and use total P for zero, producing the stated formulas. For k=3, each surviving directed triangle has all three sites killing and no other profile; the original formulas above were for k≥4. No claim on higher homology.

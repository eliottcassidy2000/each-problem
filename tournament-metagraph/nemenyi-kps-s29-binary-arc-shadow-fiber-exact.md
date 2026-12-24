# Exact arc-usage fibers of singleton/triangle SCC words

Pass 306, KPS 2026-11-13 S29. Source [THM-5154](https://github.com/eliottcassidy2000/math/blob/6d9b8a067d1356b203f15bc997d57140bce94d1c/01-canon/theorems/THM-5154-the-arc-usage-multiset-is-complete-up-to-run-slides-core-flips-and-converse-to-order-nine.md), including corrected audit. This extends the equal-Q word family of KPS S28 by exact arc-histogram refinement, not a full classification of strong tournaments.

Take an ordinal sum of a singletons S and b cyclic triangles C. Order n=a+3b; h=3^b Hamilton paths. n≥2 is read from histogram size binom(n,2), h from sum of weights/(n−1); a,b are therefore recovered. Every Hamilton path visits the SCCs consecutively in order, with 3 cyclic starting choices in each C. The nonzero histogram:
- three internal arcs per C at weight 2h/3;
- one seam per adjacent SS at h;
- three seams per adjacent SC or CS at h/3;
- nine seams per adjacent CC at h/9.
All other arcs use zero paths. These four positive weights, when present, are distinct. For b=0 only SS and for b=1 no CC appears. Thus the histogram determines exactly a,b and the counts x=SS, y=CC, z=SC+CS. Conversely those determine the entire histogram, including zero count by subtraction from binom(n,2). This statement includes all adjacency patterns: no nonempty-singleton-separator assumption.

Let r=a−x and t=b−y be the numbers of S and C runs. For positive a,b, |r−t|≤1 and z=r+t−1. If r=t the endpoint types differ and there are two initial letters; otherwise the larger run count determines both ends. Each word is obtained uniquely by alternating positive compositions of a into r parts and b into t parts. The exact ordinary count in the arc-usage fiber in this grammar is
U=(1+1[r=t]) binom(a−1,r−1) binom(b−1,t−1).
Converse reverses the word. If r=t then V=0. Otherwise the palindrome count V=P(a,r)P(b,t), where
P(A,2j)=1[2|A] binom(A/2−1,j−1) for j≥1,
P(A,2j+1)=binom(floor((A−1)/2),j) for j≥0.
For an even number of parts the other half is forced; for odd, any positive first-half composition with sum ≤(A−1)/2 determines a positive center. Hockey-stick gives the second binomial. If one letter absent the word is unique and self-converse. Merged count is (U+V)/2.

Replay: exhaust all binary words of length 1..14, bucket by (a,b,x,y,z), count ordinary words and literal reversal fixed points. 32,766 words, 658 mixed-type histogram buckets, every formula matched. This is a symbolic word replay, justified for literal tournaments by the SCC path factorization above.

## Sharp asymptotic scale within this grammar

Example a=b=2m, r=t=m: order 8m, the exact arc histogram admits 2 binom(2m−1,m−1)^2 ordinary classes and NONE self-converse. Thus merged ambiguity grows as Theta(16^m/m), despite full arc usage being much finer than Q. More generally total word count by tournament order obeys w_n=w_(n−1)+w_(n−3) and grows Theta(alpha^n), alpha^3=alpha²+1, alpha=1.465571231876... . The number of possible histogram profiles at fixed order is O(n²): choose b and r,t with |r−t|≤1. Pigeonhole and total-count upper bound show largest actual subfiber has nth-root limit alpha, unchanged from scalar Q, even with all adjacent-core seams read. This does not say every fiber is large.

The S28 support/multiplicity distinction now survives a stronger observer. The S274 named-seam charge tomography motivates recovering adjacency counts rather than path totals; S257 paired-edge modes explain why those counts forget run ordering; S286 positive-composition gap grammar explains the exact binomial loss. The score observer can repair this entire two-letter grammar (next pass concerns a different invariant), but the unrestricted arc-shadow Q question remains open.

## Literal positive activation barrier (four vertices)

Take C3⇒S and S⇒C3 on the same named four vertices. Both H=3 and all other full-slot coordinates agree. Under individual physical arc flips give energy |H−3|. Every neighbor of the initial board has H=1 (internal triangle flip) or H=5 (a single seam flip makes the unique strong order-four type), so no path can leave the initial board at energy below 2. Reversing the three seam arcs in succession gives H=3,5,5,3 and max energy 2; both intermediate boards are strongly connected. Thus the exact minimax absolute target-deviation barrier is 2, despite equality of Q and arc-usage histogram. This is a labelled example; the endpoints are converse and hence the same merged class. It is not a positive barrier for monotone H itself (the internal triangle flip lowers H). For an arbitrary common ordinal exterior, the H-product multiplies this restricted four-site barrier by the exterior H. Unrestricted global arc edits may bypass that scaled barrier and are not excluded here.
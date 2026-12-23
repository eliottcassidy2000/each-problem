# S233 continuation: reverse the growing rail to get 6525/12 width and optimize fixed overhead

Source [S233 weighted proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/graft/WEIGHTED_PROOF.md) provides three all-order physical full-interface loops, deletion orders 12K+10,28J+11,12T+11 and half-count increments 6525,1755,377 after composition, respectively. The original theorem grows the third rail with fixed K=12,J=28. Here we grow the FIRST rail, with the largest increment per added vertex. No new physical loop identity is assumed.

For ranges 0≤i≤K,0≤j≤J,0≤t≤T the source's same strong closure and reversed third index yield exact offsets 2(6525i+1755j+377t) from a base B_(K,J,T). All share the physical interface. Order is 12K+28J+12T+34.

## Optimized rectangle
Take J=57,T=134. The fixed rectangle of 1755j+377t covers every residue modulo 6525 exactly at least once. Its maximum R=150553. The source's residue-box lemma then supplies every integer in [R-6525+1,6525K+6525-1]=[144029,6525K+6524] as an offset divided by 2. Hence for K≥22 there are

6525K-137504 consecutive odd H values on 12K+3238 vertices.

At K=22 there are 6046 consecutive odds on 3502 vertices. At K=1000 there are 6,387,496 consecutive odds on 15,238 vertices, asymptotic width/order 6525/12 (rather than 377/12). This is an efficiency improvement within the three-loop family, not a bound on general tournaments. The baseline B_(K,57,134) is exactly the physical closure from the source with i=j=t=0 in the offset convention; no claim of freely tunable position.

## Why the overhead is minimal for these fixed rectangle residue banks
We have 6525=29*225, 377=29*13, gcd(1755,29)=1. Thus target residue modulo29 uniquely selects j0 in [0,28]. Necessary J≥28. Write j=j0+29z. After subtracting 1755j0 and solving the congruence modulo225, the t phase is shifted by 135z mod225, because 377*135 ≡1755*29 mod225 and 377 is a unit modulo225. The worst j0 has exactly m=1+floor((J-28)/29) available z values, starting at z=0. The T+1 consecutive t positions cover the entire circle iff T+1 is at least the maximum circular gap of {135z mod225:0≤z<m}. (More z only helps.) For m=1,2,3,4,5 or more, these gaps are respectively 225,135,90,90,45. They follow by sorting the at most five points, since gcd(135,225)=45. Therefore minimal J,T and fixed letter cost are:

m | J | T | 28J+12T
1 | 28 | 224 | 3472
2 | 57 | 134 | 3204
3 | 86 | 89 | 3476
4 | 115 | 89 | 4288
5 | 144 | 44 | 4560

Beyond five there is no gain. J between consecutive thresholds only raises the cost. This proves minimal FIXED overhead among rectangles using the first rail as growing direction and these two fixed loops, not optimality of the actual longest interval or a general optimal nonrectangular menu. Asymptotically no choice of all three varying lengths in this same offset box can have width per vertex exceeding max(6525/12,1755/28,377/12)=6525/12, since total half-range is 6525K+1755J+377T, at most that maximum times total letter cost (plus 1 for counting endpoints). The exhibited construction reaches the limiting bound, while the baseline can still be exponentially large.

## Exact selector and replay
Choose a residue representative r=1755j+377t from the fixed rectangle, e.g. the first in lexicographic enumeration. For target half-offset x in the interval, i=(x-r)/6525 is integral and in [0,K]. Verified all 6525 residue fibers in each of the five listed minimal rectangles, then every 6,921,109 target offsets in K=22,23,100,1000 using a physical in-range index triple. This is an exact selector for physical families whose identities and closure are proved in S233, not a literal full-graph enumeration at these large orders.

Connections: S229 mixed central switches demonstrate why repeating nontrivial cores scales spacing; here the moving loops keep core counts fixed while spending length. S231 two-context capacity separates width from placement; S220 prime-ribbon CRT distinguishes local lifts from absolute targets. Fermat S5989's physical +6/×7 ratio wall and Heraclitus total merger tariff both motivate optimizing the real cost instead of simply choosing the smallest endpoint rectangle. No arbitrary-target placement theorem.

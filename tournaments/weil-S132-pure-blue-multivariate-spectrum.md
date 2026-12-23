# S132: refining pure-blue count to its complete H/Aut/tiling distribution
[Historical S132](https://github.com/eliottcassidy2000/math/commit/56189f1c98f55acb70a9debb213351bda4aaba75) reports the {1,C3,T5} grammar through n11. The pinned [THM-2454](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2454-pure-blue-alphabet-and-center-law.md) explicitly records its later all-order proof (Oct20), which we use as a premise, not reprove here.

Each pure-blue class corresponds uniquely to a half-word of 1 and C3, mirror half-word, and center E∈{empty,1,C3,T5}. Put k=#C3 in the half and r its vertex sum. The half has k parts of size3 and r−3k singleton parts; hence binom(r−2k,k) possible words. Over canonical ordered SCC join both H and |Aut| multiply; T5 has H15, Aut5, tc3. Thus for each n, the COMPLETE inventory:
* even n=2r: (H,Aut,tc)=(9^k,9^k,1), multiplicity binom(r−2k,k);
* odd n=2r+1: (9^k,9^k,1) with multiplicity binom(r−2k,k) (center1);
  (3·9^k,3·9^k,1) multiplicity binom(r−1−2k,k) (centerC3);
  (15·9^k,5·9^k,3) multiplicity binom(r−2−2k,k) (centerT5).
Convention invalid binomials zero. The three odd H supports are disjoint by 5-divisibility and parity of 3-valuation. Thus H determines both center type and k exactly, but not the actual ordered half-word. For n=11 r=5, k=0,1 give [1×1,9×3], C3 center [3,27×2], T5 center [15,135]. n12 r6 gives [1,9×4,81] as historical census. n13 r6 gives odd inventory [1,9×4,81,3,27×3,15,135×2].

The multivariate class series with X marking H powers through H^s, Y marking |Aut|^t, and U marking tc^v is more naturally written as moment generating series (parameters s,t,v real):
 Σ_n z^n Σ_{class} H^s Aut^t tc^v =
 (1+z+3^(s+t)z³+15^s 5^t 3^v z⁵)/(1−z²−9^(s+t)z⁶).
This is exact algebra of the all-order grammar. Sum of inverse-Aut weights times n! is the count of labelled boards; summing H-weight is Hamilton-path-biased class mass, distinct from class count and labelled mass. The source's p=11 carousel value1729 is unrelated to the pure-blue alphabet, so not folded into this grammar. The exact inventory connects S169 spaced Pascal ranks, S159 Fibonacci cycle gas, and the historical S1 weighted vs simple metagraph distinction.

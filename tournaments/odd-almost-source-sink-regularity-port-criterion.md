# S20o: odd-order almost-source/sink regularity criterion

[Source S20o](https://github.com/eliottcassidy2000/math/commit/36a1380f24d814c5069d73bce306ec51483f7c32), both message files read. The source incorrectly generalizes the regular-inner condition from a special reversal branch to the entire score class.

Let n=2k+1, k>=2, and scores be (1,k,...,k,2k−1) with distinct extremes T,S. Let I be the remaining 2k−1 vertices.
* If T→S then S beats every member of I and every member of I beats T. Hence each inner score is k−1, and the inner tournament is regular.
* If S→T then S has a unique loss to a∈I and T wins uniquely against b∈I. For each i∈I the inner score is k−1−1_(i=a)+1_(i=b). Thus regular iff a=b. (If a≠b, the scores are k−2 at a, k at b, and k−1 elsewhere.)

Both types actually exist for every odd n>=5: start with any regular I, choose a=b for the regular branch, or reverse the inner edge a→b to form the desired nonregular score pattern, then attach the boundary according to the formulas. Thus the source's claimed universal recursive regularity fails already at n=5. Direct enumeration of all 1024 labeled five-boards gives regular inner and S→T 120; regular inner and T→S 40; nonregular inner and S→T 120, matching the source's observed data.

For the reversed branch the correct identity for ALL inner tournaments is H(full)=3H(I)+C2(I), with C2 the number of ordered covers of I by two nonempty directed paths. Indeed the module orientation is I→T→S→I. If T is not last, its successor must be S; if S is not first, its predecessor must be T. The three configurations with a single contiguous inner path are TS followed by I, I followed by TS, and S followed by I followed by T. In the remaining case TS is strictly internal, splitting I into an ordered two-path cover. The latter may have a backward arc between parts, so deleting TS need not leave a Hamilton path. Equivalently H(full)=n H(I)+K(I), where K counts the covers with a backward connecting arc. At n=5 the cycle has C2=6 and H=3, giving H(full)=15; at n=6 the 1122 inner has H=5 and C2=22, giving H(full)=37. This is a two-port count, not a scalar recurrence from inner H alone.

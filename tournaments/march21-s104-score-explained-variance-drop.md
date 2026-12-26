# S104: score sufficiency tends upward in the limit but is not monotone

Independently enumerate the uniform labeled model: construct every tournament code at n=3 through 6, read sorted outdegrees, and count Hamilton paths by subset/endpoint DP. For each score fiber store its count a, Hamilton sum b and squared-Hamilton sum c. Its contribution to unnormalized within variance is c−b²/a. Total unnormalized variance is sum H²−(sum H)²/2^binom(n,2), so the explained fraction is one minus the ratio.

At n=3 and 4 the read explains all variance. At n=5 the totals are 18240 and 3840/7, giving 129/133, exactly the [archived S104 value](https://github.com/eliottcassidy2000/math/commit/9661b7a487cce8dc66480fce9e03414e9de5a8d4). At n=6 the totals are 4792320 and 15108864/77, giving 460807/480480, strictly smaller than 129/133. Thus the explained fraction drops between these two consecutive orders, despite its proved limit of 1. This refutes a monotone reading of the older compression conjecture, not the asymptotic theorem.

Nonconstant n=6 score fibers (score digits; a,b,c):
122235;1680,20880,262800
112344;2880,46080,740160
122244;1680,36720,815760
122334;8640,247680,7237440
023334;1680,20880,262800
113334;1680,36720,815760
222234;2400,84960,3016800
222333;2640,113040,4844880
123333;2400,84960,3016800
All other fibers have c=b²/a. At n=5 only 12223 is nonconstant, with (280,3480,43800). The computation uses labeled multiplicity, not equal weighting of isomorphism classes.
# S111d transfer: exact failure classification of the birthday correction

Actual [S111d](https://github.com/eliottcassidy2000/math/commit/220176ad6ea0fb170f10f14169c85549363b947a) proposes factor C(g)=1-(1-1/g)^g for every k>=3,g>=2, based on n<=9. The earlier [positive shell injection](https://github.com/eliottcassidy2000/each-problem/commit/7fff8c2190c60b32bec48571a5cfe05011f0f349) gives the exact ratio T(g,k)=B(g,k)/(2g^k). This note proves the patch matches precisely two nontrivial (g,k) pairs, not just a counterexample at n=10.

For k=3, T(g,3)=2/3+1/(3g²). Equality to C(g) is equivalent to (1-1/g)^g=(1-1/g²)/3. At g=2,3 both equalities hold by rational arithmetic. At g=4,5 the left is strictly greater (81/256>5/16;1024/3125>8/25). For g>=6 it is greater than 1/3 because (5/6)^6>1/3 and x log(1-1/x) strictly increases for x>1: its derivative log(1-1/x)+1/(x-1)>0 by integrating 1/(1-u) from 0 to 1/x. Thus for all g>=4,k=3 the patch UNDERESTIMATES the true shell. At n=10,g=4,k=3 this predicts 175/2 instead of exactly 88.

For k>=4 and g>=2, T(g,k)<=1/2. Indeed T(g,4)=1/3+2/(3g²)<=1/2; T(g,3)<=3/4. The exact recurrence from transfer 608 gives
(k+1)T(g,k+1)=2T(g,k)+(k-1)T(g,k-1)/g².
It gives T(g,5)<= (1+9/16)/5=5/16<1/2; induction then gives T<=1/2 at every k>=4. On the other hand C(g)>1-1/e>1/2, using log(1-1/g)<-1/g. Thus the patch OVERESTIMATES every such shell, including n=10,g=2,k=4. The two opposite errors could partially cancel at a fixed n; this classification refers to individual degrees. The unpatched k=1,2 or g=1 clauses are correct.

The true acceptance probability is the injection's event that a random length-k word on g labels has every repeated label in one run and its run permutation lies in the selected relative sign bank. It is not the event that g independent choices hit a prescribed label. For fixed k, T tends to 2^(k-1)/k! as g grows, whereas C tends to 1-1/e. Thus the birthday / Szele coincidence at two small shells is isolated. No deterministic high-degree estimate follows.

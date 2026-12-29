# The locked-pair resonance can reverse at the same binding phase

Source [klein S67](https://github.com/eliottcassidy2000/math/commit/c435063c4a02e644b6e8894a3ff0bab6685cd4eb). Fix finite interval core L of positive measure, offset d>0, and width p=2h<=1/2. As W→∞, the conditional centered covariance of D_W,D_(W+d) tends to
    C(d)=1/|L| int_L [(p−||dt||)_+−p²] dt.
Proof: average over Wt phase cell by cell. The slow phase dt changes by <=d/W on a cell; at most O(d/W) of cell fraction can change the shifted danger indicator (two moving endpoints). The missing end cells contribute O(number of components/W). Thus the limit is exact with error O(d/W + components/(W|L|)) for fixed L,d. The inner phase overlap is the circular interval overlap (p−||dt||)_+. The centered marginals tend to zero, so either standard centered covariance or the p-centered joint integral has that limit.

Its periodic primitive on [0,1] is
    J(x)=p min(x,p)−min(x,p)^2/2+max(0,x-(1-p))^2/2−p²x.
The limit is exactly sum of J(db)−J(da) at fractional endpoints, divided by d|L|. For the literal core {1,...,12,182} at h=1/14, use the 24 rational intervals from [single correction](https://github.com/eliottcassidy2000/each-problem/commit/ca41fc704fa3963ca9d624eb725100239bacfb8f). At d=13:
    C(13)=71991943/719810784 > 0.
At d=196=13+183:
    C(196)=−14563/2044917 < 0.
At d=379=13+2*183:
    C(379)=5437403/8955827608 > 0.
These are exact signed fractions. To replay use Q=5045040, mass numerator M=120562, P=Q/7, integer primitive V(x)=49(2P min(x,P)−min(x,P)^2+max(0,x−(Q−P))²)−2Qx; sum endpoint differences at (d*r modQ) and divide by 98 Q M d. Unlike the approximate 13-lattice description, physical difference sizes affect even the sign in the limiting pair covariance. Locking at offset13 remains real, but the entire finite binding-phase histogram is not a sufficient invariant. This concerns a fixed core and pair only; it does not construct a multi-far counterexample to LRC.
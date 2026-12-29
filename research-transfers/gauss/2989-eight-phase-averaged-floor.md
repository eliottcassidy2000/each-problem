# An unconditional eight-offset c-averaged gap floor

Source [July 1 S30](https://github.com/eliottcassidy2000/math/commit/86cf614ba865c4b928c08c840559bf2f90390fe5), c-ruler and Fubini gap ledger. Let k distinct integer offsets a_i, and x,c independent Haar on T. Put C=# indices with ||a_i x−c||<1/14. Its all-safe probability is the integral of the free-gap functional F(x)=sum_gaps(gap−1/7)_+. This is its P-free layer, not the adversarial joint core.

All pairs of phases are independent Haar, since the map (x,c) to any two is an integer torus endomorphism of nonzero determinant. Consequently E C=k/7 and M2=E(C)_2=k(k−1)/49.

Every distinct triple has danger probability ≤1/98. To see this, order offsets a<b<d, and divide their two successive differences by their gcd, obtaining coprime r,s>0; q=r+s≥2. Condition on the endpoint phases, independently Haar. The middle phase has q equally likely lifts at spacing 1/q: parameterize x by the endpoint difference, then the subgroup image of the b−a difference has order q. At most ceil(q/7) of these lifts fall in the danger interval (except null endpoints). Since ceil(q/7)/q≤1/2 for every q≥2, the triple probability is at most (1/7)^2/2. Equality is attained for arithmetic progressions; conditional middle phase is one of two midpoint lifts, precisely one in the arc when endpoints are in it. Thus M3≤k(k−1)(k−2)/98.

For 1≤C≤k the polynomial P(C)=(1−C)(k−C)/k is nonpositive, and P(0)=1. Hence
  P(C=0)=1−E C+M2/k+ E[(C−1)(k−C)1_{C>0}]/k.
The last expectation is at least ((k−2)M2−M3)/(k−1), since C≤k−1 wherever (C−1)(k−C)>0. Therefore for k≥2,
  P(C=0) ≥ 1−k/7+(k−1)/49+(k−2)/98.

At k=7 this gives 17/98; at k=8 it gives **3/49**, larger than the archived witness constant 14249/252252. The k=8 bound proves the P-free eight-offset layer absolutely, without a bounded search or phase approximation, although it says nothing by itself about restriction to a fixed safe core G_P or the higher nine-through-thirteen-offset ledger. Precisely those joint restrictions remain open.

All steps are finite probability identities on the physical torus. This does not prove hpartA or LRC14.

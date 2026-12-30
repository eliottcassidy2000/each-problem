# Arbitrary additive pattern lifts acquire exact near-half clearance

Source [oracle S560o, HYP-2067](https://github.com/eliottcassidy2000/math/commit/fd2e50eb655d054507b0d3df2656a615cd64cd2c): its sampled positive correlation between restricted sumset excess and clearance does not establish a deterministic monotonicity or a joint-extremum proof. In fact translating all speeds preserves the restricted sumset cardinality and, when the translation is a multiple of the wheel, preserves every tested divisibility bit, yet can change clearance dramatically. The following exact eventual theorem generalizes the [high consecutive interval](https://github.com/eliottcassidy2000/proven-conjectures/commit/d40eb398be26802d9495b8bf1cc84a4ed554d5c6) to any fixed additive pattern.

Let W_0={0=w_1<w_2<...<w_k=W}, k>=2, d=gcd(w_2,...,w_k)>0. For an integer translation a>0, let V=a+W_0. Assume gcd(a,d)=1, precisely the primitive condition. Write e_i=w_i/d and choose integers c_i with sum c_i e_i=1; put R=sum|c_i|. Such a finite Bezout register depends only on the pattern.

If d even, a is odd and all speeds are odd. Hence M(V)=1/2, with unique maximizing time 1/2 modulo1 (if every v t=1/2 mod1 then 2t times every speed is integral, so primitivity gives 2t integral and t cannot be zero).

If d odd, define
\[
\epsilon_0=\frac{W}{2d(2a+W)}.
\]
Whenever ε0<1/4 and 2R ε0 W/d<1/2, the exact clearance is
\[
M(V)=\frac12-\frac{W}{2d(2a+W)}.
\]
The conditions hold for every sufficiently large primitive translation a. The two maximizing times modulo1 are obtained by choosing h modulo d with a h ≡(d±1)/2 mod d and displacing h/d toward the missing half phase by ±1/[d(2a+W)]. For d=1 these are directly ±1/(2a+W). For odd d>1 the anchors are distinct and reflection exchanges the two times.

Proof of lower bound. For d odd and gcd(a,d)=1, the common phase at t=h/d can equal either (d−1)/(2d) or (d+1)/(2d). Shift by δ with the appropriate sign, |δ|=1/[d(2a+W)]. Then all phases lie between the endpoint phases from speeds a and a+W, with their midpoint exactly1/2 and their width W|δ|=2ε0. This gives the claim at both displayed times, also for d=1 where the two nearest real lifts of the integer anchor are chosen on opposite sides of half.

Proof of upper bound. At any contender with clearance≥1/2−ε0, write ε=1/2−clearance≤ε0. All phases y_i belong to [1/2−ε,1/2+ε], so ||e_i d t||<=2ε. The Bezout relation yields ||dt||<=2Rε. Choose integer h and δ=t−h/d with |δ|<=2Rε/d. Thus |w_iδ|<=2RεW/d<1/2, and each y_i−y_1 is congruent to w_iδ mod1 and has absolute value<=2ε<1/2, so it equals w_iδ exactly. Consequently W|δ|<=2ε. The average of the endpoint phases y=(y_1+y_k)/2 lies within ε−W|δ|/2 of1/2, and equals a h/d+(a+W/2)δ−m for some integer m. Since d is odd, every such anchor a h/d−m has distance at least1/(2d) from1/2. Hence
\[
\frac1{2d}\le |a h/d-m-1/2|
\le \epsilon-W|\delta|/2+(a+W/2)|\delta|
\le\epsilon(2a+W)/W.
\]
This forces ε≥ε0. Equality requires W|δ|=2ε0, the midpoint exactly1/2, and an anchor at distance1/(2d), precisely the two stated times. This proves the theorem.

## Joint-extremum consequence

The restricted sumset of a translated pattern is shifted by 2a, so cardinality and all pair multiplicity data are unchanged. For any fixed wheel L, translating by a multiple of L preserves the entire divisor-coverage register up to that wheel. To also preserve primitivity, translate a primitive original pattern by multiples of lcm(L,d).

In particular choose W_0={0,1,...,n−2}, wheel L=lcm(1,...,n), a=mL, m>=1. The speed set is primitive, has the minimum possible restricted pair-sum size 2n−5 (the elementary increasing chain a_1+a_2<...<a_1+a_k<a_2+a_k<...<a_(k−1)+a_k witnesses the lower bound) and **covers every modulus <=n** because a is divisible by each. Yet its exact clearance is a/(2a+n−2)→1/2. This set simultaneously reaches both additive minimum and full divisor-coverage maximum but is very loose. The proposed implication from those two extrema to the floor of LRC is therefore false without other geometric data. Neither the two scalar reads nor even the full pair multiset up to translation determines clearance. This does not refute LRC; it supplies a precise height-lift obstruction and a general clearance theorem for large pattern translates.

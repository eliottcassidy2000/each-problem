# An exact finite-moment collision and an independence compiler for covering-depth polynomials

Source [claude S603, HYP-2153](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68927-L68932). The identity between depth probabilities and overlap moments is exact, but the universal claim that every bounded-order moment bank fails to distinguish actual *natural-threshold* Lonely Runner tightness needs a construction in the geometric class. We distinguish actual and abstract witnesses and give an exact modular independence compiler.

For k moving speeds and threshold θ, let Z(t) be the danger depth, P(z)=E z^Z and M_j=E binom(Z,j). The binomial theorem gives
\[
P(z)=\sum_{j=0}^k M_j(z-1)^j,\quad P(0)=\sum_j(-1)^jM_j.
\]
This is a probability generating polynomial and an overlap transform. Its zero cell is the strictly safe measure; at a tight boundary p0=0 still permits individual weak witnesses.

## 1. Actual natural-threshold witness

Take three moving speeds, θ=1/4. The tight set A={1,2,3} and loose set B={1,2,6} have exact depth distributions
\[
P_A(z)=(8z+2z^2+2z^3)/12,\quad
P_B(z)=(1+5z+5z^2+z^3)/12.
\]
These follow by counting the 24 open cells with endpoints j/24; their depth histograms are respectively [0,16,4,4] and [2,10,10,2]. Both have M1=3/2 and M2=2/3, but M3=1/6 versus1/12. Their difference is (1−z)^3/12 (P_B−P_A). Thus even the exact first two unnamed overlap moments do not decide tightness in this concrete geometry. A's weak witness t=1/4 exists and maximum=1/4 by the four-point gap; B has safe mass1/12, so its maximum is strict above1/4.

## 2. Full arithmetic independence compiler at fixed rational threshold

Let θ=a/b∈(0,1/2) be rational and V,W two finite positive integer speed banks. Set D=b lcm(V). On every open interval [j/D,(j+1)/D], the named danger vector of V is constant (all its endpoints are on this grid; ignore endpoints of measure zero). Choose positive integer M divisible by D. The entire named danger vector of M W over each such cell is periodic with period1/M and visits an integer number M/D of its periods. Its conditional distribution is therefore exactly its unconditional distribution, regardless of the old vector. Thus the two actual vectors are independent under uniform t; if the speed sets are disjoint, the union depth polynomial is exactly P_V(z)P_W(z). Choose M sufficiently large to ensure disjointness. This is finite periodic counting, not an approximation or an assumption of independence of rationally related speeds.

Apply this inductively with each new multiplier a common multiple of all possible preceding endpoint denominators to obtain m mutually independent actual scaled blocks, each independently chosen as A or B at the fixed threshold1/4. Scale changes no single block's polynomial. For an ensemble uniformly selecting the even number of B blocks or uniformly selecting the odd number of B blocks, the difference of the mean depth polynomials is
\[
P_{\rm even}(z)-P_{\rm odd}(z)=2^{1-m}(P_A(z)-P_B(z))^m.
\]
Hence their first 3m−1 factorial moments agree exactly. Only the all-B block choice has positive p0; it lies in exactly one of the ensembles. All remaining choices contain a tight block and have zero positive safe measure. Consequently the ensemble means have different zero cell even with arbitrarily many matching moments. This is a concrete integer-speed realization of arbitrarily high moment blindness for *ensembles at a fixed threshold*, not a pair of single speed sets at the larger natural threshold1/(3m+1).

## 3. Abstract natural-mean obstruction

For any fixed r>=1 choose q>=max(4,r+1), and k>=q. The Bin(q,1/2) law conditioned on even versus odd has generating-polynomial difference 2^{1-q}(1−z)^q, hence matches factorial moments through order q−1; only even has p0>0. Both means are q/2. Mix each law with the same atom at depth1, giving weight a=(2k/(k+1)−1)/(q/2−1) to the parity-conditioned law. Then 0<a<1 and both distributions have the correct natural coverage mean2k/(k+1), still match r moments, and still differ at zero. They are honest probability laws on {0,...,k}, not claimed to be geometrically realizable by individual LRC speed sets.

The results clarify the Vitali-style boundary: matching finite moments is insufficient in probability space and in these physical examples/ensembles, but a general exact natural-threshold geometric realization for any order remains a separate problem. They also give a practical independence construction for marked speed banks, with a known exact arithmetic multiplier rather than a heuristic decorrelation assumption.

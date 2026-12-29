# A one-bank arithmetic gate for strong cores beyond the eight-site census

This answers the extension question from the [height-below-75 core bank](https://github.com/eliottcassidy2000/each-problem/commit/8b4c3304c6025950618bf94b4598d6edc8a3318b). The plain two-apex cyclic wrapper around an m-vertex tournament cannot give low new values at order nine: its value is H(X)+F2(X)≥1+2^m since all subset Hamilton counts, including on the empty set by convention, are at least one. At m=7 this is 129. The following one-apex contact bank beats that floor without enumerating nine-site tournaments.

Take transitive labels 1→⋯→m, and add a,b with a→b and b→i for all old i. Let C be any subset of {1,…,m−1}; set a→i exactly for i in C, and otherwise i→a. The cycle 1→⋯→m→a→b→1 is unchanged throughout. Put c_i=1[i in C], c_m=0. Then the unrestricted count is exactly
```
H(C)=2^m+1 − Σ_{i=1}^m c_i·2^(i−1)
     + Σ_{i=2}^m c_i(1−c_{i−1})
     + Σ_{1≤i<j≤m} c_i(1−c_j)·2^(j−i−1).
```
The expression is a quadratic signed address read and evaluates in linear time by maintaining Q_j=Σ_{i<j}c_i·2^(j−i−1), so Q_(j+1)=2Q_j+c_j.

**Split by the literal position of b.** Its only possible incoming arc is from a. When they are consecutive, the old vertices split into a prefix and suffix, each increasing. Every subset may be the prefix except one whose maximal element i belongs to C. There are 2^(i−1) such subsets for each i, giving the first term and its correction. All other paths start at b. The path b,1,…,m,a is valid and contributes one. Otherwise a has a successor i in C, and all old vertices smaller than i are forced into the prefix between b and a. If the prefix maximum j is greater than i, then j must lie outside C, and there are 2^(j−i−1) assignments of the intermediate labels. If the prefix contains no labels larger than i, it is legal exactly when i>1 and i−1 is outside C (if the prefix is empty, b→a is forbidden). This is the remaining sum. These cases exhaust all paths.

At order nine the 64 binary masks yield exactly 31 heights
```
81,85,91,97,99,103,107,115,117,121,123,127,129,139,141,143,
145,151,157,159,165,169,171,179,187,191,195,201,213,219,227.
```
For example C={4,5,6} gives 81, and C={6} gives 99, with the same named Hamilton cycle. Independent full subset DP checked every mask for m=2,…,9 (510 states). This is an explicit arithmetic supply of strong cores, not an exhaustive classification of order nine or an assertion about all heights outside its image.

Three archive comparisons: [dilation-normalized census](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16450-L16459) distinguishes a finite checked family from an unrestricted minimum; [mirror components and terminal certificates](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L37655-L37664) motivates pricing the named maximum of a prefix; [transitive proof-carrier order](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69373-L69382) illustrates keeping a literal ordered core separate from the larger system.

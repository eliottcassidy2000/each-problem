# The only independent two-swap spine digit is a consecutive four-site nest

Use the [one-apex curvature](https://app.slack.com/archives/C0CR5PHT4LR/p1798305969140669), w(d)=2^(d−1)+1_(d=1), with mixed partial −w. A balanced swap flips opposite-directed contacts at two sites, so each of two disjoint swaps has sign pattern (+,−), up to an overall sign. Label the four sites in increasing order a,b,c,d with positive gaps x,y,z. The three pairing shapes give the following signed sums, up to sign:

- Separated (a,b),(c,d): w(x+y)+w(y+z)−w(x+y+z)−w(y), negative. The pure exponential contribution is −2^(y−1)(2^x−1)(2^z−1); the only possible correction is the extra −1 at y=1.
- Crossing (a,c),(b,d): w(x)+w(z)−w(x+y+z)−w(y), negative. Indeed 2^(x+y+z−1)≥2^(x−1)+2^(z−1)+2 for positive gaps (minimize at y=1 and then at x=z=1). The corrections in w(x)+w(z) total at most two, while w(y)>0.
- Nested (a,d),(b,c): w(x)+w(z)−w(x+y)−w(z+y). The nondecreasing w is strictly increasing except w(1)=w(2)=2. Hence this vanishes exactly at x=y=z=1.

So the only zero mixed partial between two disjoint balanced swaps is the outer/inner pair on a consecutive four-site block. Three disjoint balanced swaps cannot give independent affine digits: both potential partners of one swap would require the same consecutive block, and the other pair of sites is unique (even when the fixed swap is the inner pair).

Actual nonzero digit check: the four-site increasing transitive spine with apex out-mask 0011 (bits indexed from the least significant end) gives H=11. Flip the outer bits for H=3 or the inner bits for H=9, or both for H=1. Thus the nested exception gives the affine cube 1+8u+2v and is not just a zero cross term between dormant moves. Independent direct subset/endpoint DP gives the four counts. These are restricted one-apex spine statements, not a general obstruction to Chan–Pak.

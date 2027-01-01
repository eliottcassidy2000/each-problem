# A first non-tensor digit costs exactly a factor of two

Let L be transposed binary Pascal on 2^k digits, R its reversal, and W(u)=|u| |Lu| |Ru| with Hamming weights. For k≥2 the first two nonzero values are **2^k and 2^(k+1)**. The latter is attained only by the two-axis anti-diagonal 0110 tensored with arbitrary one-axis factors 10,01,11 on all other digits. Thus exactly binom(k,2) 3^(k−2) words lie there. This extends the [three-read uncertainty bound](https://github.com/eliottcassidy2000/each-problem/commit/7610766203ccae64b29510438835855d0c7f684f).

Split on any digit, write u=(a,b), c=a+b over F₂. Let x_v,y_v,z_v be the three weights of a half-word v, with X,Y,Z those of u. Then

    X=x_a+x_b ≥ x_c,    Y=y_b+y_c ≥ y_a,    Z=z_a+z_c ≥ z_b.

If one half-word among a,b,c vanishes, a one-axis tensor factors off and W doubles. Otherwise multiply **all three** child products. AM–GM and the three displayed triangle inequalities give

    W(a) W(b) W(c) ≤ (X³/4)(Y³/4)(Z³/4) = W(u)³/64.

Each child costs at least 2^(k−1). Thus W(u)≥4·2^(k−1). This also proves the first minimum and forces first minimizers to be subcubes by induction from k=0. A non-subcube has a genuine three-live split after removing one-axis factors.

Equality at a genuine split requires all three children to be subcubes. Also x_a=x_b=x_c/2, y_b=y_c=y_a/2 and z_a=z_c=z_b/2. Hence a,b are disjoint half-sized subcubes of c, so they are its two complementary faces on a single free digit j. (Two different codimension-one directions would intersect.) On j, L gives weight 2 for singleton 1 and 1 for singleton 0, while c's free factor gives 1. Thus a fixes j to 1 and b fixes it to 0. The pair of the splitting digit and j is exactly the anti-diagonal, with all other axes unchanged. Conversely its three weights are (2,2,2), so it attains the claimed product after tensoring. The two nonfactorable digits identify the pair uniquely.

For a prescribed active site i only opposite bit pairs of i may be the joint. Hence p=popcount(i) gives exactly p(k−p) 2^(k−2) second-layer words containing the mark. In particular neither extreme corner can lie in the second layer. This is a binary support theorem, not an integer switching estimate.

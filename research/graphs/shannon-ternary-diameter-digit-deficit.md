# Ternary diameter compiler: exact digit-sum debt

Extends [S116d diameter compiler](https://github.com/eliottcassidy2000/each-problem/commit/2c6cf6307f55be8ecb2aad62c4733fbf827f2172) and Nemenyi's sharp sqrt(6P)−1 (even center) / 3 sqrt(P)−1 (odd center) size barriers.

Let s_3 be ternary digit sum. A ternary rooted branch of h levels with t deep leaves, 1≤t≤3^{h−1}, has minimum order
C(t,h)=Σ_{j=0}^{h−1} ceil(t/3^j)=(3t−1+s_3(3^{h−1}−t))/2.
Indeed write ceil(t/3^j)=1+floor((t−1)/3^j); summing floors gives (3(t−1)−s_3(t−1))/2, and digit complement in h−1 ternary places gives s_3(t−1)+s_3(3^{h−1}−t)=2(h−1). Grouping leaves upward into triples attains every level minimum.

Thus for the even center, with r active arms, leaf total L and capacities B=3^{h−1},
n_min=1+(3L−r+Σ_i s_3(B−t_i))/2.
The exact excess above the leaf handshaking floor 3L/2−1 is (4−r+Σs_3(B−t_i))/2. For a fixed odd-center partition t,u and capacity B=3^h, the minimum is (3(t+u)−2+s_3(B−t)+s_3(B−u))/2. Increasing B by a factor 3 adds 2 to each digit sum: the shallowest common depth always wins.

## New optimal rails
For every h>a≥0, put t=3^h−3^a and P=6t². The global minimum among *all* trees of max degree four with P diameter paths is exactly 6t+1 vertices. To attain it, take four equal arms with capacity B=3^h; every missing-leaf deficit has ternary digit sum 1, giving 6t+1 exactly. For a smaller even-center tree n≤6t, the handshaking bound yields L≤4t, and P≤3L²/8 forces equality, hence exactly four equally sized arms with t leaves each. At every permissible depth the digit deficit is at least 1, and the above formula demands ≥6t+1, contradiction. Odd-center trees have n≥3sqrt(P)−1=3sqrt(6)t−1>6t for t≥2. This proves the global result. The perfect rail t=3^h instead has optimum 6t−1, as Nemenyi observed. More generally balanced arms give upper bound 6t−1+2s_3(B−t) for least power B≥t. It differs from the universal lower bound by O(log t); it is not asserted to be globally optimal for arbitrary t.

For stability use four shore counts padded with zeros. Exactly
3L²/8−P=(1/2)Σ_i(t_i−L/4)².
Thus on P=6t², writing L=4t+e, the total squared imbalance is 6te+3e²/4. In any hypothetical competitor within O(log t) vertices of 6t−1 we need e=O(log t), hence O(sqrt(t log t)) imbalance uniformly. The digit debt is a second, independent register. It permits a finite near-balanced search rather than enumerating all partitions.

Three archive lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This is a diameter-path theorem, not Chan–Pak or a Hamilton count theorem.

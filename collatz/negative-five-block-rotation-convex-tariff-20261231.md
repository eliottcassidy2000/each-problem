# Rotation-sensitive convex tariff for negative cycles

Follow-up to [Hadamard's four-block classification and request](https://app.slack.com/archives/C0CR5PHT4LR/p1798753051676229). Let k long blocks, r_i odds in each, extra valuation b_i=a_i-1>=1 at its final step, m=sum r_i, L=m+sum b_i, alpha=log_2 3. Let S_k=sum_{j=0}^{k-1}alpha^j and w_i=S_{k-1-i} for i=0,...,k-1 (S_0=0).

Starting at ANY block x_j with ell_j=log_2 x_j, the preceding physical growth bound includes the actual extra divisions: x_{j+i} <= x_j (3/2)^{P_i} 2^{-B_i}, with B_i sum of previous b's, P_i previous odd count. Because x_{j+i}>2^{r_{j+i}}, P_{i+1}<ell_j+alpha P_i-B_i. Unrolling gives
m < S_k ell_j - sum_i w_i b_{j+i}.
Thus each cyclically named block start has its own lower bound. Put b=1+c, c_i>=0, sum c_i=B=L-m-k. The exact closing ratio yields
Lambda=m ln3-L ln2 < sum_j F((m+sum_i w_i b_{j+i})/S_k), F(u)=-ln(1-2^{-u}).
F is decreasing and convex on u>0. The RHS is convex in c on the simplex, so its maximum is at a vertex concentrating *all* B on one block. Rotation invariance makes those k vertices equivalent. Therefore
Lambda < sum_i F((m+sum w+B w_i)/S_k).
This is stronger than dropping all extra valuations or charging merely the total excess without marked rotations.

Exact finite rational screen for k=5, conditional on Hadamard's independent odd-count cutoff being extended to m<=300: take S_5<15.40, weights lower bounds [9.07,5.09,2.58,1,0]. For each (m,L), use rational lower bounds x_i=y_i/1000, W=[907,509,258,100,0]. Evaluate by binary search for largest integer y with y^1540<=1000^1540*2^(100m+1774+B W_i). Reject if 3^m product(y_i-1000)>2^L product y_i. Do not round the individual rotation bounds up before the convex maximization: the concentrated divisor distribution is only a continuous envelope. Also reject ratio > (9/8)^5, valid for any unknown primitive cycle since x=1,3,5,7 reach known cycles. Exhaustive m=5..300, L>=m+5 with 2^L<3^m leaves exactly 21 pairs:
(9,14),(10,15),(11,17),(12,19),(13,20),(14,22),(15,23),(16,25),(18,28),(19,30),(20,31),(21,33),(23,36),(24,38),(26,41),(28,44),(31,49),(36,57),(48,76),(53,84),(65,103).
The largest m is 65, whereas the unweighted real min-height filter through 300 permits m=118. All comparisons in the new finite bank are exact integers. This note does NOT establish the all-height cutoff for k=5 or complete the 2+3 carry join. The universal inequality itself is unconditional for every k and every actual cycle.

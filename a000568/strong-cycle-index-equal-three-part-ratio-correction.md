# Correction to the equal-three-part ratio in the strong cycle-index span

The [span result](https://github.com/eliottcassidy2000/each-problem/commit/bf36aca7976f17bf58aa1023d5b44f2f7700b468) is unchanged, but its equal-three-part paragraph misstated two ratios. Here is the replacement for that paragraph's two-dimensional calculation.

After removing all coordinates of length ≥4, compare the two rows for the carousel C_(3l) and the wreath substitution C₃[C_l,C_l,C_l], on the coordinates (l,l,l) and (3l), with l>1 odd. Write f=φ(l)/l.

- In C_(3l) the ratio of the length-three coordinate to the length-one coordinate is φ(l)/φ(3l). It is 1/2 when 3∤l and 1/3 when 3|l. In particular the length-three coordinate is present even when 3∤l.
- In the wreath substitution the nonrotating coset contributes f³/3 to the length-three coordinate and nothing to length one. The two rotating cosets contribute 2f/3 to length one. They contribute 2φ(l/3)/(3l) to length three when 3|l, and zero otherwise: the product of the three internal rotations is uniform on C_l.

Consequently the wreath ratio is f²/2 if 3∤l, strictly less than 1/2 since l>1. If 3|l it is φ(l/3)/φ(l)+f²/2, strictly greater than 1/3: the first term is 1/2 if 3∥l and 1/3 otherwise. The two rows are therefore independent in every required case. All other rows, the exact span, and the zero-padding color threshold are unaffected.

# S6632: Common bilateral padding cannot iterate the adaptive unit bridge

Source: [chronological archived session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/parallel_gain_rectangles_unit_anchor_20261202/README.md) (base 1930, pinned).

## Transfer

For the source's distinct 16-bit core rows x,y, prepend a binary integer U and append the reverse complement of a binary integer V, the same flanks for both rectangles and all corners. The decomposition by inversion endpoints gives a common offset F(U)+F(V)+2^16 UV and the core-dependent linear offset U(65535-x)+V rev_16(x), by the fixed leading 1 and final 0 in each core. Thus high-minus-low changes by -U(y-x)+V(rev(y)-rev(x)). Direct reversal of the four specified core masks gives (delta x,delta rev)=(2552,2104) at B=0, and (3032,2584) at B=1; independent of the A-state. A uniform bridge over both B states must have equal differences, hence 480(V-U)=0. Then V=U and the bridge becomes 2-448U. It equals +2 only at U=V=0; equals -2 for no nonnegative integer U. This is an exact obstruction to recycling the adaptive 17-site unit bridge using common two-sided padding, even when the flanks are allowed to differ across the two sides. It does not rule out separately chosen flanks, other cores or adaptive changes to the flank contacts.

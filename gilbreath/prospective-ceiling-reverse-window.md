# Exact prospective reset ceiling by two reverse thresholds

This removes the binary search from the [genuine right-edge ceiling](https://github.com/eliottcassidy2000/math/blob/351f6f312fad05c05af4482846b35a7abd77f9aa/research/gilbreath-genuine-prospective-reset-ceilings.md), for arbitrary nonnegative integer fold centers a_1,…,a_m.

First compute x=F_(a_m)∘⋯∘F_(a_1)(0), with F_a(j)=|j−a|. Compute *two* inverse windows: I=[x−1,x] and I'=[x,x+1], intersected with the nonnegative integers. The image of [0,c] is an integer interval, so its width is at most one iff it is contained in one of those two windows. Thus the largest c is the larger of the lengths of the initial integer runs in the two inverse images.

## Reverse the window containing the marked trajectory

For any a and any terminal window [l,u] (l≥0), the image of an integer interval J under F_a is contained in [l,u] iff J is contained in a single integer component of F_a^{-1}([l,u]). If l=0 the preimage is one interval [max(0,a−u),a+u]. If l≥1 its two possible intervals lie on opposite sides of a, with at least the integer a missing. At the previous frame the interval J necessarily contains the *known* point obtained from original address zero. Consequently **at most one** component is eligible. Precompute the zero trajectory x_j forward. For each of the two final windows, reverse the folds in order, at each step retaining the component containing x_(j−1) and rejecting if there is none. The resulting window contains zero, so is [0,c_window]. Take the larger upper endpoint. The runtime is O(m) and constant work space beyond the stored zero trajectory and interval endpoints, with no search over candidate gaps or unknown next prime.

This result is about the size of the parity-reset interval, not whether either representative has apex one. It expresses the same idea as preserving a named old output in the arithmetic equalizer: one marked trajectory chooses a legal component before the other information is discarded.

An exact replay matched direct forward interval propagation on all 19,531 center words of length at most six over {0,1,2,3,4}.

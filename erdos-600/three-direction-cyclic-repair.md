# Erdős #600: a 4/3 same-order repair of cyclic progression hosts

[The one-direction progression repair](https://github.com/eliottcassidy2000/math/commit/25e57a0d54179b07787f14b2ff739d8388315c25) adds one chord per paired base step. In a cyclic host, move the repair to the XY join and use both extrapolation offsets. This raises the gain from 1/6 to 1/3. This is a statement about explicit progression hosts, not the extremal sequence.

Let B⊂[1,L] be 3AP-free. Choose an odd cyclic modulus M>20L+20, and use three parts equal to Z/MZ. Take A={3h,3h+1:h∈B}. Old edges are the three edges of all triples (X_x,Y_(x+d),Z_(x+2d)), d∈A. No modular wrap is possible in the displacement equations below since the chosen representatives and the sums are bounded by M. The old triangle decomposition follows by reducing d₁+d₂=2d₃ mod 3 and then applying the progression-free property of B.

## Two safe offsets on the same join

For each h, add both off-step XY banks at shifts 3h−1 and 3h+2. The shift 3h−1 reads d₂=3h+1 and d₃=3h, while 3h+2 reads d₂=3h and d₃=3h+1. In the minus case the low identity is (−1)+1=2·0; in the plus case it is 2+0=2·1. Both yield the same high-digit 3AP test after using the displayed unreduced offset. Thus each new edge has exactly one old witness, all old YZ edges are charged once and all old XZ edges are charged once, with opposite low types never mixing. There is no triangle with two new edges because all additions are in XY. The shifts from the two families can coincide only if two elements of B are consecutive. Dilate B by 2 before making A (equivalently choose a progression-free B with no successive elements); then they are disjoint and are not old shifts.

There are 6M|B| old edges and 2M|B| new edges on the same 3M vertices, all supported and at cap at most two. A Behrend-sized B gives a near-quadratic-size host. The actual mechanism is not an overlap between two parts: it is that opposite extrapolations read disjoint types of the two other spoke pairs.

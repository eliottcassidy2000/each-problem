# The staggered width is a maximum waiting time on a named lattice line

[S203](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S203.md) shows a real width-seven failure on (3B+2s=461), with first available slot j=8 in the reported chart. It also recertifies the finite odd range through (2^{32}-1), not an eventual threshold.

On an integer line (3B+2s=N), any other solution differs by ((B,s)↦(B-2j,s+3j)) for an integer j, because 2 and 3 are coprime. If an admissible starting point and an oriented search direction are fixed, a width-W certificate is exactly a set-coverage statement: every required target line hits the physical point set at one of its first (W+1) positions. It is not enough that many points occur in the band on average. Each failed line supplies a different kind of certificate: the first N can be an attained tournament count by some other constructor, while its finite admissible prefix is empty for this one. At (153,1), the j=8 point is (137,25), verifying the invariant (3·137+2·25=461) and the stated width cost.

**Next test:** group the physical point set by the invariant N before comparing covering density, and preserve the starting position and direction. Shifting the start by an unproved physical move would change the width definition.

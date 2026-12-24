# When a determinant sign is exactly one missing bit

[Archive source](https://github.com/eliottcassidy2000/math/commit/f30be78f0bac6c40e053993be3e044d8328cb0e3).

For a real 2×2 matrix A with det A∈{−1,1}, knowing trace and the determinant sign determines its characteristic polynomial and all traces of powers: s₀=2, s₁=tr A and s_(k+2)=(tr A)s_(k+1)−(det A)s_k. Trace alone can miss the sign and the squared trace: matrices diag(1,−1) and [[0,−1],[1,0]] each have trace 0, but their traces of A² are 2 and −2. Conversely if tr A and tr A² are given, det A=((tr A)²−tr A²)/2, so the missing sign is already encoded.

This is an exact sufficient register for one observable family; it does not recover the physical board. For example both I and [[1,1],[0,1]] have equal traces of every power and equal sign but different eigenspaces. The lesson for the archived odd-cycle conversion is to specify which family a proposed repair must recover. The order-33 tournament witnesses already show that retaining every five-vertex type, stronger than a scalar or sign, need not recover the next correction.

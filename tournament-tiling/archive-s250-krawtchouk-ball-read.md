# Which exact-radius switch averages preserve the Hamilton packet?

Source: [math Session 250, switching boundary recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session250_sixteen_20261110/geometry/SWITCHING_BOUNDARY_RECURRENCE.md). The archived walk changes one star at a time. Here switch each r-element subset exactly once and retain the average as a function of the source switch state. Complementary subsets coincide as switches; they have the same average, so keep the literal subset indexing.

On the boundary character indexed by S with |S|=w, the eigenvalue of this averaging operator is
    λ_r(w)=binom(n,r)^(−1) Σ_j (−1)^j binom(w,j)binom(n−w,r−j).
Indeed the multiplier is (−1)^|S∩R| for a switched r-set R. S250 shows the Hamilton packet uses only w=0,2,…,2 floor(n/3), and that each band occurs for at least one tournament. Therefore this named average is invertible on the entire universal linear span of possible Hamilton packets exactly when λ_r(w) is nonzero at every supported band. If a band vanishes, that band of any packet is erased, but distinct literal packet collisions do not follow solely from linear rank loss.

For r=2 a short simplification gives
    λ_2(w)=[(n−2w)^2−n]/[n(n−1)].
Hence a two-star average can miss a Hamilton band only at square order n=s², and exactly when a supported eigenvalue n−4j equals ±s. The exact test is: one of (s²−s)/4 and (s²+s)/4 is an integer in [0,floor(s²/3)]. For s≥4 the minus-sign candidate (s²+s)/4 fits when integral, as does the plus-sign candidate. Thus s≡2 mod4 never loses a band; the first failures are n=9 and n=16, where n=9 has eigenvalue −3 at j=3. At n=16 both ±4 occur. These new recurrences concern switched Hamilton packets, not graph identification or the global spectrum.

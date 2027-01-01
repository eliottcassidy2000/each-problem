# Transfer 2328 — graded half-tilings and exact palindromic deletion survival

## Source and scope

Read [codex June20 S56, THM-550/HYP-2685](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53240-L53267) and its literal half-tiling recursion script. The source counts free cells with x−y≥2 for a marked Hamilton path, reflects by (x,y)↦(n+1−y,n+1−x), and retains one side including fixed cells. Its total h_n=floor((n−1)^2/4) has a parity recurrence. We refine the count by physical chord spacing and derive the exact obstruction to carrying this marked path through palindromic deletion.

## 1. Refine by actual chord distance

Write the marked Hamilton path as 1→2→...→n. Each nonconsecutive unordered pair i<j contributes a free orientation bit; the n−1 path arcs are prescribed. The complement followed by reverse relabeling sends free pair (i,j) to (n+1−j,n+1−i), and the forward/backward bit is unchanged by this combined operation.

At fixed chord length d=j−i≥2, there are n−d cells. Reflection acts on their left endpoints by i↦n+1−d−i. Thus there are exactly ceil((n−d)/2) mirror orbits at distance d, and one fixed orbit exactly when n−d is odd. Define the chord-distance enumerator
```
Q_n(z)=Σ_{d=2}^{n−1} ceil((n−d)/2) z^(d−2).
```
Then Q_n(1)=h_n but the full polynomial records the actual chord address. Since ceil(k/2)−ceil((k−2)/2)=1, and the two new terminal chord lengths also have coefficient1,
```
Q_n(z)−Q_(n−2)(z)=1+z+...+z^(n−3),  n>=4.
```
Equivalently the second backward difference is
```
Q_n−2Q_(n−1)+Q_(n−2)=Σ_{d=2}^{n−1} (−1)^(n−d+1) z^(d−2).
```
At z=1 the right side is0 for even n and1 for odd n, exactly the scalar parity correction. But even-size cancellation DOES NOT hold by each chord address (for n=4 the right-hand polynomial is z−1). This is a precise warning against lifting the scalar inclusion-exclusion recurrence to a marked equality without a new register.

The weighted enumerator of mirror-fixed assignments is also explicit. If a reversed free chord of length d has weight w_d, reflection-fixed pairs must use equal bits. Thus the partition polynomial is the product of (1+w_d) for each singleton orbit and (1+w_d²) for each paired orbit, with the multiplicities above. This describes actual fixed boards under the specified converse involution, not all arbitrary boards modulo the involution. The number of arbitrary assignments modulo reflection is instead (2^F+2^h)/2, F=binom(n−1,2), by Burnside.

## 2. Literal path survival after marked palindromic deletion

Let I={i_1<...<i_k}⊆[n], k≥2, be a retained set invariant under the reversal i↦n+1−i. Reverse relabeling restricts to the canonical reversal of the compressed index 1,...,k. However the retained order need not be a Hamilton path: if i_(j+1)−i_j>1, the new prescribed arc was a free bit in the original board.

Let c(I) be the number of mirror orbits of such *long consecutive compressed gaps*. These are disjoint from all nonadjacent compressed chords. Specifically, let L(I) count the long gaps, and f(I)=1 if there is a central long gap fixed under reflection, otherwise0. (A fixed gap can only occur for even k.) Then c(I)=(L(I)+f(I))/2.

Choose uniformly among original reflection-fixed HP assignments (each of the h_n free reflection orbit bits independently fair). Each long-gap orbit pins one bit to forward if the compressed path is to survive. All the other compressed adjacent gaps already were prescribed original path arcs. The survival probability is thus exactly
```
Pr(compressed HP survives | I)=2^(−c(I)).
```
Moreover for any specified reflection-fixed tournament on the retained labels whose compressed path is a Hamilton path, the h_k free compressed chord orbits correspond to h_k distinct original free chord orbits. None collide with the c new path constraints. Consequently the number of full reflection-fixed HP lifts giving that exact compressed board is
```
2^(h_n−h_k−c(I)).
```
This gives both a surjective conditional restriction and a perfectly uniform fiber over the target half-bit bank. It explains where the extra two-corner or three-corner count by itself misses a real closure constraint: a deletion can prescribe an arc that was not a path arc in the original address.

In particular deleting first and last endpoints preserves the marked order (c=0). The number of free mirror orbits deleted is h_n−h_(n−2)=n−2, one for each chord distance, agreeing with the graded recurrence. Deleting the single central vertex of an odd-size board retains a palindromic even-size card but creates exactly one central long gap, and the path survives in exactly half the boards. This is a genuine even/odd difference in deletion transport.

## 3. Complete distribution of the repair tariff over named palindromic cards

Let m=floor(n/2), ℓ=floor(k/2). An admissible palindromic retained subset is specified by ℓ distinct left-half indices out of m, together with their reflected copies and, if k is odd, the unique center vertex (so odd k requires odd n). Hence there are binom(m,ℓ) such cards.

If the selected left-half set has t runs of consecutive indices, its ℓ elements have t−1 long gaps between runs. For same-parity n,k, the central connection creates an additional long-gap orbit precisely when the left selection does not end at m. Thus c=t−1+1_{last<m}. If n is odd and k is even, the center is omitted and the compressed central gap is always long, so c=t.

The counts of t-run left selections ending at m and not ending at m are respectively
```
binom(ℓ−1,t−1) binom(m−ℓ,t−1)
binom(ℓ−1,t−1) binom(m−ℓ,t).
```
Choose positive run lengths, then distribute the unused sites into mandatory internal gaps, optional leading gap and, in the second case, mandatory trailing gap. Combining by c with Pascal gives the sharp complete histograms:
```
same parity n,k:       # {I:c(I)=c} = binom(ℓ,c) binom(m−ℓ,c).
odd n, even k:         # {I:c(I)=c} = binom(ℓ−1,c−1) binom(m−ℓ+1,c).
```
Binomials outside their natural range are zero. The first sum is Vandermonde, the second also equals binom(m,ℓ). Their difference is not a spurious cardinal cancellation; the omitted central vertex forces a new marked edge orbit.

Thus if the palindromic card is itself chosen uniformly, independently of the original mirror-fixed board, the exact probability that the compressed order is still a Hamilton path is F_{n,k}(1/2)/binom(m,ℓ), where
```
F_{n,k}(z) = Σ_c binom(ℓ,c)binom(m−ℓ,c)z^c   (same parity)
          or Σ_c binom(ℓ−1,c−1)binom(m−ℓ+1,c)z^c (odd n, even k).
```
This is a genuine marked deletion law. For example when n is odd and k=n−1, ℓ=m, the only admissible card omits the center, and F=z, survival exactly1/2. With n and k same parity and ℓ=m, F=1 because nothing is omitted.

## 4. Exact checks and scope

The count laws for all palindromic cards through n=24 were replayed directly: 16,344 cards across 210 admissible (n,k) banks, no discrepancies. An independent exhaustive replay of all mirror-fixed bit assignments and all admissible palindromic deletions through n=8 gives 69,169 assignment/card cases, no survival or lift-count discrepancies. It also checks the graded gap recurrence directly and independently verifies both closed histograms, including their central-gap and fully retained boundary cases.

These are the exact constraints and counting laws for a *marked* original Hamilton path and a specified converse reflection. They do not count unmarked self-converse tournaments with unknown involution, prove the number of Hamilton paths follows the half-cell recurrence, or establish a global Chan–Pak/OCF result. The correction is precisely the set of newly prescribed long-gap orbit bits, and conditional uniformity is a statement about this fixed bit model.

# The zero-drift seam bound is locally sharp even at logarithmic radius

The [two-sided seam estimate](https://github.com/eliottcassidy2000/math/blob/135c47ca48c64dd85b3656011bb11f706ab5c615/research/gilbreath-zero-drift-seam-periodic-sign-bound.md) gives D≤3W/2 for inverse-drift magnitude D and a common width W for the ordinary zero-block indices around the exceptional phase. Merely enlarging that centered window cannot improve the constant: **for every sufficiently large odd prime q, there is a genuine mixed q-periodic sign word whose exceptional seam has D=3W/2, W∼√q, and whose 2r adjoining ordinary phases all have zero blocks in one interval of width W, for r of order log q.**

This is a sharpness construction for the **local seam test**, not a long zero-free prime or residue packet. The other phases' zero blocks are deliberately unconstrained.

## Integral local saturator

Let W be a multiple of 2 lcm(1,…,r), and set D=3W/2. In the Hardy normalization put
```
x_j = −Wj/2 + W     when j is even,
x_j = −Wj/2 − W/2   when j is odd.
```
On each ordinary phase j≠0 set k_j=−x_j/j. Hence k_j=W/2−W/j for even j and W/2+W/(2j) for odd j. For 1≤|j|≤r they are integers in [0,W], and both endpoints are attained already at |j|=1,2. The second difference is +3W at even j and −3W at odd j. The exceptional value is x_0=W≠0. Adding any integer B to every k_j just subtracts Bj from x_j, preserving every second difference and the exceptional value. Thus these local zero blocks can be moved into the top W blocks before q if desired.

## Complete to a true period without moving the seam

An arbitrary completion of the local signs can move the exceptional phase. We instead impose both necessary global conditions. Choose C as the unique odd integer in (−q,q) with 2DC≡1 mod q. The completed word σ uses exactly (q+C)/2 plus signs and satisfies
`Σ_j (j+1) σ_j = 0 mod q.`
The latter is the actual zero-drift condition at j=0: summing Δ²B_j=σ_j gives B_q−B_0=−Σ(j+1)σ_j mod q. With this first moment zero and total sign sum C, the block drift is A_j=Cj and the zero-drift phase is exactly zero. Initialize B_0=Cx_0 and B_1=Cx_1. Then the local recurrence is B_j=Cx_j on −r≤j≤r, because the fixed local signs are σ_j=(−1)^j on −r≤j≤r−2. Accordingly B_j+A_j k_j=0 at the prescribed ordinary phases, whereas B_0=CW≠0.

To find the remaining signs, use weights w=j+1 mod q and pair w with −w. The fixed local signs agree on those pairs; weight zero is already fixed. Assigning equal signs in each free pair contributes zero to the first moment and changes the plus count by two. To choose the opposite parity when needed, reserve three fresh weight pairs with oriented representatives a,b,c whose sum is zero, for example a=r+2, b=2r+3, c=−3r−5 when q is large enough. Choose + at a,b,c and − at their opposites. These six positions still contribute zero to the moment but add an odd number of plus signs. Fill all other free pairs to reach the required count. This is possible as soon as both sign counts are well above r: q−|C|≥(q−1)/(2D), since 2D(q−|C|)≡±1 mod q and the product is a positive integer greater than one. Thus both counts are of order at least q/W, far greater than r in the construction below.

## Logarithmically growing radius

Take r=floor(log q/(8 log 4)) and W the largest positive multiple of 2 lcm(1,…,r) at most √q. The elementary inequality lcm(1,…,2m) divides lcm(1,…,m)·binom(2m,m) follows prime-power by prime-power: a newly crossed prime power in (m,2m] appears in that binomial's valuation. Iterating to the next power of two gives lcm(1,…,r)≤4^(2r)≤q^(1/4). Consequently W∼√q, 2D<q/2, and q/W≫r. This proves the claim with an integral and modularly compatible seam, not just a real interpolation or a one-sided stencil.

The explicit obstruction locates a next proof target: require the same width at remote phases, or relate far-away defects to the local first-moment completion. Neither taking more fixed neighboring phases nor insisting on the correct seam moment alone rules out the extremal inverse drift.

The atlas link is the [same-start phase automaton](https://github.com/eliottcassidy2000/math/blob/70a603b1a96c3430e8f50e679c3c124e20a08586/research/gilbreath-periodic-phase-parallel-starts.md): its global mask is precisely the condition intentionally not imposed here. No actual prime realization or unrestricted Gilbreath conclusion follows.

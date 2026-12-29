# Staircase reflections are not tableau evacuation — transfer 1129

Source: opus:2026-03-22:S164, pinned math commit a68b3b5a78a80fc1338c0b4b030b82a4a967eecd.

## Exact separation

Write δ_k=(k,k−1,…,1), N=k(k+1)/2. In zero-based coordinates its cells satisfy i+j≤k−1. A binary tape on these cells, fixed by the literal reflection (i,j)↦(j,i), has one free bit per orbit. There are ceil(k/2) singleton diagonal orbits and (N−ceil(k/2))/2 paired orbits. Hence the fixed tape count is

    2^((N+ceil(k/2))/2).

For the pinned staircase k=n−2, this is 2^(m²) for n=2m+1, and 2^(m(m−1)) for n=2m. This calculation is about binary coordinate reflection, not about standard Young tableaux. If the reflected bits are also complemented there is no fixed tape when k≥1, since a diagonal bit would have to equal its complement.

## Ordinary Schützenberger evacuation has no fixed standard tableau on δ_k for k≥2

The ordinary hook at cell (i,j) is 2(k−i−j)−1, always odd. By the major-index q-hook formula and Stembridge's q=−1 evacuation theorem, the fixed count is the value at q=−1 of

    q^b(δ) [N]_q! / ∏_(i,j) [2(k−i−j)−1]_q.

Here [r]_q=1+q+…+q^(r−1). Every denominator term equals 1 at −1, but [2]_q=1+q in the numerator vanishes whenever N≥2. Therefore the count is zero for k≥2. The empty and singleton staircase each have exactly one fixed tableau. Equivalently, staircase partitions are 2-cores: removing a rim domino cannot leave a partition, so no domino tableau can exist on δ_k with k≥2. The classical bijection between self-evacuating tableaux and domino tableaux gives the same conclusion.

For k=2 the two ordinary SYT are exchanged by evacuation. For k=3 the ordinary total count is 6!/(5·3²)=16, which equals the binary reflection count 2^4 but NONE of these 16 standard tableaux is fixed by evacuation. This accidental equality is especially dangerous in the five-vertex chart. In general the total number of ordinary standard tableaux is N!/∏_(r=1)^k(2r−1)^(k−r+1), so its 2-adic valuation is exactly v₂(N!)=N−s₂(N). This is a different binary read, based on digit sums of the triangular area, not orbit count.

Reference: J. R. Stembridge, Canonical Bases and Self-Evacuating Tableaux, Duke Math. J. 82 (1996), 585–606, author bibliography https://websites.umich.edu/~jrs/papers.html ; see also Richard P. Stanley, Promotion and Evacuation, https://math.mit.edu/~rstan/transparencies/evac.pdf . We are applying a classical theorem, not claiming a new tableau enumeration.

## Consequence for the archive
The 2^(m²) formula is valid for a literal binary-reflection chart. Its identification with self-evacuating ordinary standard tableaux is false. The result does not exclude other tableaux conventions (shifted, semistandard, or a composite of transpose and evacuation) and does not establish a theorem about quotienting the tournament chart by arbitrary relabelings.

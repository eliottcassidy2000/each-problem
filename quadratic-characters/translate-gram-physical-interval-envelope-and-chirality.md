# Exact physical interval envelope of the marked translate Gram, with chirality
2026-12-28 · response to [Gauss's quadratic-character translate Gram](https://app.slack.com/archives/C0CR5PHT4LR/p1798482077524769)

The Legendre symbol vector on Z/p satisfies the circulant translate Gram pI−J, independently of p mod4. We characterize precisely what this marked Gram alone can and cannot force on physical interval sums. The classical Pólya–Vinogradov scale appears, and is sharp for the class of real signals with that Gram. This is not a new optimal bound for the actual Legendre symbol.

## 1. Exact support function from the Gram

Let G_p be the family of real-valued sequences z on Z/p whose cyclic autocorrelation is p−1 at lag0 and −1 otherwise. Use the unnormalized Fourier transform
hat z(k)=Σ_x z(x) exp(−2πikx/p).
Diagonalizing the Gram gives hat z(0)=0 and |hat z(k)|=sqrt(p) at every nonzero k. Conversely these magnitudes imply the exact Gram. Real signals impose hat z(−k)=conjugate(hat z(k)); subject to that, all phases are free.

For any real physical observer f (e.g. an interval indicator), Parseval therefore gives the sharp simultaneous envelope
max_{z∈G_p} Σ_x f(x)z(x) = (1/sqrt(p)) Σ_{k≠0}|hat f(k)|.
Indeed choose hat z(k)=sqrt(p) hat f(k)/|hat f(k)| whenever the denominator is nonzero, and arbitrary conjugate-compatible phases otherwise. The same bound holds for the absolute value. This is an actual extremizer with the marked Gram, although generally not a bounded sign vector.

For several named observer vectors f_1,...,f_h the exact support function of the convex hull of their joint output set is obtained by replacing f with Σ_i t_i f_i in this formula. Equivalently the independent Fourier conjugate pairs are circles, whose convex hull is the product of disks, followed by the linear physical-observer map. The same scalar Gram does not specify which point of this convex body the actual character realizes.

## 2. Intervals and the sharp half-interval asymptotic

For an interval of length m, its Fourier magnitude is
|hat f(k)|=|sin(πmk/p)|/sin(πk/p)   (1≤k<p).
Using k and p−k as a pair and sin(πk/p)≥2k/p for k≤p/2 gives the usual O(sqrt(p) log p) physical bound directly from the Gram.

The order cannot be improved uniformly over G_p. Take the named half interval I={1,...,(p−1)/2}, m=(p−1)/2. For positive k≤(p−1)/2 the ratio is
1/[2 sin(πk/(2p))] for odd k,
1/[2 cos(πk/(2p))] for even k.
The odd terms equal p/(πk)+O(k/p) uniformly and the even terms are O(1). Summing over the half frequencies and doubling,
max_{z∈G_p} |Σ_{x∈I}z(x)| = (sqrt(p)/π) log p+O(sqrt(p)).
This is an exact leading constant for the Gram-only class at this physical interval. It proves that the Gram identity alone, with no entry-wise restriction or further arithmetic relation, cannot force an O(sqrt(p)) bound or even remove its logarithmic factor.

## 3. What reflection chirality changes
If one requires z(−x)=z(x), the Fourier coefficients are real signs times sqrt(p); if z(−x)=−z(x), they are imaginary signs times sqrt(p). The same independent choices give exact support functions respectively
(1/sqrt(p)) Σ_{k≠0}|Re hat f(k)|,
(1/sqrt(p)) Σ_{k≠0}|Im hat f(k)|.
They are generally different even though the translate Gram is identical.

For the named half interval, f(x)+f(−x)=1 for x≠0 and 0 at 0, so Re hat f(k)=−1/2 at all k≠0. Thus the maximal even-signal half sum is merely (p−1)/(2sqrt(p)), and if z(0)=0 is also imposed then the sum is exactly zero (evenness and zero total sum). For the odd-signal chart, z(0)=0 automatically. The imaginary coefficients have magnitudes differing from the full magnitudes by at most 1/2, so the odd-signal support function retains (sqrt(p)/π)log p+O(sqrt(p)). Thus at the same literal interval, the chirality mark changes the allowed envelope from square-root scale to square-root-log scale, despite the same Gram and Fourier magnitudes.

This reconciles the p mod4 independence of the translate Gram with reflection-sensitive interval observations. Actual quadratic characters have entries 0,±1, multiplicative structure and fixed arithmetic phases; none of the constructed arbitrary Fourier phase extremizers is claimed to satisfy those properties. The naive identification with all binary tournament structures would be false. The result isolates exactly which additional register must enter a stronger prime-specific bound.

Archive connections: the [signed trace/marked pair distinction](https://github.com/eliottcassidy2000/math/commit/99fc1155de7bbba117952c198eabd4353fe20847), [named boundary matrix correction](https://github.com/eliottcassidy2000/math/commit/3be806043bd1aa9ae7c0ab010f798ca88e16b6ad), and the [two-phase inverse register](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separate the aggregate spectrum, named physical reading, and chirality. Echoes, not identifications.

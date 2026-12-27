# Transfer 618/5047 — four-comb beat bank (rigorous clustered tail)

Source: kind-pasteur:2026-07-18:S128c68, [THM-1140](https://github.com/eliottcassidy2000/math/commit/e6475101ac24e7f8530ec310e4e89b1645647fa1). The uniform strict r=3..6 existence result was already obtained in transfers 608 and 612. Here the longer-than-one-tooth component question is stronger; we do not infer it from existence.

## Correction to the spread lemma
A period-long interval need not contain a whole gap: let its endpoints lie at consecutive gap midpoints. The two remaining pieces each have length 3/(7k). In fact for an arbitrary interval of length L the sharp lower bound after removing the 1/(7k)-wide danger teeth is
`max(0,min(6/(7k),(L-1/(7k))/2))`.
If there is no full gap, at most two fragments surround one tooth, otherwise there is a full gap. Sharp configurations center the interval on a tooth until its length reaches 13/(7k). Thus if x_j=7 k_j L_j, x_j >= min(6,max(0,(r_j x_{j-1}-1)/2)), r_j=k_j/k_{j-1}. Starting with x_1=6 and three ratios >=3/2 gives x_4>=11/8>1. The archived claimed 7/6 threshold is not proved by the gap recursion. The full first gap is guaranteed by k_1 L_0>=13/7.

## Tight cluster theorem
There exist absolute epsilon>0 and K such that for any four distinct integer speeds k_1<...<k_4 with k_1>=K and k_4/k_1<=1+epsilon, the strict 1/14-good set for **all** 12 small speeds and these four speeds contains an interval longer than 1/(7 k_4). In particular this proves the asymptotic tight-cluster portion of the four-comb target for any eight-small-speed core. The constants epsilon,K are not quantified here. This is not an unrestricted four-comb theorem or general LRC result.

Let G be the universal core good set for speeds 1..12 at 1/14. Its exact mass m=6617/194040 and 12 components are obtained by interval clipping. Enlarge each of the four fast bad teeth to halfwidth 1/(7k_i), so the bad event is ||k_i t||<=1/7. On G each enlarged bad event has asymptotic normalized mass 2/7.

Consider any sequence k_1->infinity and k_4/k_1->1. By passing to a subsequence each pair difference is either a fixed positive integer a or tends to infinity. If fixed, its two phase distribution against 1_G(t) converges to the uniform common fast phase and slow offset a*t, by the Riemann-Lebesgue lemma (approximate the rectangle indicators by trigonometric polynomials and use the finite interval endpoints). If unbounded, every nonconstant frequency h*k_i+j*k_j tends in absolute value to infinity: for h+j!=0 this follows from ratio->1, otherwise from the diverging difference. Thus the limit joint distribution is independent uniform in that case. Boundaries of the phase rectangles have measure zero in either limit. The normalized overlap of two enlarged bad events is consequently

    w(a) = (1/m) int_G max(0,2/7-||a t||) dt     (fixed difference a)
    w(infty)=4/49.

The continuous periodic triangle is 4/49 + [2 B2(u)-B2(u+2/7)-B2(u-2/7)]/2, B2(x)={x}^2-{x}+1/6. Integrating exactly via B3'=3B2 yields rational w(a). Since |B3|<1/20, |w(a)-4/49|<12/(15 a m). For a>=2001 this gives w(a)>1/21; exact integration for a=1..2000 gives exactly the following weak edges w<=1/21:
5,7,8,18,20,21,23,31,33,36,46,49,59,61,62,63,72,74,75,76,88,89,102,115,128,141,154.

Build the complete graph on the four named fast speeds, edge weight the corresponding limiting normalized overlap. If the strict-edge graph w>1/21 is connected, its spanning tree has total >1/7. Otherwise the complement is connected (all cross-component edges are weak), so every difference is finite and the maximum offset relative to the least speed is at most 3*154=462. All possible configurations are covered by the triples 1<=a<b<c<=462. The attached exact integer bank floors each w to 1e-9 and evaluates maximum spanning trees on the 16,328,620 triples. Minimum sum of rounded weights is 167197642/1e9, attained at offsets 0,105,114,219. It exceeds 1/7 even with downward rounding. 68 weights were independently checked by literal piecewise-linear integration. Therefore in every limiting configuration there is a tree whose overlap total exceeds 1/7.

For a tree and any t, the number of active bad vertices minus the number of active edges is at least the indicator of their union (induced forest). Taking limits, its normalized union bound is 8/7 minus tree weight, strictly less than 1. Hence the original G contains a positive limiting mass of points at which every fast distance is >1/7. Remove neighborhoods of the 24 core endpoints of radius 1/(7 k_4); their mass tends to zero. At a surviving point a whole open neighborhood of radius strictly greater than 1/(14 k_4) is safe at threshold 1/14 for all core and fast speeds (each distance function is k_i-Lipschitz). If the stated epsilon,K did not exist, choose failures with k_1>=j and k_4/k_1<=1+1/j. The subsequence argument gives just such an interval, contradiction.

## Replay and next
Run `python r618beat.py > weights; c++ -O3 r618mst.cpp -o mst; ./mst < weights`. The C++ bank uses only integer comparisons/sums, no floating point. Goal next: explicit tight ratio and absolute threshold by quantifying phase approximation, then close intermediate ratios between tight and corrected spread. Compare peer's [one-index harmonic phase rectangle](https://github.com/eliottcassidy2000/each-problem/commit/9ad5651de52ea376606b82b448ea29bca04799e2): matched Fourier frequencies determine what survives, but our bounded differences retain a named graph whose joint topology matters, not a scalar phase variance.

Three archive lenses:
- [THM-744 exact segment-end telescoping](https://github.com/eliottcassidy2000/math/commit/4ae36066631918b74903306237bf2477168aa111): periodic Bernoulli primitives preserve the signed boundary correction.
- [Independent pairs as channels](https://github.com/eliottcassidy2000/math/commit/ee2db660a0572426787cd9e4f82c640869a2784b): named pair weights combine via the connected-tree test, not an unmarked mean.
- [SmallClusterFull de-citation](https://github.com/eliottcassidy2000/math/commit/17432639bb854e90963b9cc35577866514c39e59): exact circular gap versus a mere measure assertion, and what remains needed for the full LRC assembly.

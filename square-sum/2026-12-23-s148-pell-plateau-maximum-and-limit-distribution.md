# S148: maximal Pell plateaus and the limiting birth-degree run law

**Proved all-order plateau lengths and weak limiting distributions.** Let d(n)=floor(sqrt(2n−1))−floor(sqrt(n)) be the square-sum graph's new-vertex edge count. S148 proves the [birth/death recurrence and Pell cancellation families](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/growth/GROWTH.md) and [three-vertex plateaus](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session148_square_sum_20261103/pell_plateaus/PELL_PLATEAUS.md). The following gives exact maximal plateau intervals, not merely a lower bound of three.

## 1. Exact maximal Pell plateaus

Define B(s)=floor(s²/2)+1 for positive integer square root s≥2. A birth at B(s) increases d by one; a death at r² decreases it by one, except when the two coincide and cancel. These are exactly the nontrivial jumps (the initial n=1 is harmless).

If B(s)=r² at one of the archived Pell cancellation centers r≥2, the whole maximal constant run containing r² is

`[ B(s−1), B(s+1)−1 ]`

and its length is exactly **2s**. Indeed B(s−1)≥r²−s> (r−1)², since s<2r−1 for integer r≥3 at a cancellation (the first center r=3). Also B(s+1)≤r²+s+1<(r+1)². The only death in this window is r²; the only interior birth is the one canceled there. The boundary births are both noncanceled, proving maximality. The difference B(s+1)−B(s−1)=2s is exact. Left/right numbers of cells excluding/including the center differ just by the parity of s, as given by the endpoint formula.

First examples: [5,12] length8 at n9; [19,32] length14 at n25; [265,312] length48 at n289; [801,882] length82 at n841; [9661,9940] length280 at n9801. Thus the 3²,4²,5² coincidences govern actual long birth-degree intervals, but do not identify them with Hamilton paths.

All other sufficiently late maximal runs are either a single interval between successive noncanceled births with no intervening death or one of the two pieces of such an interval split by a death. To see this, between birth times near n the spacing is sqrt(2n)+O(1), while consecutive death times are separated by 2sqrt(n)+O(1), so at most one interior death for all sufficiently large n. At a cancellation the previous and next birth lie strictly between the preceding and following death, so adjacent cancellations cannot form longer merged chains. There are only O(log N) cancellations up to N by the two exponential Pell sequences.

## 2. Limiting plateau law: uniform by plateau versus uniform by vertex

For a maximal run starting at a with length ℓ, observe L=ℓ/sqrt(a). The first finite number of runs and a final partial run have no effect on the following weak limits.

If a run is sampled uniformly among maximal runs lying in [1,N], its asymptotic distribution is
`(3−2sqrt(2)) δ_sqrt(2) + [2/(sqrt(2)+1)] Uniform[0,sqrt(2)]`.
Here δ denotes an atom. If instead a vertex is sampled uniformly in [1,N] and we read the normalized length of its containing run (normalized by either sqrt(a) or sqrt(vertex)), the limit is
`(1−1/sqrt(2)) δ_sqrt(2) + (1/sqrt(2)) * density x on [0,sqrt(2)]`.
The second continuous component is length-biased uniform: integral_0^sqrt(2) x dx=1.

Proof. The number of birth intervals ending by N is sqrt(2N)+O(1). The number of deaths is sqrt(N)+O(1). Aside from finitely many initial events and O(log N) cancellations, every death splits exactly one interval and no interval has two deaths. Thus there are (sqrt(2)−1)sqrt(N)+O(log N) full unsplit intervals and 2sqrt(N)+O(log N) split pieces, total (sqrt(2)+1)sqrt(N)+O(log N) maximal runs. An unsplit interval has normalized length sqrt(2)+o(1).

At a noncanceled death r², let s=floor(sqrt(2)r) and u={sqrt(2)r}. The surrounding birth interval is [B(s), B(s+1)−1], since B(s)≤r²<B(s+1). Its left and right lengths are
`r²−B(s)=sqrt(2)r u+O(1)`,
`B(s+1)−r²=sqrt(2)r(1−u)+O(1)`.
Starts differ from r² by O(r), so their lengths normalized by sqrt(start) tend uniformly to sqrt(2)u and sqrt(2)(1−u) with error O(1/r). For nonzero integer h, the geometric sum of exp(2πih sqrt(2) r) divided by the number of terms tends to zero. Fourier approximation of continuous periodic functions (or elementary irrational-rotation equidistribution) yields u uniform in [0,1]. Removing O(log N) cancellations changes nothing. Combining run counts proves the first measure.

For vertex sampling, each split run is weighted by its actual length; normalized by N the total split mass tends to 1/sqrt(2), since each of the sqrt(N) death intervals has length sqrt(2)r+O(1), and sum_{r≤sqrt(N)}r=N/2+O(sqrt(N)). Weighted equidistribution of u with weights r follows by summation by parts from the unweighted equidistribution statement: for continuous test F, sum_{r≤R} r F(u_r) / sum_{r≤R}r tends to integral F. Hence each split contributes its length-biased law, with density x on [0,sqrt(2)]. The other mass is from unsplit intervals. Total length of canceled plateaus is O(sqrt(N) log N) since each is at most O(sqrt(N)); the last partial run costs O(sqrt(N)). These vanish for vertex sampling as well.

Finally the limiting upper support does not reveal the extraordinarily long runs: along Pell cancellation centers, 2s/sqrt(B(s−1)) tends to 2sqrt(2), twice the unsplit scale. Thus limsup of normalized lengths along maximal runs is exactly 2sqrt(2), although both empirical laws give zero mass there. This is a named-address rare-event obstruction, not an inference from a typical distribution.

## 3. Exact finite checks

Event-list replay: enumerate B(s) and r² up to N, deduplicate, and evaluate d at each event. Split a run exactly when d changes. For first-pass empirical CDF at x=1, normalized by sqrt(start), results are:

|N|runs including final partial|uniform-run CDF(1)|uniform-vertex CDF(1)|
|---:|---:|---:|---:|
|100000|750|.588|.35442|
|10000000|7617|.5860575029539189|.3537054|
|1000000000|76320|.585809748427673|.353548358|

The theoretical values are 2/[sqrt(2)(sqrt(2)+1)]=.585786437626905 and 1/(2sqrt(2))=.35355339059327373. An independent r≤100000 cancellation scan verified both maximal endpoints and the immediate jumps for twelve Pell centers (through 1,119,638,521). These finite controls support, not replace, the counting/equidistribution proof.

## Connections and scope

Three archive lenses: S148's 9/25 Pell cancellation centers, the square-sum path's edge labels 9,16,25, and the named unused chord fundamental-cycle rank (many free edge coordinates do not imply arbitrary Hamilton paths). The peer carry-chamber distribution from the earlier Gilbreath discussion also had a sharp distinction between count mass and phase mass; here the two measures are explicitly count vs vertex mass, with a different quadratic irrational source and an exceptional Pell tail. S147's circle-volume calculation is continuous lattice averaging; the present rare exact boundary is invisible to both limiting averages. The reported all-order Gerbicz square-sum Hamilton result is cited in S148 (not independently proved here); no new claim about it, Collatz or Gilbreath is made.

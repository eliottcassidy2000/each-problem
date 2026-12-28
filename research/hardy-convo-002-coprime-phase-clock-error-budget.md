# C002: exact consecutive-read budget of a two-clock additive observer

Source: owner-supplied conversation lines 501–1000, read fully; SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. The source combines step-three families with the eight-grade and two-parity clocks, with joint period 24. The mathematical question here is what is recoverable from additive projections over time, with both physical phases kept. This is not a developmental or Bott-periodicity theorem.

## Problem and answer

For coprime integers a>b>=2, take phases i=t mod a and j=t mod b. Let unknown A_i,B_j lie in a nontrivial abelian group, and observe Y_t=A_i+B_j. Recover the two phase profiles up to the unavoidable transformation (A_i+c,B_j−c), equivalently recover their full additive table. A bank of L consecutive time observations allows correction of e wrong symbols and s known erasures iff its minimum distance is at least d=2e+s+1. The exact minimum possible consecutive length is

L_min(1)=a+b−1,
L_min(d)=a d for every d>=2.

In particular for the eight-by-three clock, ten consecutive noiseless reads recover the entire additive table; sixteen handle one erasure and twenty-four handle one wrong symbol. This holds for every starting time, because translating time merely permutes the two shores. It is about the additive submodel (not an arbitrary 24-entry table). A general joint phase function has (a−1)(b−1) extra independent interaction coordinates over a field; the 8×3 case has 14.

## Proof by actual observation multigraph

Construct the bipartite multigraph on a+b vertices whose tth edge joins i and j. Replace B by −B, so differences between two profile tables are potential differences on observed edges. In a connected graph any nonconstant potential has at least the graph's minimum edge-cut size in its nonzero edge support: one level set of its values is a nontrivial cut, all edges crossing it give nonzero differences. Conversely choose a nonzero group element on one side of a minimal cut and zero on the other. Thus the code's minimum distance is exactly edge-connectivity, with repeated reads counted as distinct parallel edges. A disconnected graph loses information even without errors. The classical disjoint-neighborhood argument for Hamming correction/erasures gives the stated d threshold: if two words differ on <=2e+s coordinates, erase s of them (or all if fewer) and split remaining differences between two error patterns of size <=e. Otherwise no received word lies in both neighborhoods.

For d=1 connectivity requires >=a+b−1 edges. The first a edges attach each a-shore vertex to a b-shore vertex. The next b−1 edges, t=a,...,a+b−2, join the first b−1 distinct b-shore residues to their shifts by a through the corresponding a-shore vertices. Since gcd(a,b)=1 these are precisely the edges of a cyclic b-vertex step-a graph minus one edge, which connect all b vertices. Hence a+b−1 suffices (this is the connected graph proof of the coprime Fine–Wilf length).

For d>=2, each of the a vertices must have degree >=d, so L>=ad. At L=ad, write d=bq+r, 0<=r<b. The graph consists of q copies of K_(a,b) plus r blocks of a edges. The residual block gives every a-vertex r adjacent b-vertices consecutive in the cyclic step-a order (starting at its phase mod b).

* r=0: the q complete copies have mincut bq.
* r=1: since d>=2, q>=1. Every minimum cut of K_(a,b) is a singleton in the larger shore (or its complement). Indeed a cut splitting the smaller shore crosses at least a edges, while otherwise its size is b times the number of separated larger-shore vertices. Any such minimum cut acquires one additional edge in the residual block. All other cuts have size at least bq+q>=bq+1.
* 2<=r<b: the residual graph alone has edge-connectivity >=r. If the smaller shore is not split and the cut is nontrivial, at least one larger-shore vertex contributes r edges. If the smaller shore is split, color its cyclic step-a sequence in the two cut colors. At least two distinct directed boundaries change color. Each belongs to r−1 consecutive length-r windows; the two sets of window starts are distinct cyclic intervals of size r−1<b, so their union has at least r starts. Because a>b, each start is represented by some distinct larger-shore vertex. Each mixed window forces at least one crossing regardless of that vertex's side. Hence at least r edges cross. Adding q complete copies gives >=bq+r=d.

A single larger-shore vertex realizes a cut of size exactly d. This proves the exact budget.

## Finite checks and geometric reading

Enumerated all nontrivial cuts for 190 parameter/budget cases, coprime 3<=a<=10, 2<=b<a, a+b<=16, and d=1,...,10; every claimed optimal bank had minimum cut d. The proof supplies the lower bounds for all sizes and budgets, not only the bank.

The closed eight-grade clock alone cannot reconstruct the separate three-family phase. But if the two profiles combine additively, a marked sequence much shorter than a full period is enough; a complete period is exactly what is required for one-error correction in the 8,3 model. The full period additive code has min distance 3, so a gauge change on a single larger-shore phase is already an optimal ambiguity witness. Independent 2,4,8 phase reads are nested because 2 and4 divide8; they are not extra independent coordinates. This keeps the finite clock distinct from real K-theory and from a claim of simultaneous empirical behavior.

Archive lenses: [marked deletion Möbius sieve](https://github.com/eliottcassidy2000/math/commit/c43138e117687ed11f987ed0530472a71dc2b83b), [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431), [relative rotation mark](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/triangle_235_236_237_fourth_projective_mark_20261208.md). [Euler's scalar top-coordinate reconstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798469761856149) is a complementary unit-triangular temporal observer; this construction has an actual mincut error threshold over any nontrivial abelian group. No unrestricted Collatz or topological conjecture follows.

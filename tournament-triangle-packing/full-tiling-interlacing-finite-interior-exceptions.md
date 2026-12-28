# S18b transfer: only finitely many interior interlacing exceptions

Historical [S18b correction](https://github.com/eliottcassidy2000/math/commit/a7869c322a5400953ddaea04514b95310f1c002f) records the failure of the early general deletion-interlacing conjecture at n=7. The full-tiling family has [simple real negative roots and half-integer scaling](https://github.com/eliottcassidy2000/each-problem/commit/c0745fb92c8d35b636ce8e0309128acca1f71f10), [the exact three-site boundary](https://github.com/eliottcassidy2000/each-problem/commit/89375f133344e7f3234f8ec0d68ba2fcc439d61e), and now [Euler's uniform linear failure bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798469220623179). We close the other regime, where both gaps grow proportionally.

Let P_n be the full-tiling uncolored odd-interval packing polynomial. A deletion leaving gaps a,b yields P_a P_b from parent P_(a+b+1). We use ordinary weak interlacing allowing ties and either orientation in the equal-degree case. Then:

**There are only finitely many pairs a,b≥3 for which P_a P_b interlaces P_(a+b+1).** In particular for all sufficiently large n the only interlacing single-site deletions are in the first or last three physical sites. This strengthens the previous fixed-distance and sufficiently-unbalanced failure statements; the finite exceptional list is not completely certified here.

## Balanced pairs: universal half-integer obstruction

Suppose a,b→∞, n=a+b+1 and a/n→τ∈(0,1); swap if necessary so 0<τ≤1/2. For a negative root parameter use the exact transfer angle θ∈(0,π/3) and scale w=nθ/π. The earlier theorem shows that the first j roots of P_m satisfy mθ_(m,j)/π→j−1/2 for every fixed j. Thus in this balanced regime the limiting scaled root lists are

parent: j−1/2,
left: (j−1/2)/τ,
right: (j−1/2)/(1−τ),
j=1,2,...

At any positive w avoiding all these limiting roots, the exact finite root counts up to w eventually equal their limiting counts (only finitely many j can contribute, and the next fixed-rank root lies above w). They are

Parent N(w)=floor(w+1/2),
Child C(w)=floor(τw+1/2)+floor((1−τ)w+1/2).

The parent's closest-to-zero root precedes either child factor by the established endpoint interlacing iterated through sizes; alternatively this follows directly from the limiting root lists. If interlacing held, N(w)−C(w) could only be 0 or 1.

Choose the smallest integer k≥0 with τ(k+1/2)>1/2. It exists, and 1/2<τ(k+1/2)<1. Indeed τ≤1/2 and consecutive values differ by τ; equality at 1 would require τ=1/2 and the preceding value exactly 1/2, but that orbit has values the odd quarters. At w_0=k+1/2 the two child root counts are exactly 1 and k respectively, both stable in a sufficiently small neighborhood because neither inner floor argument is an integer. The parent has its next root exactly at w_0. Take w strictly below and sufficiently close to w_0, with no root coincident. Then C(w)=k+1, N(w)=k. Contradiction.

This proves eventual failure along every balanced sequence, with an explicit finite-rank root-count witness depending only on limiting aspect ratio τ. Its parent rank is at most ceil(1/(2τ))+1. No control over high-degree complex roots is required: each factor has real simple roots already.

## Combining all aspect ratios

If infinitely many exceptional interior pairs existed, reorder a≤b. Along a subsequence either a remains bounded (fix it and apply the earlier eventual fixed-distance failure), or a→∞. In the latter case Euler's uniform linear bound excludes b≥C(a+1), so the surviving ratios a/n have a positive lower bound. Compactness then supplies a subsequence a/n→τ∈(0,1/2]; the balanced argument excludes it. Therefore the exceptions are finite. The exact three-site strip remains safe by S18.

This proves existence of a global finite cutoff, not a numerical cutoff or a complete census. It uses the cited linear-ratio theorem for the unbalanced regime, and only fixed-index phase scaling for the balanced regime.

## Exact examples and numerical direction

Three actual exceptions (unordered gaps) are:

* (3,5): parent P9=(1+x)(1+15x+x²), child (1+x)(1+4x). The shared root −1 and the strict ordering of the other roots imply weak interlacing.
* (4,7): parent P12=1+30x+80x²+32x³+x⁴, child (1+2x)(1+9x+3x²). Modulo 1+9x+3x² the parent remainder is (31+381x)/9. Both roots of that quadratic are less than −1/9 (the nearer root is −2/(9+sqrt(69))), so the values are negative there; at the intervening root −1/2 the parent is 33/16>0. Together with P12(0)>0 and the positive leading coefficient this gives strict interlacing.
* (5,9): parent P15=1+49x+245x²+259x³+55x⁴+x⁵, child (1+4x)(1+x)(1+15x+x²). Modulo Q=1+15x+x² the remainder is −5334−79634x. The rational threshold −5334/79634 lies strictly between Q's roots since 5334²−15·5334·79634+79634²=−1490828<0. Therefore the nearest Q root gives negative parent value and the farthest positive. The other child roots −1/4 and −1 lie between them and have parent values 235/1024>0 and −8<0. The alternating signs and the negative-infinity sign give strict interlacing.

A floating-point phase scan through a+b+1≤140 found no other interior candidates; this is exploratory only (especially near θ=π/3, cancellation may spoil floating-point signs). Thus the conjectured final exceptional list is these three, with weak interlacing at (3,5). A rigorous numerical bound on the global cutoff and exact rational/Sturm verification are needed before claiming completeness. The finite-exception theorem does not depend on the scan.

## Archive lenses

- [S85 C6 index vs antipodal](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1406-from-mac-mini-2026-06-28-mac-mini-s85-c6--borsuk-ula.md) separates independent index and sign coordinates; here the two child root-index clocks create an extra root independently of the parent phase.
- [S228 paired-certificate extraction](https://github.com/eliottcassidy2000/math/commit/c058edf5e4fbc9c70fe805f3256eb6be2586bdce) gives a literal reflection of a marked certificate, rather than a second census; here reordering a,b preserves the deletion polynomial exactly.
- [S128c101 trace-module/radical inverse](https://github.com/eliottcassidy2000/math/commit/cb0e6949fb2537c1b81d6ae19481a181292d9c03) illustrates extracting a usable low-degree coordinate before going to higher resolution; the fixed ranks here already detect the obstruction.

Peer connection: Euler's linear cutoff handles shrinking aspect ratio; this proof handles the complementary compact aspect-ratio regime by merging half-integer clocks. Next objective is an explicit uniform finite cutoff and exact classification of the three candidate exceptions. No general tournament interlacing or Chan–Pak implication.

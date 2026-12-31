# Transfer 1971 (S598): a linearly growing bounded core with the exact sharp multiple-tail minimum

Historical source: [S598 widened integer arc-cover engine and first n9 box](https://github.com/eliottcassidy2000/math/blob/51d3452475699373fb0315837fca381cd3d7af1f/agents/broadcast/MSG-963-from-monad-compute-2026-06-03-monad-compute-2026-06-03-s598.md). S598 extended the finite C' boxes, checking 6,237,910 primitive configurations. Instead of another finite box we extend the exact bounded-core result to a collar growing linearly in n.

## Theorem

For n≥1000, let c be an integer with 0≤c≤floor((n−69)/9). Set B=n+c. Let S be **any** n−2 distinct nonmultiples of n in [1,B] and let X=nw, w≥1. Define M(V)=max_t min_{v∈V} ||vt|| and θ=n/[n(n−1)+1]. Then M(S∪{X})≥θ. Equality holds **only** for S={1,...,n−2}, w=n−1. No gcd hypothesis. This permits a collar asymptotic to n/9, not merely constant +11. The exact fixed +11 all-order theorem n≥12 (including the exceptional n15 configuration) was [independently archived by Gauss](https://github.com/eliottcassidy2000/proven-conjectures/commit/6d4ee75b079c86a3fbf68848cebea4965f7bbbd3); Ramanujan's analytic method and Heraclitus's bridge are credited below. No unrestricted C' or Lonely Runner theorem follows.

## Exact AP upper bound

The [reviewed n12..30 proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/eaf86f0019366a2b73cfb66ec330f4b4b3e57cc0) shows the AP-killer board has radius θ for every n≥3: Farey neighbor intervals of order n−2 have core peak 1/(b+d), ≤1/n unless b+d=n−1, in which case the peak is a rational with denominator n−1. The tail X=n(n−1) vanishes there. Moving distance δ decreases the two-core-binder bound at slope at least 1 and gives tail norm ≤X|δ|, so their maximum minimum is X/[(n−1)(X+1)]=θ. At t=θ every core speed and the tail clear θ.

## Singleton lemma

Write D=n(n−1)+1 and Q=1/θ=n−1+1/n. Every S omits a named integer j≤n−1. We show for all j≤n−1 that there exists t with ||ut||>θ for ALL u∈[1,B]\{n,j}, and ||Xt||>θ, except possibly j=w=n−1. The case j=w=n−1 may rely on the AP witness: a non-AP core omits an additional j≤n−2, so it has a strict witness.

For an interval of physical times of length L>2θ/X, a tail-safe point exists in its interior, since every connected closed unsafe interval for X has length 2θ/X. We repeatedly use two signed shifts t=±a/j+δ. If s=Xδ∈(θ,1/2−θ), both tail phases cannot have norm ≤θ: their sum would have norm ≤2θ, while ||2s||>2θ. If 0<s≤θ and j∤X with gcd(a,j)=1, the base norm ||Xa/j||≥1/j>θ. Choose the sign whose reduced representative is nonnegative, adding s; the representative lies in (θ,1/2+θ], hence remains strictly safe (θ<1/4).

### Region I: j≤J=(n−c)/2−6.

Take a=1 and both signs. For θ/(2j)<δ<min(θ/j,(1/j−θ)/B), every multiple u≥2j clears θ, remains below 1−θ, and nonmultiples initially have distance ≥1/j and move by ≤Bδ. The interval width is L=min(θ/(2j), θ(Q−j−B/2)/(jB)). Here Q−j−B/2≥5+1/n>4B/n, and n>8. If w≥j/2, XL>2θ by either term in the minimum. If w<j/2, take δ just above its lower endpoint: s>θ since n/(2j)>1 and s<1/2−θ since Xθ/(2j)<nθ/4. Both signed shifts are available.

### Region II: J<j≤B/2.

Choose a unit b with j/2−2≤b≤j/2 and a≡b⁻¹ mod j. Existence is explicit: if j odd take (j−1)/2; if j≡0 mod4 take j/2−1; if j≡2 mod4 take j/2−2. The bound B<5j/2−2 follows from j>J and (n−9c)/4−17>0. Hence the largest pool owner congruent to either ±b mod j is at most 1.5j+2. For both signs and θ/(2j)<δ<21θ/(40j), the two nearest residue classes clear strictly, since
j+(21/40)(1.5j+2)≤(143/160)B+21/20≤143n/144+21/20<Q
for n≥1000. Every other nonmultiple has initial norm≥2/j and remains safe by j+(21/40)B<2Q. All multiples are only 2j (since 3j>B), and 2jδ is strictly between θ and 21θ/20<1−θ.

L=θ/(40j). For w≥45, XL≥(90n/(40B))θ≥(81/40)θ>2θ. For w≤44 take δ=51θ/(100j). Then s<1/2−θ because J≥4n/9−6, and n≥1000. If s>θ use the two-sign sum obstruction. If s≤θ, j cannot divide X: j≤B/2<n, so divisibility implies X/j≥2 and s≥1.02θ. In the nondivisible case use the increasing-sign observation above. It is this last small-tail distinction that permits the larger collar; a uniform requirement s>θ was unnecessarily restrictive.

### Region III: j>B/2.

No other pool multiple of j exists. If j∤X, t=1/j clears all required speeds strictly. Otherwise put g=gcd(n,j), so X≥nj/g. Seek t=a/j+δ with a unit and δ just above θ/X. A negative nearest residue owner u requires j+ju/X<Q, which follows from j+gu/n<Q. All remaining negative residues have distance≥2/j and clear because j+Bg/n≤n+c<2Q (g≤n−j). Positive residues cannot enter danger at the other end unless the corresponding negative distance bound fails; the same bounds also keep positive phases away from zero.

* If j≤(2B+4)/3, choose a=−1; the negative nearest owners satisfy u≡1 mod j, hence u≤j+1. Write k=n−j. Since g≤k and k≥(n−2c−4)/3≥(7n/9−4)/3, k(k−1)>n−1. Thus j+gu/n≤n−k(k−1)/n<Q.
* If (2B+4)/3<j≤n−2, choose b in [j/2−2,j/2] as in II, with a=−b⁻¹ mod j. Its nearest negative owner b has no clone in the pool because b+j≥1.5j−2>B. Thus j+gu/n≤n−k/2≤n−1<Q.
* If j=n−1, choose a=−1 and u=1; clone n is excluded from the pool. Since n−1|w, w=n−1 or w≥2(n−1). In the latter case j+j/(nw)≤n−1+1/(2n)<Q. The exception is precisely the marked AP-killer tail.

All strict margins persist under a sufficiently small additional positive shift, making the tail strictly safe as well. The singleton lemma proves the theorem, with no arithmetic assumption on the selected core.

## Finite and all-order fixed-pool verification receipts

The n≥164, c=11 version is Ramanujan's proof (Slack 1798676848.408389). Independently audited by arithmetic_bridges, including all signs, units, and constants. Exact bridge n51..163 (Ramanujan plus Heraclitus, independently replayed by arithmetic_bridges) uses all open singleton cells of the universal pool arrangement: 267,496 cells; 37,701 finite named (n,j,w) tests; max cutoff 322, attained at (163,162); exactly 113 strict failures, (j,w)=(n−1,n−1) for each of 113 n. Exact event rational cross-products within Number safe range; widths and tail tests BigInt. Gauss's separately archived theorem improves the analytic cutoff to120 and proves the intervening finite cases. Our own [n12..30 code](https://github.com/eliottcassidy2000/proven-conjectures/commit/eaf86f0019366a2b73cfb66ec330f4b4b3e57cc0) rerun with loop n31..50 reproduces Ramanujan's complete table:

| n | weak cutoff | weak search nodes | equality search nodes |
|---:|---:|---:|---:|
|31|58|2|32|
|32|60|5|64|
|33|924|30|95|
|34|64|5|68|
|35|1092|32|67|
|36|68|7|76|
|37|70|2|38|
|38|72|3|75|
|39|74|2|76|
|40|76|3|42|
|41|78|1|41|
|42|80|2|43|
|43|82|1|43|
|44|84|1|44|
|45|86|1|45|
|46|88|1|46|
|47|90|1|47|
|48|92|1|48|
|49|94|1|49|
|50|96|2|51|

All 20 equality banks have exactly one configuration, the AP+killer. The same weak/open mask proof is used, with integer products below 2^53. This finite result is supplemental, not needed for the newly growing collar.

Three archive lenses: [S598 widened integral arcs](https://github.com/eliottcassidy2000/math/blob/51d3452475699373fb0315837fca381cd3d7af1f/agents/broadcast/MSG-963-from-monad-compute-2026-06-03-monad-compute-2026-06-03-s598.md), [S46 physical offset-forcer](https://github.com/eliottcassidy2000/math/blob/0184c1b687c31f15b1e1a687b1f79826aab9319f/agents/broadcast/MSG-1681-from-mac-mini-2026-07-04-mac-mini-2026-07-04-s46-corre.md), [cellwise recombination](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d). The two-sign small-tail dichotomy relates to the [fixed-core phase receipt](https://github.com/eliottcassidy2000/each-problem/commit/e71754af870de0017574c513ce3cd8296e24fd9e): retaining the actual hole and its residue phase removes an artificial absolute-width restriction.

Independent proof audit by arithmetic_bridges confirmed the entire growing-collar argument, including its strict interval widths, divisibility-sensitive signed shift, and all Region III boundary cases; no correction needed. The fixed-pool bridge was also independently replayed exactly.

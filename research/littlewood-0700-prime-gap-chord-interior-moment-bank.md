# Pass 700: uniform physical interior moment bank for Hardy–Littlewood chord aliases

[Kind-Pasteur March 16 S116k](https://github.com/eliottcassidy2000/math/commit/d0fca4b6243d5f511c65742325078187e218d53e) views the local pair factor (p−1)/(p−2) as a rational musical interval. We use this only as a mathematical ratio, not a claim about melodies. The archived factorization code fails to remove all factors 2 (e.g. it reports the composite 4 as an odd prime factor), and the displayed coefficient at gap 30 should be 8/3, not 16/5 (the latter is at 210). Also the Hardy–Littlewood pair conjecture counts *all* prime pairs at a fixed separation, not just consecutive primes. The chord is multiplicative on coprime arguments, not completely multiplicative.

Use the conventional singular series S(A)=Π_p (1−ν_p(A)/p)(1−1/p)^(-|A|) for a fixed finite set of distinct integer offsets. S({0,2g})=2C₂·Π_(p|g,p>2)(p−1)/(p−2), with C₂=Π_(p>2)(1−1/(p−1)^2). The [earlier 5/77 collision](https://github.com/eliottcassidy2000/each-problem/commit/b2b1ee2915ab3239e00d8911bd506b5603bbe173) uses (4/3)=(6/5)(10/9); this is an exact chord alias. The [existing triple Fourier decoder](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/prime-gap-triple-mark-fourier-decoder-and-three-interior-read-census.md) uses exterior marks to recover endpoint support. Here we retain the **whole physical interior moment bank**, with a uniform polylogarithmic error, and use it to read the first consecutive-gap correction.

## 1. Interior extension score and uniform moments

For 0<a<g define R_g(a)=S({0,2a,2g})/[2 S({0,2g})]. The factor 2 removes the deterministic even-offset boost. Put ν_p=1 if p|g and 2 otherwise. The normalized odd-prime local factor is

    r_p(a)=p/(p−1)                    if a≡0 or g mod p,
    r_p(a)=p(p−ν_p−1)/[(p−1)(p−ν_p)]  otherwise.

In particular at p=3 with p∤g the second value is zero. Let m_(p,k)=E[r_p(U)^k], U uniform on F_p, for any fixed positive integer k. Then for **every integer interval I contained in [1,g−1]**,

    Σ_(a∈I) R_g(a)^k = |I| Π_(p>2)m_(p,k) + O_k((log(2g))^(2k)),

uniformly in g≥2 and the two interval endpoints. The infinite product converges. In particular for k=1 the local mean is exactly one, so

    Σ_(a=1)^(g−1) S({0,2a,2g})/S({0,2g}) = 2(g−1)+O(log²(2g)).

No prime tuple conjecture is needed for these Euler-product identities and mean estimates.

Proof: for every p≥5 write r_p(a)^k=A_p(1+B_p·1_(a≡0 or g)), where A_p is the kth power of the lower value and

    B_p = ((p−ν_p)/(p−ν_p−1))^k −1 = k/p + O_k(p^(-2)).

There are ν_p possible residues for the indicator. All A_p≤1, and all B_p≥0. All p>g have no exceptional collision at an interior mark, so their contribution is the fixed product of the A_p; its difference from 1 is O_k(1/g), since A_p=1+O_k(p^(-2)). Expand the remaining finite product over squarefree divisors d of the primorial of odd primes 5≤p≤g. Each term asks for one of ρ(d)=Π_(p|d)ν_p≤2^ω(d) CRT residue classes mod d. The factor r_3^k is an exact nonnegative bounded residue weight of period three (including zeros); counting the corresponding CRT classes in I differs from the uniform mean by O_k(ρ(d)), irrespective of d or the location of I. The mean term factors as m_(3,k) Π_(5≤p≤g) A_p(1+ν_p B_p/p). The total unnormalized error is bounded by

    O_k(Π_(5≤p≤g)(1+ν_p B_p))
      = O_k((log(2g))^(2k))

by the prime harmonic sum/Mertens bound and the summable O_k(p^-2) remainder in the logarithm. The tail replacement of A_p by m_(p,k) costs O_k(|I|/g)=O_k(1). This also proves the convergence of the full product, since the mean of r_p is 1 exactly and r_p−1=O(1/p) uniformly for p≥5 (in fact the ordinary lower value differs from 1 by O(1/p²)). The result is a sharper interior finite-product estimate than the exterior-character error in the earlier decoder; it does not replace the latter for unbounded exterior marks.

For k=2, direct variance of the two-valued local law gives the explicit read

    m_(p,2) = 1+1/(p−1)^3              if p|g,
              1+2/((p−1)^2(p−2))      if p∤g.

This formula includes p=3. Thus while the **first moment** sees only interval length to its main order, the second moment sees the endpoint factor support through a new Euler product. For instance take g=5·2^j and g'=77·2^j, j→∞. Both chords equal 4/3 independently of j and both first normalized interior means tend to 1, but their second moment limits have ratio

    [(1+1/4³)/(1+2/(4²·3))]
    ·[(1+2/(6²·5))/(1+1/6³)]
    ·[(1+2/(10²·9))/(1+1/10³)] = 1066/1085.

So even a length-normalized, unmarked second moment asymptotically distinguishes this persistent chord alias. This is not a proof of injectivity of the second moment for all supports.

## 2. The first consecutive-gap correction

Let P_h(X) count pairs of primes p,p+h≤X and G_h(X) count consecutive-prime gaps of size h with both endpoints≤X. For fixed even h=2g, write

    A_g=Σ_(a=1)^(g−1) S({0,2a,2g})/S({0,2g}).

Under the ordinary fixed-shift prime-tuple asymptotics for triples and quadruples,

    P_(2g)(X)−G_(2g)(X)
      = S({0,2g}) A_g Li_3(X)+o(X/log³ X).

Indeed a nonconsecutive pair has at least one interior prime. Inclusion–exclusion over the finitely many even offsets gives the triple sum; the error is bounded by the finite sum of counts requiring two interior primes, each O(X/log⁴X) under the stated hypothesis (the usual upper-bound sieve also suffices). The sole even-prime exception contributes O_g(1). This is a statement about the *difference* between pair and consecutive counts. It does not require a second-order error for the pair conjecture. The general inclusion–exclusion strategy is classical; see [Odlyzko–Rubinstein–Wolf, Jumping Champions](https://www.math.uwaterloo.ca/~mrubinst/publications/jumping.pdf) and [Goldston–Ledoan, The Jumping Champion Conjecture](https://arxiv.org/abs/1102.4879). Our contribution is the uniform interior moment estimate and the exact alias separation.

Write K=Π_(p≥5) p(p−3)/((p−1)(p−2)), a universal positive convergent product. For g=5, admissible interior a are 2,3; for g=77 there are 50. A direct rational evaluation gives

    A_5/K=27/4,
    A_77/K=335496582009/1655413760 ≈ 202.66630018.

For each admissible a the p≥5 ratios to K's local factor are (p−2)/(p−3) on a collision, (p−2)^2/[(p−1)(p−3)] when p|g but no collision, and 1 otherwise. The factor at p=3 is 3/2 when g is a unit and a is an allowed residue, and the even prime contributes 2. Thus the displayed rational sums are finite exact computations with no approximation in the ratios, and in fact A_77/K≥150 just by counting the 50 allowed a and using the local lower bound1 at p≥5.

Although the leading pair chord agrees, the two conditional nonconsecutive corrections differ by a large explicit factor. Under a quantitative pair conjecture with error o(X/log³X) at the two gaps (stronger than the usual leading asymptotic), the same difference would separate the consecutive-gap counts at second order. Without that stronger pair error we only conclude the correction difference itself. The moment bank furthermore gives A_g≈2g as g grows, but the fixed-shift tuple hypothesis does not justify a simultaneous growing-g prime asymptotic; that would require uniform error control.

## 3. Finite prime census: the original comparison repaired

Independent sieve through 1,000,000 gives 78,498 primes and the following counts (both endpoints≤N):

| gap h | all prime pairs | consecutive prime pairs | removed (nonconsecutive) |
|---:|---:|---:|---:|
|2|8169|8169|0|
|4|8144|8143|1|
|6|16386|13549|2837|
|8|8242|5569|2673|
|10|10934|7079|3855|
|12|16378|8005|8373|
|14|9878|4233|5645|
|16|8210|2881|5329|
|30|21990|1914|20076|
|42|19838|476|19362|
|154|11003|0|11003|
|210|26175|0|26175|

In particular the pair chord alias 10/154 is quite close in this finite pair census, but the consecutive counts are radically different. This does not verify an asymptotic. Factoring g must strip all factors of 2 before attempting odd factors (or iterate genuine primes); the pure dyadic gaps share the baseline factor1.

Three archive lenses:
- [Three-cut switch singular-series ratio](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/gilbreath-three-cut-switch-singular-series-ratio.md) shows a physically retained residue interaction after unmarked integer rows merge; here a second-moment observer survives a leading-chord alias.
- [Shared Goldbach trimmed three-prime window](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/weil-shared-goldbach-trimmed-three-prime-window-threshold.md) prices moving-window averaging; the current proof is specific to the whole interior of a fixed endpoint separation.
- [A203069 second-order prime-gap signature](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/ramanujan_a203069_second_order_prime_gap_signature_20261213.md) retains actual pair counts before a third-order remainder, a separate issue from the chord's exact Euler factors.

Peer [Kaprekar physical basin mass deck](https://github.com/eliottcassidy2000/each-problem/commit/2924422a8fd8bda87cec00de80a701c7d08d2134) similarly distinguishes a quotient coordinate from how physical inputs weight it. The pertinent next question is whether a small fixed number of normalized interior moments reconstructs the endpoint prime support universally, or whether each finite moment bank admits new arithmetic aliases. No unconditional actual-prime lower bound or Gilbreath proof follows.

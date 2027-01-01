# Transfer 2313 — correlated stranger packets: exact 5/7 law, sharp two-packet limits

## Source and scope

Read [mac-mini June19 S3](https://github.com/eliottcassidy2000/math/commit/596f8e5127f099e629ce51a89dbd039d9ed5fdc6), HYP-2610 and its literal decoupling script. It proposes a 5/7 multiplicative limit for the empty-2/7-window moment when inserting far, dissociated strangers. True independence gives that factor. Metric separation alone does not guarantee multiple independent phases, and a single stranger tending to infinity decouples even along multiples of a fixed core speed. Here the actual correlated fast packet admits an exact folded-sheet interaction and all-height limiting ranks.

For a fixed finite integer core C containing zero, put θ=2/7. Define

    G(C)=∫∫ 1{the circular window W_z=[z,z+θ] misses every e x, e∈C} dx dz.

Thus G(C)=∫sum_g (g−θ)_+ dx over circular gaps g of the core. All endpoints have measure zero. This is the moment in the source, not the probability that at least one long gap exists.

## 1. Exact one- and two-packet decoupling

Let b,c be distinct positive coprime integers and M tend to infinity along any positive integer sequence. The limit of G(C union {bM,cM}) is the integral over independent x,y,z with core phases e x and stranger phases b y,c y. The convergence is uniform with

    |G(C union {bM,cM})−G_limit| <= 2 sum_{e∈C}|e|/M.

More generally for finitely many packet forms b_i M+a_i, add 2 sum_i |a_i|/M to the right. Proof: write x=(J+y)/M with J uniformly distributed among 0,...,M−1 and y uniform independent. Replace x by x'=(J+Z)/M with Z independently uniform, keeping y and z fixed. Then x',y,z independent and |x−x'|<=1/M. Each core phase shifts by at most |e|/M and each slower packet term by at most |a_i|/M. Conditional on all phases, the measure of z where a single phase's membership changes is at most twice its circular displacement. Union bound proves the comparison. It holds along all M, including resonant multiples. A single packet point has the familiar (1−θ)G(C)=(5/7)G(C) Haar limit. Multiple points sharing y need not be independent.

For the pair b,c, conditional on an arbitrary fixed window W_z and uniform y, write y=(J+t)/(bc). The reductions of J modulo b and c are independent uniform by CRT. The hit probability for b y conditional on t is (floor(cθ)+1_{I_c(z)}(t))/c; the other is (floor(bθ)+1_{I_b(z)}(t))/b. Here I_d(z) is the circular arc starting at {d z}, length r_d={dθ}. Expanding and integrating t proves the exact two-point survival probability

    (1−θ)^2 + [|I_b(z) intersect I_c(z)|−r_b r_c]/(bc).

Consequently
    G_limit=(5/7)^2 G(C)+ (1/(bc))∫∫_{core window empty} H(z) dx dz,
where H(z)=|I_b(z) intersect I_c(z)|−r_b r_c.

If either b or c is divisible by 7, the correction is identically zero for every window z. Otherwise the relative start (c−b)z runs around the circle; the sharp upper and lower overlap values are min(r_b,r_c) and max(0,r_b+r_c−1), so for distinct b,c the pointwise covariance takes both signs. Its integral weighted by the actual core window law need not have either prescribed sign.

The statement extends from coprime ratios by dividing b,c by their gcd in the independent y integral. The coprime restriction in the ranking below removes duplicates. The physical core can itself share arbitrary factors with M.

## 2. Exact all-pair limiting extremum on the anchored six-site AP

Take C={0,1,2,3,4,5}. Then G(C)=13/98 and the expected number of positive-length empty-window intervals is B=27/35. Over **every** pair of distinct coprime positive integers b<c, the normalized limiting moment G_limit/G(C) has the unique minimum 12059/24570 at (1,2), and the unique maximum 67121/131040 at (1,4). The independent ratio is 25/49. Thus the actual limit for N,2N is smaller by 3337/171990, while the limit for N,4N is larger by 1847/917280. All these families have arbitrarily large spread.

Some exact values (the ratios at (1,7) and any pair with 7 dividing b*c are exactly independent):

| b,c | G_limit | normalized ratio |
|---|---|---|
|1,2|12059/185220|12059/24570|
|1,3|37097/555660|37097/73710|
|1,4|67121/987840|67121/131040|
|2,3|3725/55566|3725/7371|
|2,5|1507721/22226400|1507721/2948400|
|3,4|559/8232|43/84|
|1,7|325/4802|25/49|

### Infinite-to-finite cutoff

For arbitrary arc lengths r,s, the absolute overlap covariance |intersection−rs| is at most 1/4, by the sharp Fréchet bounds or Cauchy–Schwarz. Hence normalized absolute correction <=1/(4bc).

There is a second independent bound from the primitive of the overlap kernel. The centered periodic indicator of an interval of length r has primitive oscillation r(1−r). Convolve this primitive with the indicator of an interval of length s; its oscillation is at most s*r(1−r), and using the complement instead gives the same bound with 1−s because the total circular integral is constant. Therefore a primitive of the centered overlap kernel has oscillation <=min(s,1−s)r(1−r)<=1/8. In H(z), the relative translation varies at speed d=c−b, so the primitive oscillation is <=1/(8d). Each individual empty-window interval for the core contributes at most that much. Integrating x gives normalized absolute correction <=B/(8 G(C) bc d).

For the proposed maximum excess 1847/917280, these two bounds strictly exclude every pair with bc>=125 or bc*d>=362. For the proposed minimum deficit 3337/171990 the first bound excludes bc>=13, and all pairs with bc<=12 automatically lie in the maximum's finite search rectangle. Only 50 coprime pairs satisfy bc<=124 and bc*(c−b)<=361, largest second index 19. The exact integration below confirms both unique extremizers. Of the 50 rows there are 24 negative, 11 zero and 15 positive covariance corrections. The remaining infinitely many pairs cannot tie either extremum.

### Rational integration replay

An anchored zero ensures all the core empty-start intervals can be written without wrap as [p_i(x),p_(i+1)(x)−θ], using the sorted core phases with terminal endpoint 1. Discard nonpositive lengths. Put L=lcm of positive core speeds and their nonzero differences (for this C, L=60), and use x grid D_x=7*(c−b)*L. The order and clipping of all these endpoints by any horizontal H wall are fixed inside each slab, since H changes affine pieces only at z=j/(7*(c−b)); all intersections of these lines with the core's affine phase boundaries occur on that x grid. Its integral over each allowed z interval is piecewise quadratic in x. Simpson evaluation at the two endpoints and midpoint of each x slab is therefore exact, not a numerical approximation. The total integral is continuous at slab endpoints because boundary changes occur at zero interval length.

In integer ticks D_z=2D_x, at x=X/D_z the phase endpoints are eX mod D_z. Append D_z. For each positive interval [l,u]=[p_i,p_(i+1)−2D_z/7], split at multiples of D_z/(7d). At each tick z compute residual arcs starting bz and cz modulo D_z, lengths (2b mod7)D_z/7 and (2c mod7)D_z/7; split a wrapped arc at D_z. Let overlapTicks be their intersection length. The covariance numerator is

    h(z)=49*overlapTicks−(2b mod7)(2c mod7)*D_z.

Within each H segment the trapezoid numerator (width)*(h(l)+h(u)) is exact; denominator 98D_z² bc before x integration. Multiply the sums at x endpoints and midpoint by weights 1,4,1 and divide by 6D_x. An analogous width sum gives G(C); counting positive core intervals at x midpoints gives B. All comparisons and the 50 limiting rank tests use rational integers.

## 3. A literal exact multi-stranger law without asymptotics

There is an additional algebraic regime where the target (5/7)^d holds exactly, even with small or mutually commensurable stranger speeds. Suppose d positive stranger speeds have distinct 7-adic valuations, each strictly less than the valuation of every nonzero core speed. Translate physical x by 1/7^(a+1), where a is the smallest valuation among the current strangers. Every other phase (including the core) is unchanged modulo one, while the selected stranger moves by a unit multiple of 1/7. For any fixed z, exactly two out of seven translates enter a length-2/7 circular window, apart from null boundaries. Thus the conditional average of its avoidance indicator is 5/7 with all other avoidance indicators unchanged. Remove this row and repeat. The joint empty-window moment is exactly (5/7)^d G(core), with no metric separation at all.

The same argument applies to the independent packet variable y with distinct valuations of its marked speeds and arbitrary fixed (even different) window starts. It supplies a genuine sufficient condition for joint factorization, not an assumption that width makes all phases random. For a pair with equal valuations the coprime reduced ratio has neither member divisible by seven; the variable-start CRT formula above explains why independence cannot then hold uniformly in all window starts. This extends the prime-sector result of [transfer 2301](https://github.com/eliottcassidy2000/each-problem/commit/d2f1a6fc694ab3f3bacdbae6a682d392f96fcfdf) to the moving length-2/7 window observer.

None of these statements bounds joint slow-part safety, or proves the source's proposed extremizer by general recursive decoupling. They repair the specific independence premise at named packet level and distinguish the empty-window moment from the max-gap probability.

## 4. Why the single-stranger rate really is quadratic, with a sharp permanent threshold

A stronger rate is available for this *integrated window moment*, unlike a general discontinuous max-gap predicate. Suppose C has nonnegative integer speeds e<=H and contains zero. Partition physical x by all phase order changes and gap-threshold changes. On each slab the positive-length empty-window intervals have affine endpoints l(x)=e*x+constant, u(x)=f*x+constant. Each has its own actual endpoint speed.

Let b(t)=1_[0,theta](t)−theta, choose its periodic primitive P1 with mean zero, and choose a periodic second primitive P2. For theta=2/7 take explicitly (write t in [0,1)):

    P2(t)= −5t/49 +5t²/14,                 0<=t<=2/7;
         = 5(t−2/7)/49 −(t−2/7)²/7,       2/7<=t<1.

This has oscillation 5/196. The correction from a stranger N>H is

    Δ(N)=G(C union {N})−(5/7)G(C)
        = −sum_{slabs,intervals} ∫ [P1(Nx−l(x))−P1(Nx−u(x))] dx.

Integrating the primitive once more gives each endpoint contribution as signed P2 endpoint differences divided by N minus its marked speed e.

At every slab seam the signed endpoint measures of the allowed-start intervals agree from left and right modulo the circle. One can see this directly from the continuous core phases: an interval may collapse, contributing two opposite coincident endpoints; the remaining intervals match as sets up to endpoints. Equivalently the two one-sided allowed-start functions coincide in L¹, so their oriented boundary distributions agree. The same is true at the full periodic seam x=0,1 because each core speed and N are integers. Hence the sum of all signed P2 endpoint differences without denominators is zero. Subtract 1/N from every denominator factor. Since |1/(N−e)−1/N| = e/[N(N−e)], we obtain the explicit true quadratic rate

    |Δ(N)| <= (5/196) * sum_{slabs,marked endpoints} e/[N(N−e)]
            <= constant/[N(N−H)].

In particular this convergence holds along *all* positive integer N, including every multiple of a core speed. There is no fixed resonant obstruction to the single-stranger limit. Correlated packets are the different phenomenon of Sections 1–2.

### Exact single-stranger threshold on C={0,1,2,3,4,5}

Take clock D=420. The core phase order and 2/7-gap crossings are the rational points k/(7d), d a positive pair difference, k mod7 in {0,2,5}; this gives 36 open slabs, 32 positive empty-window interval pieces and sum of their endpoint speeds 160. Thus the simple bound is (200/49)/(N(N−5)).

More precisely put s_e(r) equal to the signed sum of P2 differences for endpoints of speed e with N residue r modulo D, using the signs from Δ, and e=0,...,5. Every coefficient is exact rational, periodic because P2 is periodic and all seam denominators divide D. Then

    Δ(N)=sum_{e=0}^5 s_e(N mod420)/(N−e),   sum_e s_e(r)=0.

The 420-row coefficient census gives max_r sum e|s_e(r)|=28993/24696, attained at r=160. Consequently the **normalized** deviation |G(C+N)/G(C)−5/7| is at most (28993/3276)/(N(N−5)), below or equal to 1/50000 for all N>=668. Literal exact re-evaluation of the 662 integers N=6,...,667 finds 223 outside this tolerance, with last failure N=440, deviation +4081001835/177250464507116. The sharp permanent tolerance threshold is therefore N=441, not 61.

Some exact examples:
- N=6 ratio 21/26.
- N=61 ratio 7733660749/10827447540, deviation about −0.0000212747.
- N=127 ratio 239990121043/336009662625, deviation about −0.0000499415.

The exact signed quadratic leading coefficient along residue r is lim_{N→∞,N≡r} N²Δ(N)=sum_e e*s_e(r). Its largest value across the 420 residues is 2407/4116 at r=20, smallest −919/2058 at r=30; 150 residues positive, 270 negative and none zero. These describe the remaining genuine arithmetic resonance at order N^(-2), not persistent failure to decouple.

Replay of coefficient bank: generate the above 36 slabs. At a midpoint x, sort phases e*x mod1 with terminal value 1; for gaps exceeding 2/7, store left endpoint speed/intercept and right endpoint speed/intercept minus 2/7. For each r=0,...,419, add negative signed P2 differences from left endpoints and positive ones from right endpoints at both actual rational slab boundaries, using r in place of N. Record coefficients by endpoint speed, compare exact fractions and check their sum zero. For N>=6 insert its residue coefficients into the six-denominator formula. No numerical quadrature or claim of arbitrary unbounded-core recursion is involved.

Independent audit reproduced the CRT law and coupling, all 50 exact pair candidates and sharp extrema, the quadratic endpoint-cancellation proof, all 420 single-stranger coefficient rows, exact 441 tolerance threshold, and the distinct lower-valuation translation argument. No Lean replay.

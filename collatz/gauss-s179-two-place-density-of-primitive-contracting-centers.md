# S179 extension — two-place density of primitive contracting Collatz centers

Status: proved elementary density, limiting real law, and linear-size simultaneous approximation on every fixed real interval. Finite exact controls. Rational odd-to-odd cycles are not integer Collatz cycles.

Source: [S179 periodic-template atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session179_niche_methods_20261104/collatz/RESULT.md), exact first mismatch and phase-corrected rank; [S179 grammar boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session179_niche_methods_20261104/algorithms/RESEARCH.md), uniform margin for any context-free subset of the contracting language. Earlier [THM4483](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4483-forced-charges-two-place-ranks.md) addresses two-place rank and adaptive seams. Here we explicitly arrange the real center independently of a fixed dyadic prefix, with a quantitative continuation cost and a limiting law.

## 1. One long rail, one terminal mark

Use the accelerated odd map U(n)=(3n+1)/2^v2(3n+1) on positive rationals of odd numerator and denominator as well as integers. Fix ANY nonempty finite valuation word w=(a_0,...,a_(l−1)) with positive letters, cost S=sum a_i, and carry B, so its affine map is (3^l x+B)/2^S. Define

    alpha=log_2 3, C=(B+2^S)/3^l.
    L=l+m+1, A=ceil(alpha L)+j, j>=0.
    a=A−S−m.
    W=w 1^m a.

For fixed w,j and all sufficiently large m, a>max(1,a_i); the last mark is unique and W is primitive under cyclic repetition. The word has D=2^A−3^L>0 and carry

    B_m=3^(m+1)(B+2^S)−2^(S+m+1).
    x_m=B_m/D
       = [C−(2^(S+1)/3^(l+1))(2/3)^m]/[2^(j+theta_m)−1],
    theta_m=ceil(alpha L)−alpha L in (0,1).

Proof: after w followed by m valuation-one steps, the map is (3/2)^m((3^l x+B)/2^S+1)−1. Apply final (3x+1)/2^a and collect coefficients. D and B_m are odd. Cyclic carries obey 2^a B_next=3B_current+D, thus all cyclic states of the rational fixed point have odd numerators over the same odd D, exact valuations of W, and positive real values. Since W has a unique largest letter it is primitive; distinct m have distinct primitive periods, so distinct centers. This follows from actual deterministic valuation itineraries of the rational centers, not just formal affine fixed points.

## 2. Exact limiting law and simultaneous density

Because alpha is irrational (3^u=2^v impossible for positive integers), the fractional parts of alpha L are equidistributed. For completeness the nonzero Fourier averages are geometric series divided by their length and tend to zero; approximating an interval indicator by trigonometric polynomials gives equidistribution. The exponentially small relative carry error is bounded by (2/3)^(m+1).

For each fixed j, the limiting distribution is the pushforward of Uniform(0,1) by C/(2^(j+theta)−1). Its support is

    I_j=(C/(2^(j+1)−1), C/(2^j−1))

with upper endpoint infinity when j=0. Within I_j,

    F_j(x)=j+1−log_2(1+C/x),
    f_j(x)= C/[ln(2) x(x+C)].

Adjacent intervals meet and cover all positive reals except common endpoints, which are approached by density. Therefore the positive contracting primitive cycle centers beginning with any fixed word w are dense in the whole positive real line. Distinct centers can approximate from either direction.

Meanwhile all centers have the SAME initial dyadic residue modulo 2^(S+1). If any odd integer n follows w, both endpoints after w are odd in the 2-adic sense, and
3^l(x_m−n)=2^S(U_w(x_m)−U_w(n)).
Thus v2(x_m−n)>=S+1. Conversely every odd residue mod2^K admits such a prefix of cost K: take its K shortcut parity bits (unique affine congruence by S179), then append one odd bit, which chooses one lift mod2^(K+1). Maximal runs from one odd bit up to the next yield the valuation word of total cost K.

**Theorem:** positive odd rational periodic points with primitive contracting words are dense in (0,infinity) × Z_2^× under the diagonal embedding x↦(x,x). More strongly they are real dense in every fixed finite valuation cylinder, with the explicit limiting laws above. This is not density of positive INTEGER cycles.

## 3. Linear period and denominator bit size at fixed real target interval

Fix 0<u<v<infinity. Choose u<u'<v'<v. Uniformly in w, C>=1/3 (last carry contains a positive power contribution and B>=3^(l−1)), and
log_2(1+C/u')−log_2(1+C/v') >= log_2(1+1/(3u'))−log_2(1+1/(3v')) >0.
Choose a subinterval of this log interval lying in a single integer cell, of length bounded below by a positive constant depending only on u,v. Its cell index is an admissible j>=0. The phase theta_m of the tail is an irrational rotation. A finite initial rotation mesh for a fixed positive interval length hits any such interval from any starting phase; this follows from density and compactness of the circle (equivalently one can construct a finite net by continued fractions). Hence after ANY sufficiently large starting m, only a bounded number H(u,v) of extra ones are needed to hit the selected phase interval.

Take start m>=2(S+max a_i+2), which ensures a>max a_i since alpha−1>1/2, and further enlarge by a constant depending on u,v so the relative carry error is small enough that x_m remains strictly above u when its ideal value is above u'. Then x_m belongs to (u,v). Since l≤S, max a_i≤S and C≤(3/2)2^S (sum carry series), the selected j is O(S)+O_(u,v)(1), so both L and A are O(S)+O_(u,v)(1). D<2^A. Combining with the prefix-cost-K construction gives a primitive positive periodic rational in any prescribed dyadic cylinder mod2^K and any fixed real interval, with O(K) word bits and denominator bit length. Constants depend on the real interval, not on the address or K.

For a fixed positive integer n and fixed one-sided neighborhood within distance eps not containing n, this order of growth is sharp: if reduced x=p/q, q odd and x≡n (mod2^K), then |p−nq|>=2^K. Consequently q>=2^K/eps. Thus the least LOG denominator for simultaneous marked approximation has order Theta(K), and the present construction meets that scale. No logarithmic-height-free gluing is possible in this setting.

## 4. The common-prefix mismatch is unchanged by the real center

Take any positive odd integer n with initial word w, and let y=U_w(n). Its subsequent maximal valuation-one run has length h=v2(y+1)−1 (since U_1(y)+1=3(y+1)/2). This is finite; y>0. For every m>h in our family, irrespective of j and the resulting real center, the exact S179 mismatch is at w1^h, with next actual valuation>1. So centers can approximate n from above or below with *identical* matched segment and mismatch. Their formal full-word height sign depends on which real side they occupy, but that full word is not followed by n. This makes explicit why merely choosing a closer real center cannot supply an inter-template rank.

For fixed w and j, A−alpha L=j+theta_m stays bounded while L→infinity; the multipliers 3^L/2^A stay in (2^(−j−1),2^(−j)). Thus these words (when written as shortcut parity words) escape every fixed finite bank of context-free sublanguages contained in the contractive language, by the uniform-margin theorem in the source. This links actual two-place density and the source's grammar boundary, without asserting that actual integer paths require these particular words.

## 5. Exact computational controls

All words length1..4, letters1..4, m in {10,20,40,60}, j in {0,1,2,3}; only retain unique-max terminal mark. JS BigInt independently accumulated carry, replayed all rational valuations with odd denominator, and verified the same-period endpoint and prescribed initial residue. 5,059 full cycles, 196,589 exact step checks.

For six fixed prefixes (1),(2),(3),(1,1,3),(4,2,3),(1,4,1,2), j=0..3, m=100..2099, classify x/C by the four ideal phase bins using exact fourth powers:
if R=1+C/x, test R^4 against 2^(4j+k), k=1,2,3. The 24 bins of 2,000 observations each were either (499,499,500,502) or (499,499,499,503); these are finite controls, not the proof of the limiting density.

Direct two-place coverage: every odd residue mod2^K, K=1..8, and intervals (1,2),(10,11),(1/10,1/9). Take the K-bit shortcut parity word of r; choose r or r+2^K to end at odd, split at odd contacts to obtain w of cost K. Scan m from 2(K+max a_i+2), j=0..K+15; accept by cross multiplication. 765 exact witnesses, maximum extra m over all tests respectively 2,134,11; max unreduced D bit length 66,246,81. The fixed-width theorem uses a rotation mesh, not these sample caps.

## 6. Recovered source refinement to preceding S177

S179's [primitive-order domains](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session179_niche_methods_20261104/oddperfect/PROOF.md) already gives the sparse order-domain theorem independently of the S177 extension. It sharpens our deliberately loose Euler menu: q=1 mod4 gives an odd prime in q+1, so order2 is also a compulsory level, and ALL Euler lengths belong to O_q. The baseline count is (k−1)^k per named Euler role. Also the primitive Hall inequality is redundant after all actual forced incoming loads are charged, exactly as this source notes. The added S177 abundance staircase and mixed ell-free localization are separate; do not treat repeated menu proof as historical novelty.

## 7. Broader dictionary

Historical roots: S179 phase-corrected rank atlas; S159 guarded Ferrers address; S170 reset matching valuation seam; S178 first positive arithmetic ghosts. The archived two-place THM4483 is distinct from this quantitative center construction. Heraclitus' joint clock inversion and Cauchy's ordered visit sweep remind us that real phase density does not identify a chronological lift. A unique terminal valuation supplies a primitive word but no descent at its mismatched boundary. The common rank and integer trajectory convergence remain open.

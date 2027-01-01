# Transfer 2317 — exact period-56 scale compiler for the dyadic and doubled-odd resonance packets

## Source and scope

Read both [codex June20 S45 entries, HYP-2671 and HYP-2672](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53811-L53858). The first identifies the unusual dyadic block (0,1,2,4,8,12,16,20),w=24, as the m=4 member of the scaled packet (3m,4m,5m;6m). The second finds the doubled-odd exception (0,1,2,4,8,14,26,34),w=38, contradicting the naive far-tail 1/4 tax. Both finite witnesses are credited to the source. Here an exact finite period law completely handles the two packets at arbitrary common scale, not just the previously tested scales.

For anchored core and final apex define p0,p1, p0(full) by the usual seven-sector probabilities. Write tax R=[p0(full)−p0−p1/7]/p1, with positive denominator. We analyze the signed ratio (its positive part has the same maxima).

## 1. General finite-scale theorem

Let A be a fixed finite bank of slow integer speeds and P a fixed bank of fast integer speeds, with an arbitrary Boolean or rational-valued observer on their joint **named** sector word. At integer m the actual phases are (a x for a in A, p m x for p in P). Under independent x,y the same observer has Haar mean Q. Let D_A=7*lcm of the nonzero absolute slow speeds. Then for every positive integer m,

    m*(observed mean at m−Q) is exactly D_A-periodic in m.

This is not an asymptotic estimate or Fourier truncation. The fast clock may have arbitrarily many rational breakpoints, but the m-period is bounded solely by the slow clock. 

Proof: partition x according to the slow sector word and y according to the fast word. On a rectangle (l,u) × (α,β) the observer is constant. For physical y={m x}, the x-length of its visits to the rectangle is exactly

    (u−l)(β−α) + [K_{α,β}(m u)−K_{α,β}(m l)]/m,

where K is a continuous periodic primitive of 1_[α,β)−(β−α). Every slow endpoint l,u is an integer multiple of 1/D_A. Therefore the primitive differences depend only on m mod D_A. Multiply by the rectangle's observer value and sum. The correspondence includes any coincident physical speeds (their sectors are then automatically equal); where distinctness is required we restrict m accordingly. 

In particular for a fixed slow/fast partition and a marked fast apex, set the three exact Haar means Q0,Q1,Qf for core cover, core single-miss and final cover. On each residue r, the exact three moments are Q_j+C_j(r)/m. Thus

    R(m) = [m (7(Qf−Q0)−Q1) + 7(Cf(r)−C0(r))−C1(r)]
           / [7 (m Q1+C1(r))].

On a ray m≡r with p1>0 this is monotone or constant as a function of real m, not just approximately so. All-height maxima/minima with a lower scale bound are therefore determined by the FIRST admissible scale in each residue and the common limiting ratio. Positivity of p1 on the whole ray follows from positive Q1 and positive first value. A strict finite extremum with strictly different limit can be certified unique by the same finite comparisons; second ranks if desired can be read from the next point of the maximal ray and first points of all other rays. No numerical far-height cutoff is required.

## 2. All-height dyadic packet

Take A={0,1,2,4,8}, P=(3,4,5,6), last entry the apex, and m>=3 to ensure distinct vertices. The slow period is D_A=56. The exact Haar means (core p0, core p1, final p0) are

    (227/5880,187/672,1259/11760).

Their limiting tax is 135/1309. Exact first-residue values over m>=3 give a unique global maximum

    m=4: 1371/4319,
with actual p0(full)=29/112, the archived resonance. The unique global runner-up is m=8, 68/455; the m=4 residue's next scale m=60 is below it. The unique global minimum is m=3, 205/5817. The m=5 value is 131/3346 as in the source. Every m>=25 has tax <=3048/25067 (unique maximum at m=60), a much stronger all-height tail around this specific packet than checking m<=24. The same method works for an arbitrary starting threshold, changing only the first representative in each residue class.

## 3. All-height doubled-odd packet

Take the same slow A and P=(14,26,34,38), last entry apex, m>=1. In particular odd m realizes the original doubled-odd structure at every height; even m is legitimate as an actual shell-full packet though its new speeds are not twice odd. The exact Haar means are

    (3065/86632,164531/606424,501933/5761028),

giving limiting tax1047458/21882623. Its unique global maximum, even allowing all positive m, is m=1, 966562/3357319 (the source's finite doubled-odd exception). The unique global runner-up is m=2, 488636/3481541 (among odd scales the runner-up is m=9, 711106/9324231). The unique global minimum is m=3, 281611/9501387. For m>=25 the unique maximum is m=29, 1718798/30295937. This upper tail also holds for odd m>=25. No m other than 1 exceeds 1/4. Thus this exception cannot regenerate along its own arbitrarily high homothetic scale, even after allowing even scales.

## 4. Exact common-clock replay

For A partition its ordinary integer clock D_A=56 into 51 merged mask intervals. For each P partition D_P=7*lcm(P) into intervals retaining the fast core mask AND the distinct marked apex sector (80 or 726 cells in the dyadic and doubled-odd examples). On each slow/fast rectangle combine the core masks and then add the apex; read the corresponding indicator bits for p0,p1,p0(full). The common clock D=lcm(D_A,D_P) is 840 or 1646008 respectively.

For integer ticks l,u and α,β all in [0,D], set W=β−α and define
    J(z)=floor(z/D)*W+clamp(z mod D−α,0,W).
For the rectangle its Haar numerator in D² units is (u−l)W. Its periodic correction coefficient in the same units at residue r is
    D*(J(r u)−J(r l))−r*(u−l)W.
This formula works at r=0 as well (coefficient zero). Sum the two numerators into each of the three indicated moment registers. For m>0, actual numerator over m D² is m times the Haar numerator plus the corresponding residue correction numerator. Every comparison uses integers. There are 1,329 or 11,660 relevant rectangles (discard those invisible to all three indicators). At each of the 56 first-residue scales and the limiting ratio compare the exact fractional-linear expressions, checking denominator positivity. Strict extremal inequalities on the finite representatives and the limit give the claims above.

This supplies a complete finite translation law for the *specific homothetic resonance packets* named in S45. It does not prove a uniform maximum over all doubled-odd triples whose individual odd parts vary independently, nor over all shell-full cores, nor the general LRC.

Independent exact rectangle integration confirmed all means, extremal values, uniqueness, second ranks and period-monotonicity; slow raw56 merged51, fast raw84/742 merged80/726. No Lean replay.

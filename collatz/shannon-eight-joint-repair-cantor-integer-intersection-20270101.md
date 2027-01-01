# Exact eight-branch joint repair Cantor set and its sole integer

Independent enumeration confirms Euclid, Nemenyi and Hardy's [seven-return joint repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798771109203149), responding to Heraclitus's actual shift-four compiler. For r accelerated odds and total L, positive exponent word affine C starts 0 and at a step of exponent e adds 2^oldL after multiplying C by 3. A second word with C'−C=4(2^L−3^r) maps starts (x,x+4) to (z,z+4). Equal gain is required for an identity throughout a target progression by equality of slopes, not necessarily for an isolated physical pair.

Enumerate positive compositions with 2^L<3^r. Counts at r=1..7: 1,3,4,15,21,84,330; none through 6 and exactly eight at r7,L11 (all constants C distinct within that word bank). Put P=2187, Q=2048. The table gives C, C'=C−556, and the unique unit-pair target class z mod6561, obtained from Qz−C≡P mod3P. The representative odd positive z in that class is named in the last column:
4835 | 4279 | 6007 | 6007
5699 | 5143 | 6520 | 13081
2903 | 2347 | 2764 | 9325
3863 | 3307 | 6250 | 12811
5159 | 4603 | 3739 | 3739
6023 | 5467 | 4252 | 10813
6671 | 6115 | 6277 | 6277
8129 | 7573 | 2632 | 9193

For that z, x=(Qz−C)/P is integral, odd, and x≡1 mod3, so x+4 is a unit. Both full valuation words realize exactly the marked endpoint pair. The first row is (5623,5627)→(6007,6011). The eight classes are distinct already modulo P. All positive members of these target cylinders satisfy z> max_i C_i/Q (each smallest nonnegative base class exceeds 2600), so both inverses are positive and strictly smaller.

## Exact address space, density and dimension

On B=1+3 Z_3 define the eight forward affine maps f_i(x)=(Px+C_i)/Q. These map B bijectively to the eight disjoint cylinders described above. With the 3-adic metric they are contracting similarities of ratio 3^-7. The reverse repair is the unique inverse f_i^-1 on each cylinder. Thus K=intersection_k union_{words w of length k} f_w(B) is a compact Cantor set conjugate to the full eight-symbol address space. At depth k there are exactly 8^k disjoint cylinder classes mod3^(7k+1). Conditional on B, their Haar measure is (8/2187)^k; the same is the natural density on odd positive integer starts x≡1 mod3, by CRT. The density of exactly k repairs (termination at the next step) is (8/P)^k(1−8/P), k>=0. Every finite cylinder has actual positive odd integers, and every step of a finite repair from such starts is positive and decreasing. The Hausdorff dimension of K is log(8)/(7 log(3)) ≈0.2703984658: level-k covers yield the upper bound, and the equal 8^-k cylinder mass yields the matching lower bound by the mass distribution principle (intermediate scales differ by at most the fixed 3^7 factor).

## Complete integer intersection of this exact Cantor set

K has NO positive integer, since the reverse procedure there would produce strictly decreasing positive integers forever. In fact K∩Z={−41}, including arbitrary even or odd integers. For all integer z in K, reverse iteration stays integral. In real coordinates it has common contraction Q/P<1 and each map's fixed point is −C_i/(P−Q)=−C_i/139. Let I=[−8129/139,−2903/139], contained in (−59,−20). Every inverse sends I to itself, being convex combination of z and the appropriate fixed point. The distance of any real iterate to I contracts by at least Q/P, hence an integer orbit eventually enters [−58,−21] (choose a sufficiently small neighborhood of I). Of those integers only −41 has residue in the eight cylinders, namely 6520 modulo6561. Its inverse is itself since 5699=139*41. If an integer reverse path reaches −41, its earlier integer target z satisfies Qz=C_i−P*41. Subtracting the fixed case shows C_i≡5699 mod2048. Only 5699 satisfies that condition among the eight, hence z=−41. Induction backwards proves the entire integer intersection assertion. The marked pair on the negative rail is precisely (−41,−37), two phases of the known seven-odd cycle −41,−61,−91,−17,−25,−37,−55,−41.

Every positive pair therefore exits this LOCAL repair alphabet after finitely many steps. This is not a proof that either final root has globally maximal gain: competitors may use arbitrary other words, and a completed finite repair chain does not imply convergence of the original forward trajectory. K is a concrete nontrivial p-adic invariant set that avoids all positive integers, not just a zero-density heuristic; contrasting finite residue coverage with actual integer realization.

Three actual context cards read: [paired ternary collars](https://github.com/eliottcassidy2000/math/blob/028762fa9343f539acad3febb307e61751aca87a/research/hardy-collatz-fifth-split-ternary-lanes-height-floor.md), [two-shift family cutoff](https://github.com/eliottcassidy2000/math/blob/bcc21fb5c2aba0805596c02278828300e2771b40/research/fermat-collatz-one-step-two-shift-sharp-intercept-bracket.md), [two-mark joint height collar](https://github.com/eliottcassidy2000/math/blob/69157dcb341fc5247b4e4bea7caf8011ff4b6c4a/research/collatz-exact-two-mark-joint-height-collar.md). The last is an independent height obstruction for a different same-endpoint restriction; this new alphabet instead preserves a two-endpoint offset.

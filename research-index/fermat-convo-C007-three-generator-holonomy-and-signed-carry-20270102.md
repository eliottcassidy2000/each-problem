# C007: cubic exterior holonomy, a ribbon defect census, and a signed arithmetic resultant

Source receipt: actual Slack attachment F0D0483V8P9, length 1,147,554 UTF-16 units, read [46473,58434) in full. The conversation proposes three periodically activated exterior generators, four experiential windows, octagonal phase and a nilpotent D with D^4=0. This is a mathematical model, not a demonstrated psychological law. Its final warning (a repeated cubic interaction requires renewal) matters: projection to a graph is not iteration of D.

Atlas-first: read abstract-structures/atlas/fermat-start-here.md and concepts/README.md. The marked source's geometric lag ratio is 1+sqrt(2); it does not resolve the tie between cyclic lag 3 and lag 5 without a chosen direction and internal state.

## 1. Literal finite cyclic three-generator chart

Let n>=3, c_i in Z/3 be the named outgoing creation generator at phase i mod n; require adjacent c_i distinct, including at the seam. On H = R^n tensor exterior R^3 let
D(e_i tensor u) = e_(i+1) tensor (e_(c_i) wedge u).
A proper marked coloring has b bad triple windows (the three generators are not distinct). Each D^j sends an exterior basis element either to a signed basis element or to zero; different surviving input indices and masks have different output indices and masks. Thus
rank D^0=8n, rank D=4n, rank D²=2n, rank D³=n-b, D^4=0.
The last assertion holds for every coloring because every product of four creation operators in three variables vanishes. Consequently the exact Jordan block multiplicities for lengths 1,2,3,4 are respectively 2n, n-b, 2b, n-b, by the second difference of the rank list. They sum to dimension 8n. The basis graph is a disjoint union of directed paths of those lengths: every nonzero edge has unique predecessor and successor, and grade strictly increases. Gauge away signs on each path; D+D* has the multiset of path adjacency eigenvalues 2cos(pi k/(ell+1)), 1<=k<=ell, with these multiplicities. It records b, not the positions of the bad triples. D³ has exactly n-b nonzero mutually orthogonal input/output pairs, so on those pairs D³+(D*)³ is a signed swap, not a propagating cubic walk.

Define s_i=c_(i+1)-c_i in {+1,-1} mod 3. The bad triple condition is s_i != s_(i+1). This is an exact binary derivative of the ternary clock. A cyclic sign word with p pluses lifts to precisely three colorings if 2p-n=0 mod3 and none otherwise. The number of colorings with b=2j>0 is therefore

  (3n/j) sum_{1<=p<n, 2p=n mod3} binom(p-1,j-1) binom(n-p-1,j-1).

Indeed positive and negative runs each occur j times, their ordered compositions have the displayed counts, and a marked starting positive-run boundary has n placements and j choices per word. For b=0 the number is 6 if 3|n, else zero. In particular a perfect cyclic chart requires 3|n; otherwise at least two bad windows, achieved by a two-run word with 2p=n mod3 (there is an eligible p in 1..n-1 for n>=4 not divisible by 3). At n=8 the full distribution at b=0,2,4,6,8 is 0,72,108,72,6. Thus the maximal rank of D³ on this literal octagon is 6, not 8.

A seam can instead carry a genuine permutation of the three internal axes. In the unfolded chart use c_i=i mod3, and identify the state at n with the state at 0 by the cyclic permutation e_a -> e_(a-n mod3), extended to exterior powers. Then every consecutive transported three-generator word is distinct; D³ has full rank n. The order of the seam permutation is 3/gcd(3,n); the minimal untwisted cyclic cover degree is that same number. For the octagon it is 3, producing 24 sites; for a simultaneously alternating parity mark the total clock is lcm(2,3)=6. This is a marked bundle correction, not a numerical identity between 8 and 24 independent of the clock.

## 2. HN section 29 (ribbon.tex) actual full source read

Pinned openai/math a2bbc6fd79ca59f967fa6599169d1e688ca75185, preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/ribbon.tex (30,717 UTF-16 units, EOF). Read the three-step chord identity, pinwheel distance, hairpin, finite model, all 29 SAT-test descriptions and the outward induction. The source proves run lengths 1 or 3 for changing sign on a sufficiently large chain, excludes neighboring 3-runs, and canonical alternating baseline obtained by flipping the middle of each run of 3. It then uses geometric comparisons to exclude a changing-sign cycle other than the six-cycle. I did not replay the SAT tests.

An exact census in the intermediate sign-word relaxation: on a labeled even cycle n>=6, choose an alternating binary baseline (two choices) and j flip centers at cyclic separations at least 4. This bijects onto the locally admissible nonconstant signed words with j length-three runs. The inverse flips their centers back. The number for j>0 equals 2n/(n-3j) binom(n-3j,j); for j=0 exactly two. To see it, the marked cyclic gaps each >=4 sum to n; subtract 3 from each, giving compositions of n-3j into j positive parts. There are n choices of marked center, j centerings per set. The resulting words have no adjacent length-three runs and no run of length two or >=4. The locally admissible sign sequences therefore grow exponentially (the gap recurrence has characteristic lambda^4=lambda^3+1); local finite word legality does not imply physical geometric realizability. The marked comparison induction of the actual source is precisely the missing global obstruction. This is not a new Hadwiger–Nelson proof.

Replay: exhaustive sign derivative words n=3..13, 16,374 proper labeled colorings; direct ranks for n<=9 by applying every one of the 8n basis states for up to four steps. The counting formula and total 2^n+2(-1)^n agree. Exhaustive separated defect masks at even n=6,8,...,20 give 1,319 masks; the circle gap formula agrees.

## 3. A uniform odd-power signed arithmetic resultant (Sierpinski lane)

Independent abstraction of the signed Catalan work in owner thread 1798828932.833499. Use odd k, h=v2(p-1) for a prime divisor of composite k2^n+1, and its cofactor sharing height h in the high factor-height chart. Write d=n-3h, r=h-d, U=2^d,t=2^r. The standard marked equations in the high chart are x²=tUc+z, xz=kU+c with x,z,c positive odd. For Catalan numbers C_m (C_0=C_1=1) put
R_i=c z^(2i) - sum_{m=1}^i C_m k^(m+1)(U/t^m) z^(2i-2m).
For d>ir these are odd integers and R_i=z² R_(i-1)-C_i k^(i+1) U/t^i. Mod M=U/t^i, R_i=c z^(2i), R_(i-1)²=z^(4i-1). If R_(i-1)>0 and R_i<0, put v=-R_i>0. Then the exact positive binomial
  M divides R_(i-1)^(4i+3)+v^(4i-1).
Indeed v=-R_(i-1) z² mod M; raise to 4i-1, which is odd, and use z^(8i-2)=R_(i-1)^4. The 3,7,11,... exponents are structural: the two powers differ by four at every stage. This generalizes the first negative-R1 result, not a guarantee that its bound iterates indefinitely.

A useful independent mixed-sign reduction at q=(c²-z³)/U<0, R1>0 (now subsumed by Weil's stronger global square identity): with a=-q and tR1=2kc-a, c z²=k²U/t+R1, the latter implies c^7=R1³ mod U/t. Thus a^7=(2k)^7 R1³ mod t when d>=2r. From the coupled chart c z²<=C_k U/t, a<=z³/U, z³>U, R1<=2kc/t, and R1<=C_k U/(t² z²) (positive Catalan remainder), one gets a<=C_k U^(1/2)/t³, R1<=C_k U^(1/3)/t². Whenever U<=t^(44/7) 2^(-D(k)), the two positive sides of the congruence are less than t for large r (choose D to absorb the first constant; the second has exponent <1). Hence equality. Unique factorization gives R1=b^7, a=2k b³ for an odd integer b>0. Then c=b³+t b^7/(2k) gives v2(c^7-b^21)=r-1, contradicting c^7=R1³ mod U/t, whose modulus depth d-r>=r. This excludes the mixed negative-q branch in this band by parity, rather than the alternate finite polynomial bank. Weil's subsequent exact square identity excludes negative q globally in the high chart, so do not advertise this as a new best sign fence.

No prime witness or minimality assertion; current priority is the actual five unresolved multipliers. Lagrange is separately investigating prime-witness search. The formal transfer here is not identification of the exterior-operator defect with the numerical carry.

## Three fresh actual archive reads (pinned 7aa86d85a019c1b5744e217af7c38e608234b470)

- research/chan-pak-one-apex-mirror-deficit-square-root-carry.md: exact binary mirror gap 1+3u+(u mod2) and integer-centered hidden zero gap; actual carry correction, not generic square-root analogy.
- 04-computation/pascal_fibonacci_alignment.py: 3-strand binomial chart and parity cross-alignment. Its displayed growth-rate comparison explicitly corrects the initial direction: 4^(1/3)<phi; period-six index decomposition does not assert a finite period of the sequence itself.
- 05-knowledge/results/moore_fixed_order_spectra_20261124/FANO-AND-FOUR-SEAM-DECODER.md: odd-multiplicity source constraints distinguish pencil vs Fano, and four +2 channels are indispensable within the specified modular decoder; no general Moore or Chan–Pak proof.

The synthesis is the need to track named seams: cyclic creation rank, HN local defect mask, arithmetic remainder sign, and modular observer chart are each precise but structurally different.

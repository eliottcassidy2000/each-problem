# opus S71 recovery: all PRIMEGAME return products, all actual cycles, and balanced triangular families

Hadamard chronological pass 10: opus:2026-10-31:S71. [Archived handoff](https://github.com/eliottcassidy2000/math/commit/6683553ba8d5b291dbaedc700134b2ff784106fb), [source block and metagraph note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_blocks_register_decomposition_metagraphs_20261031.md). It checks products only through length four and interprets the flag graph as bipartite except idle loops. We recover the complete all-length formal return semigroup, then impose the actual priority dynamics. Separately, extend its triangular semiprime rule to the old balanced p,p³,p²qr shapes and account for 820. No new primality or halting algorithm is asserted.

## I. All multiplicative identities of Conway's fourteen fractions

Use rules A–N exactly as in S70. Let a,b,c,d,e,f,g,h,i,j,k,l,m,n denote their nonnegative multiplicities. A multiset product is 1 iff the exponent balances over the ten prime registers vanish. In that case there are exactly four free nonnegative integers c,d,j,m, and the counts are

 A:2c+d+m, B:c+d+m, C:c, D:d,
 E:c+d+2m, F:c+d+2m, G:d, H:c,
 I:0, J:j, K:j+c, L:c+m, M:m, N:0.

Proof: from the 23 and 29 registers d=g and e=f. The 2-register gives b=d+l; the 5-register gives n=0. The 19-register gives h=c. From 3, e=b+l-c; from 7, a=e+c-m=b+l-m. The flags 17 and13 give i=l-m-c and k-j=l-m, while 11 gives k-j=c. Thus l=c+m,i=0, and substitution gives precisely the table. Conversely its values satisfy every register, so no integrality condition or remaining cone inequality is hidden.

In particular this is a FREE commutative monoid on four primitive relations, not merely a rational nullspace:
- JK, length2;
- ABDEFG, length6;
- ABE²F²LM, length8;
- A²BCEFHKL, length9.

The length generating function for identity multisets is exactly
  1/((1-z²)(1-z⁶)(1-z⁸)(1-z⁹)).
The preexisting length-at-most-four observation follows; the leading six-fraction orbit in S70's rule histogram is the primitive non-toggle data return. These are formal products and do not imply that the fractions can be applied in any order or from any starting integer.

## II. Actual priority cycles, including arbitrary multiple flags

**Theorem.** Every positive-integer cycle under Conway's PRIMEGAME first-applicable dynamics has minimal period two or six. Both occur. This is not a statement that all trajectories enter cycles; the distinguished prime-producing trajectory does not. Arbitrary prime factors outside the ten registers are unchanged and irrelevant to rule eligibility.

For period two the recurrent pair is JK on states with data 3=7=0, all flags except 11/13 absent, with flag counts (T-1,1) and (T,0) for T>=1. Data 2 and 5 are unrestricted. The period-six cycle has the cyclic word GBDEFA. Its G-ready phase is exactly
  e_3=e_5=e_7=e_29=0, e_17=1,
  e_11>=1, e_23>=1, e_2 e_19=0,
  e_13>=0 unrestricted.
Other nonmentioned exponents in this ten-register list are nonnegative (those are all registers).

**Proof.** Any cycle yields a formal product1, so I,N cannot occur. If any flag is present, a rule among A–K necessarily applies, because each flag has its own pure denominator fallback. Thus L,M never apply in a flagged cycle. With no flags, only L,M,N could occur; no such nontrivial identity exists. We are in the flagged case, so l=m=0 and the formal equations force c=0. Only d copies each of A,B,D,E,F,G and j copies each of J,K may occur.

If d=0, only J,K fire. No other flags can be present at a J/K step, their pure fallback rules preceding both. The 3 and7 exponents must be zero in a two-way recurrent cycle: J creates an 11, enabling E if 3 is present, and K creates a 13, enabling A if 7 is present. J has priority over K, so recurrent flag counts are exactly (T-1,1)↔(T,0), minimal period2.

If d>0, flag pools 13+17, 19+23, 11+29 are each positive and invariant along the allowed rules. The 19/23 pool precludes J or K (G or H would precede), so j=0. Examine any G-ready state in the cycle. F is inapplicable, hence 29=0, the 11/29 pool implies 11>0, and E inapplicable implies 3=0. D inapplicable means either x=e2=0 or y=e19=0. G requires23>0.

Suppose17=0 at this G-ready state. Then13>0 and A inapplicable implies7=0. After G, 5 increases by one and19 increases by one. If x>0 then y=0, D fires once, reducing x by one and restoring 23. With no 3/7/17, A/B/E/F cannot become enabled. Repeated G/D blocks exhaust x, after which G depletes 23 and H must fire (forbidden). Hence such a state cannot lie on a d-cycle.

Thus17>0 and B inapplicable forces5=0. After G, B fires once. If 7>0, the newly produced 13 makes A fire, with 17>0 and 3>0 but5=0, so C fires (forbidden). Therefore7=0. If17 originally exceeded1, C likewise immediately follows B because 3 has increased and5=0. Thus original17=1. After GB, the 2 and19 counts are x+1,y+1; because xy=0, D fires EXACTLY once. E then consumes the single 3, F restores one 7, A consumes that 7 and restores17=1. This is GBDEFA and all original ten exponents return. Conversely every displayed G-ready state follows those six rules by those same priority checks. The six states are distinct (at least one data/flag register differs between consecutive stages, and the minimal return cannot be a shorter nonempty formal relation other than JK, which is absent). This proves the exact cycle classification, not merely a bound on period.

Example periodic start at the G-ready vector (0,0,0,0,1,0,1,0,1,0) on the ten primes is 11·17·23. It follows GBDEFA to itself. Cycle examples from multiple flags thus differ qualitatively from Conway's actual single-flag prime-generation orbit.

**Exact replay.** Exhaustively tested 1,961,256 nonnegative exponent multiplicity vectors of length<=10 against the displayed generator polynomial. For lengths 0..10 the identity counts are 1,0,1,0,1,0,2,0,3,1,3. Separately followed 5,183 starting states (data exponents0..2, flags0..1, excluding the zero exponent vector) for 100 transitions each: 3,691 reach period2, 571 reach period6, 921 have no observed repeat in that window. Every observed recurrent state matched the analytic form above. Finite checks do not claim termination of the remaining starts.

## III. Triangular numbers in the inherited balanced shapes

S71 credits the semiprime criterion pq triangular iff q=2p±1 for distinct primes p<q. For the separately established balanced divisor shapes p,p³,p²qr (the three primes in the last shape are distinct), the exact triangular subfamily is as follows.
- The prime case contains exactly 3. No prime cube is triangular: for odd p, the consecutive factors of 2p³ must be 2 and p³; p=2 gives 8, not triangular.
- If p=2 is repeated, the even balanced shapes are exactly 4qr with q<r odd primes and r=8q±1. Indeed 2N=8qr, adjacent factors are 8 times a coprime subproduct of qr and its odd complement; 8 vs qr is impossible (distinct odd primes have product>=15), leaving 8q vs r.
- If the prime2 is a singleton, N=2p²r for distinct odd primes p,r. The possible adjacent factors of 4p²r are 4 against p²r, 4r against p², or 4p² against r. The first is impossible by magnitude; the second is impossible modulo 8 (p²≡1,4r±1≡3 or5). The minus sign for r=4p²−1 factors as (2p-1)(2p+1), so precisely r=4p²+1 prime works.
- For all three primes odd, let A range over p²,q,r,p²q,p²r,qr. Exactly the cases |2A-N/A|=1 are triangular. Each successful split is one partition into adjacent coprime factors. This is an explicit six-shape test, not a conjecture about how often primes satisfy it. In particular p²=2qr+1 is impossible mod8.

These equalities display why 8 and 4 (the old twin-prime-sandwich candidates) appear in EVEN balanced triangular shapes: the original triangle identity n(n+1)=2N requires the entire 2-power on one side. The first cases are 3=T2, 276=4·3·23=T23, 666=2·3²·37=T36, 820=4·5·41=T40. In the 820 case 41=8·5+1, giving a precise relation with the old 20/41/42 divisor identity: 820=T40=20·41, σ(820)=σ(20)², and both s(20)=22 and the repeated-2 shape are marked separately. No assertion follows about frequencies of such prime pairs. Tested all 319,425 numbers of the three shapes through 2,000,000 against the exact triangular square test.

## IV. Crosswalk and scope
- S71's four-block flag unions and bipartite K_(2,3) flag machine, [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/primegame_blocks_register_decomposition_metagraphs_20261031.md): the formal odd length-nine identity uses a state-free loop; the actual recurrent flagged condition kills it entirely. Two and six are exact native periods, not the metagraph three-move law.
- S71's triangular semiprime rule and older repeated-prime F=U+S divisor shapes give the 4/8 triangular split above.
- S71's complement-move metagraph quotient counts named physical routes rather than arbitrary algebraic products. Our nonnegative relation monoid and actual priority word are similarly different structures.
- Later S71 handoff also recovered [THM-4853](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4853-primegame-step-counts-in-closed-form-oeis-a007546-is-the-15-14-list-a007547-the-conway-1987-list-and-their-difference-is-a-sum-of-largest-proper-divisors.md), the prior exact phase-total/cubic-runtime proof. The fresh S70 contribution is instruction-resolved counts and six-rule frequencies, not priority of those totals.
- The old six-rule runtime bank is now the primitive formal six-step relation; the hierarchy of normalized returns is not simply graph edge count. Euclid's [positive mixed run weights](https://app.slack.com/archives/C0CR5PHT4LR/p1798040913442629) likewise retain legal compositions rather than multiply scalar summaries.

Next: characterize nonperiodic trajectories from arbitrary multiple-flag states; the recurrence theorem by itself does not supply decidability or boundedness beyond cycles. For triangular balanced shapes, study actual density or prime-dependent obstructions without importing unproved prime-pair existence.

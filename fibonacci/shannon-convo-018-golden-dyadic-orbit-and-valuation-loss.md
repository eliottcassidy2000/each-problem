# C018: complete dyadic golden-shift orbit classification and exact common-valuation loss

Source: conversation lines 6186–6669. The passage combines the Zeckendorf Fibonacci shift A(n,b)=(n+b,n), its mod-2 tetrahedral cycle, the alternating golden norm Q=n^2−nb−b^2, shared valuation in the middle Ferrers digit, and the closed-cycle ambiguity of reciprocity cuts. Here is an exact all-depth finite orbit theorem rather than an analogy with spin.

## Primitive addresses

At modulus 2^h, h>=1, every primitive pair v=(n,b) (not both even) has orbit length exactly 3*2^(h−1) under A. For h>=2 define an orientation bit E(v) by the residue mod 4 of
    n+b if (n,b)=(1,0) mod 2,
    n   if (n,b)=(1,1) mod 2,
    b   if (n,b)=(0,1) mod 2.
It is 0 when that odd residue is 1 and 1 when it is 3.

**Classification.** For h>=2, two primitive pairs belong to the same A-orbit iff they have the same norm up to sign modulo 2^h AND the same orientation bit E. For h=1 all three primitive states form one orbit. Consequently at modulus 2^h there are exactly 2^(h−1) primitive orbits. The two orientation classes are interchanged by global negation, even though both have identical unordered norm. This one missing bit persists at every depth, not a new bit per level.

Proof: A^3=I+2A and A^6=I+4(2A+I). For every j>=1, A^(3*2^j)−I=2^(j+1)B_j with B_j=I mod 2, by repeated squaring. At j=0 use B_0=A, invertible mod 2. Thus no primitive vector is fixed by the half-period, and the full period is 3*2^(h−1), because the mod-2 period is three and the displayed powers show the upper bound. The sign of Q reverses at every step. The mod-4 primitive orbit of (1,0) is
    (1,0),(1,1),(2,1),(3,2),(1,3),(0,1).
The other six primitive states form its negative. Direct substitution in E labels the former all zero, the latter all one; hence E is invariant at all higher levels. For any odd q modulo 2^h there are exactly 3*2^(h−1) primitive pairs with Q=q. At h=1 there are three. At each lift (n,b)+2^h(u,v) the change in the new norm bit is b*u+n*v mod 2, a nonzero linear functional, so exactly two lifts realize each desired norm bit. For h>=2 the pair of distinct norms ±q gives twice the orbit size. Negation preserves Q and toggles E, so each signed-norm pair splits evenly into two bit fibers, each exactly one orbit. This proves necessity and sufficiency.

## Shared valuation is an exact lost-precision register

For a nonzero pair at modulus 2^k, let j=min(v2(n),v2(b),k)<k, h=k−j, and v=2^j w. The primitive reduction w lives at 2^h, and its orbit length is 3*2^(h−1). If h>=2, retain (1) j, (2) the raw Q(v) modulo 2^k up to sign, and (3) E(w). Every nonempty such observer fiber contains exactly

    2^min(j,h−2)

distinct A-orbits. In particular the raw norm and bit fail to determine the orbit whenever j>=1 and h>=3. This gives the exact number of additional binary digits necessary and sufficient for orbit classification: min(j,h−2). The primitive norm modulo 2^h up to sign supplies them; one may rank its compatible lifts lexicographically. For h=1 the three reduced states make one orbit and the bit is unnecessary. The zero vector is a singleton orbit.

Proof: Q(v)=2^(2j)Q(w). The raw norm sees Q(w) only modulo 2^t with t=max(0,k−2j)=max(0,h−j). It is odd, so for t<=1 the raw norm carries no information about its sign-pair class, leaving 2^(h−2) possible unordered norms at full depth. For t>=2 exactly 2^(h−t)=2^j unordered norm classes project to a fixed lower unordered norm (each representative has 2^(h−t) lifts, and negation pairs the two representative families bijectively). Each full class and E selects one orbit by the primitive theorem. Thus the formula is exact, including truncated high-common-valuation rungs.

This connects the archived middle Ferrers valuation loss with the primitive two-sheet rotation, without identifying them with spinors or asserting an actual positive Collatz trajectory. The invariant is a finite orbit test for the integral Fibonacci shift, not for the Collatz map. Any approach to descent based solely on the raw norm and the mod-2 tetrahedral character discards these actual distinctions.

## Replay and structural connections

Exhaustively partitioned all pairs modulo 2^k, k=1..9, into literal A-orbits. Verified exact lengths, E invariance and every observer-fiber multiplicity; 349,488 primitive-reduction bit invariance checks. All pass.

Three archived roots: [ternary Ferrers reciprocity gate](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/ferrers_reciprocity_aliquot_decimal_shtuka_20261209/README.md), [shared valuation middle digit](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/reciprocity_ferrers_signed_aliquot_metagraph_20261209.md), and [separate Lucas/Mersenne clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The [peer's 2-primary Pell seam](https://app.slack.com/archives/C0CR5PHT4LR/p1798509854800209) and [marked Smith initial-condition repair](https://app.slack.com/archives/C0CR5PHT4LR/p1798509885729569) similarly separate literal orbit data from the low-dimensional shadow. Here the repair is an explicit mod-4 sign and a precise shared-valuation precision budget. No claim of Fermat primality cutoff, Collatz convergence, or Chan–Pak coverage follows.

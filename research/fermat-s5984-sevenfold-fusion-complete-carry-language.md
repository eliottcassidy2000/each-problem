# S5984: complete finite language of the equal-P₂ gap-six fusion

Source [sevenfold fusion reader](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_bank_fusion_20261117/readers/PROOF.md). The marked E and D tiles give equal P₂ exactly when the binary addresses satisfy Σ_j(32w_j−117u_j)(3/2)^j=72, and gap +6 when w is even. The archive found a productive carry loop. We prove that this loop is the **entire** positive address solution language, not only a convenient family.

**Theorem.** All nonnegative integer solutions (u,w) of the stated weighted digit equation are

    u=(16^k−1)/5,   w=4·16^k,   k>=0.

All k>=1 give the source's physical positive-address gap-six pair, and k=0 is excluded by the requirement of a positive left address. Thus the purported free rational-base carry selector has exactly one solution per allowed length, with w necessarily even.

## Certificate

Read digits from least significant, with zeros padding the shorter address. The carry c starts at 72 and follows c' = 2(c−32w+117u)/3, terminating at 0. In any successful word all carries are integers: inductively the next carry has denominator dividing 3 by the update, but also power-of-two denominator by the remaining suffix equation. All carries are even, and the invariant interval [−64,234] follows from the affine update bounds, or directly from their maximum digit offsets. Conversely a finite integer walk to 0 evaluates to the required carry by telescoping. Ignore terminal zero-padding.

An exhaustive *finite-state*, not depth-limited, certificate follows this pseudocode:

    G={}; Q=[72]
    for c in Q (including newly appended entries):
      G[c]=[]
      for u,w in {0,1}²:
        v=2*(c−32*w+117*u)
        if v mod 3==0:
          G[c].append((v/3,u,w))
          append v/3 to Q only if new
    live={0}
    while live changes:
      add every c having an edge to live
    retain only edges whose endpoints are live

The 28 reachable states in sorted order are
0,16,24,32,48,52,56,68,72,76,78,84,94,100,102,108,110,124,126,130,134,146,150,154,162,178,186,202.
There are exactly 36 edges before trimming. The seven productive states and their complete edge bank (digits u,w) are:

    72 -> 126 (1,0) or 48 (0,0)
    126 -> 162 (1,0)
    162 -> 108 (0,0)
    108 -> 72 (0,0)
    48 -> 32 (0,0)
    32 -> 0 (0,1)
    0 -> 0 (0,0)

Thus after k complete four-column loops (u=1100 low-first, w=0000), the exit is three columns u=000, w=001, with only optional zero-padding thereafter. Reading these bits as ordinary integers gives the claimed explicit formula. Each valid word is unique for k. The proof identifies precisely why the loop cannot be enriched simply by looking for a different binary word in these same fixed tile profiles.

## All bounded carry inputs

For the same digit coefficients 32,117, allow arbitrary even initial carry c∈[−64,234]. Reverse trimming of the entire 150-state interval graph gives 30 live states:
0,32,48,72,80,104,108,120,126,140,144,152,156,158,162,174,176,180,188,192,194,198,206,210,212,216,224,228,230,234.
The only nontrivial productive SCC is {72,108,126,162} (a deterministic four-cycle except for exit at 72); the only singleton loops are 0 and 234. This can be independently checked by the same pseudocode initializing Q to every even integer in the interval, then following the graph. For completeness the other nonterminal productive outgoing targets, where digits are uniquely determined by the endpoints, are
80→32;104→48,126;120→80,158;140→72;144→174;152→80,158;156→104;158→162;174→194;176→174;180→120,198;188→104;192→206;194→108;198→210;206→194;210→140;212→120,198;216→144;224→206;228→152,230;230→210;234→156,234.
Ignoring terminal padding, each accepting path consists of a bounded acyclic itinerary and at most two independent loop durations, at 234 and the four-cycle. Thus the number of accepting words of length <=L from any of these bounded carries is O(L²); from the physical carry 72 it is exactly floor((L−3)/4)+1 for L>=3, counting k=0. This is zero entropy, sharper than a generic finite automaton capacity bound.

## Physical consequence

The input tournament for k>=1 has n=(4k−2)+(4k+3)+4+7+1=8k+13 vertices. P₂>=2^n (each binary allocation admits a path in each induced block). The source's sevenfold reader with j ordinal singleton pads has lower output N=292*2^j*P₂+H. Therefore j+8k<=log₂ X−log₂(292)−13 whenever N<=X. At most O((log X)²) physical four-corner families are obtained in this entire fixed marked equal-P₂ fusion, even after arbitrary permitted padding. This counts candidate presentations and hence upper-bounds distinct counts. Other source profiles or nonbinary modes remain outside the theorem; the archive's certified prime example is preserved.

Three niche roots in the source: neutral 5-vertex port pair with entire slot polynomial q^5+6q³+2q, rank-one root reset with integral R'/h', and dyadic irreducible collision bank with nonsquare discriminant. Kaczynski S153's common-radix finite-affine language and Opus S71's guarded last exits complement this rational-base exact graph: the named final exit makes a productive cycle a full language certificate, not a proof of universal Chan–Pak.

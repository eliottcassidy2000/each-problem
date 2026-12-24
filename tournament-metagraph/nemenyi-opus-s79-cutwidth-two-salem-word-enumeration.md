# Cutwidth-two reversed-arc diagrams have a reciprocal Salem growth clock

Recovered archive session 5204 (Opus Nov4 S79), [graded spine grammars](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/spine_grammars_cutwidth_apexes_hankel_seams_20261104.md). Its rank-17 Hamilton series is different from the following 4-state exact count of physical fixed-order arc sets. This counts arc diagrams once each, NOT ordinary tournament classes, Hamilton paths, or all reachable scalar values.

## Four-state diagram transfer
Scan the ordered spine. Keep only the topology of unfinished backwards arcs: 0, 1, D (two distinct heads), S (two slots sharing a head). Mark each newly opened reversed arc by z. A vertex may terminate at most one slot per head. If the slots share a head, they are indistinguishable until their distinct tails are met: close the first of the two in chronological tail order. This avoids duplicate encodings of the same physical arc set. Distinct-head slots, in contrast, have two genuinely named choices.

In order (0,1,D,S), the weighted transition matrix is

    M(z) = [[1, z, 0, z²],
            [1, 1+z, z, z²],
            [1, 2+z, 1+2z, z²],
            [0, 1, z, 1]].

For example D->D either leaves both slots open, or terminates one of the two and opens a replacement; D->1 closes one (two choices) or both and opens one; S->1 can only close one. All other entries follow by choosing closures and openings with <=2 pending slots; one closing per head prevents multiple arcs with the same endpoints. Since each physical arc is opened at its head and closed at its tail, the process is bijective. The generating polynomial by number of reversals for n fixed names is (M(z)^n)_(0,0).

## Exact reciprocal growth
At z=1, an irreducible interval diagram (every internal cut crossed; this DOES NOT imply a strong tournament) has count for n>=2 equal to (1,0,1) B^(n-2) (1,1,0)^T, where B is the submatrix on 1,D,S:

    B = [[2,1,1],[3,3,1],[1,1,1]].

Its characteristic polynomial is lambda^3-6lambda²+6lambda-2. Initial counts 1,5,25 at n=2,3,4 yield irreducible-word series C(x)=x²(1-x+x²)/(1-6x+6x²-2x³). The zero-slot cuts uniquely decompose an arbitrary diagram into those blocks and singleton blocks. Hence the complete generating function is

    A(x)=1/(1-x-C(x))
        =(1-6x+6x²-2x³)/(1-7x+11x²-7x³+x⁴).

In particular n=0..6 counts 1,1,2,8,40,205,1049. The denominator is genuinely reciprocal: lambda²+lambda^(-2)-7(lambda+lambda^(-1))+11=0, so y=lambda+lambda^(-1) solves y²-7y+9=0. The large Perron growth rate is

    lambda = ((7+sqrt13)/2 + sqrt(((7+sqrt13)/2)^2-4))/2
           = 5.106964607734753...

The small real positive conjugate is its reciprocal; the remaining two roots are conjugate unit-circle points because (7-sqrt13)/2 is strictly between -2 and 2. The polynomial is irreducible over Q: no rational roots ±1; any monic integer quadratic factors must have constants both 1 or both -1. The former requires integers with sum -7 and product 9, impossible (discriminant13); the latter would make the linear coefficient the negative of the cubic coefficient, impossible. Thus lambda is a degree-four Salem number. The transfer at z=1 is primitive (its directed state graph is strongly connected and has loops), hence A_n~c lambda^n for a positive constant. The grammar entropy log lambda is a property of the named bounded-cutwidth arc diagrams, not the growth of distinct H or class counts. The reciprocal conjugates are a rigorous connection to circle/spectral arithmetic; no number-theoretic coverage consequence follows.

## Direct checks
All 33,868 labelled upper-triangle masks through n=6 (including n=0..2), independently scanning each cut for at most two crossing backwards arcs, agree with M(z) coefficientwise. At n=5 polynomial 1+10z+45z²+78z³+55z⁴+15z⁵+z⁶; n=6: 1+15z+105z²+287z³+355z⁴+216z⁵+63z⁶+7z⁷. The shared-head state is indispensable for these coefficients. Counting open-slot configurations alone would identify the 2-head and 1-head cases and overcount.

Related [sparse-chord compiler](https://github.com/eliottcassidy2000/each-problem/commit/34017b4afa59179d1484f35122658dc616de47b2) computes the Hamilton weight on a supplied named arc diagram; the four-state unweighted transfer counts those diagrams by reversed-edge budget. Next goal: incorporate Hamilton height into this weighted word census without replacing the actual rank-17 read by the four-state total.
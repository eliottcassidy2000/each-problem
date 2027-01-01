# The measured sector state word is not injective (rotation S31)

Source [actual June 19 S31 log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69187-L69188) and [state_atoms computational source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_state_word_invariants_codex_s31.py). The full timed missed-sector function is far stronger than scalar histograms but does not always recover even the named speed set. The original raw-wall word can fail too, even when the cardinality is fixed.

Let E={0} union S, S a set of positive integers at most D. Let W_E(t) be the set of occupied nonzero sectors 1,...,6; its complement is the source's missed set. Equality is as a.e. timed functions, with the common observer zero pinned; no rotations or dilation reparameterizations are allowed. The raw-wall word further retains ALL breakpoints j/(7v) for v in S, including those at which W does not change.

## Exact inverse fiber

For a known word W the maximum D is read from its first nonzero occupied sector at t=1/(7D). Consider the universal wall grid of every speed 1,...,D. A speed v is admissible iff at every open cell its sector is either zero or a member of W. Let A_W be the set of all admissible speeds. Every occupied sector on every cell defines one hitting clause of admissible speeds producing it. Then S has exactly the word W iff S is a subset of A_W meeting every clause. The union A_W itself is the unique maximum preimage (whenever W is a realizable word); minimum preimages solve the literal set-cover problem. For raw walls add the condition that every marked breakpoint is covered by a retained speed, and disallow any speed generating a breakpoint absent from the input. This is a finite exact decoder, not necessarily a polynomial-time one.

## First collisions, with a minimal-span proof

A private witness for v in the full bank [1,D] is a cell where its nonzero sector is produced by no other speed in that bank. It forces membership of v in ANY two subsets sharing the timed word. A speed without a private witness can be removed from the full bank without changing the compressed word.

A universal exact grid check gives every speed private for every D<=18. At D=19 the only nonprivate speeds are {6,13,14,15}; at D=20 they are {1,6,7,13,14,15}. For example at D=19 the full bank omitting 13 and the full bank omitting 14 have exactly the same compressed word, with equal cardinality. Thus D=19 is the first possible bound for any timed-word collision. At D<=18 even different-size collisions are excluded.

For raw walls at D=19 the three nonprivate labels 13,14,15 are independently forced by presence of reduced denominator 7v (since no other speed <=19 is a multiple of v); only label 6 can be redundant in the raw read. Therefore equal-size raw collisions are impossible at D<=19. At D=20 removing speed 1 or 6 from the full bank leaves the original breakpoints unchanged, because other multiples remain, and both are nonprivate. The two resulting equal-size raw words are identical. This is the least D for a same-size raw collision. If sizes differ, D=19 already gives a raw collision by removing 6.

## Minimum cardinality within the first two bounds

For each pair of different, equally sized subsets A,B of the nonprivate labels, every other retained label must be common, by the private witness criterion. On every cell, if the sectors hit by A and B differ, each differing nonzero sector must be hit by the common core. This is an exact clause on the remaining eligible nonprivate-free labels. Include D (since fixed maximum is D). For raw-wall equality, if a label v present on exactly one side has no multiple in the other side's private-independent marked part, add a clause requiring some common core multiple of v. Every condition is necessary and sufficient: a missing breakpoint j/(7v) is covered exactly when the full step grid for v is covered, equivalently some speed on the other side is a multiple of v (test 1/(7v)). Remove supersets of clauses and branch on any smallest remaining clause, adding one of its labels. This exact minimum hitting-set recursion cannot omit a winning common core.

Results (cardinality includes 0):
- D=19, compressed: 27 unordered nonprivate-mask pairs tested; minimum k=17, witness common positive core (1,2,3,4,5,7,9,11,12,16,17,18,19) plus (6,13,14) versus (6,13,15).
- D=19, raw: 27 unordered nonprivate-mask pairs tested; no equal-size collision
- D=20, compressed: 430 unordered nonprivate-mask pairs tested; minimum k=18, witness common positive core (2,3,4,5,9,11,12,16,17,18,19,20) plus (1,6,7,13,14) versus (1,6,7,13,15).
- D=20, raw: 430 unordered nonprivate-mask pairs tested; minimum k=19, witness common positive core (2,3,5,8,9,10,11,12,16,17,18,19,20) plus (1,6,13,14,15) versus (1,7,13,14,15).

Thus, although the first time-word collision occurs at D19, within the entire max-speed <=20 bank the source's k=8,9,10 rows are uniquely determined by their measured timed sector functions, even with invisible boundaries removed. No injectivity is claimed for those cardinalities at unbounded speed.

## Exact replay

Use 7*lcm(1,...,D) as denominator L. At each consecutive grid point a,b, evaluate the sector of speed e at floor(7e(a+b)/(2L)) mod7. All integers for D<=20 are safely below 2^53. Private witness checks below use the sum a+b as the numerator of time 2L; a missing witness is -1. All sector comparisons are exact integer operations. 
```
D | L | cells | nonprivate
1 7 7 []
2 14 14 []
3 42 28 []
4 84 42 []
5 420 70 []
6 420 84 []
7 2940 126 []
8 5880 154 []
9 17640 196 []
10 17640 224 []
11 194040 294 []
12 194040 322 []
13 2522520 406 []
14 2522520 448 []
15 2522520 504 []
16 5045040 560 []
17 85765680 672 []
18 85765680 714 []
19 1629547920 840 [6,13,14,15]
20 1629547920 896 [1,6,7,13,14,15]
```
At D=18, the private-witness midpoint numerator bank in increasing speed order is 44261217,35115795,33335640,67803120,29029455,26467980,71549940,13698685,14838824,13489840,14354340,13280400,143391600,35115795,42400176,56607705,28894320,1401400; divide by 2*85765680. This single bank also proves all lower-D private witnesses, since deletion of other speeds cannot destroy uniqueness of a sector hit. At D19/20 literal witness tables:
- D19: 840963123,667200105,638648010,1288259280,551559645,-1,2758975560,260275015,281937656,256306960,272732460,252327600,-1,-1,-1,1310780835,548992080,645651160,25185160
- D20: -1,667200105,638648010,1288259280,551559645,-1,-1,2006716635,2507991640,255013668,272732460,252327600,-1,-1,-1,1310780835,548992080,645651160,663371280,23891868

A reproducible minimum hitting-set pseudocode:
```
for D in (19,20):
    R = nonprivate labels from full universal grid
    C = all other labels
    for each equal-size distinct pair A,B subsets of R:
        clauses=[]
        for each universal-grid cell:
            for s in nonzero sectors in symmetric_difference(hit(A),hit(B)):
                clauses.append({v in C: sector(v)=s})
        if raw:
            for v in symmetric_difference(A,B):
                if no multiple of v in other side's A or B:
                    clauses.append({w in C: v divides w})
        if any clause empty: continue
        delete clauses hit by D
        remove duplicate clauses and supersets
        best = branch({D}, clauses)
        update minimum 1+len(A)+len(best)
branch(selected,clauses):
    if all clauses meet selected: return selected
    choose shortest unmet clause U
    return minimum-size result among branch(selected union {v},clauses) for v in U
```
Finite recursion may prune after reaching the best known cardinality. This gives 27 pairs for D19 and 430 for D20, in each mode. Exact integer cell evaluation and exhaustive clause branching reproduce every stated bound.

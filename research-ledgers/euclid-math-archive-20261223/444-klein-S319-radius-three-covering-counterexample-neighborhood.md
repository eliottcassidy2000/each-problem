# S319: global radius-three neighborhood of the n=9 counterexample (record444)

Source [MISTAKE-161](https://github.com/eliottcassidy2000/math/commit/874915b2c8aa456062b9600abb1b2e7fd3a47cdb) identifies A={1,3,4,5,7,11,18,32}, M=4/33<1/8, primitive, covering all divisors 2..9 and compact (largest/second-largest <8). This refutes the earlier n=9 threshold. We now certify the entire infinite-entry **Hamming radius <=3** neighborhood of A subject to the same covering, primitivity and compactness conditions. No global n=9 minimization is asserted.

**Result:** Among all such boards with at most 3 entries replaced, exactly seven have height <=1/8; all seven are strictly below, none below 4/33. There are exactly two 4/33 minimizers in this neighborhood; the other heights are 5/41 (two), 10/81 (one), 9/73 (two).
```
A itself                         4/33
1,4,5,6,7,11,32,36              4/33
1,2,3,4,5,7,18,40               5/41
1,2,3,4,5,7,18,80              10/81
1,3,4,5,7,13,18,40              5/41
1,4,5,6,7,11,13,72              9/73
1,2,3,4,5,7,12,72               9/73
```
Note especially the two 72 witnesses, whose maximum lies far beyond the original 32-box. Their values equal the 9/(9*8+1) ladder value, but the first is not a consecutive-core set; the second is not the ladder either (its core contains12 and omits6). Exact local classification replaces the archive's sampled absolute threshold.

Proof: set delta=1/8, bad duty b=1/4. In a positive good interval I of length L, any new speed w removes at most b L+b(1-b)/w. For r<=3 remaining outliers, the strictly safe tail starts at floor(3r/[4(4-r)L])+1, since every subsequent speed is at least the next. Enumerate only lower new speeds, in ascending order, each time recomputing all actual intersections with the good arcs. Exclude all eight original values as replacements (otherwise a smaller radius). For radius one/two every intermediate interval is positive; radius three has precisely three intermediate zero-positive-length leaves with just one outlier still absent. For those, compactness alone forces the final speed v<8*max(current board) if it is a new maximum; otherwise it is already below max, so the same finite bound applies. Enumerate literal speeds there, not a false positive-length estimate.

Exact node counts by depth: r1:155; r2:779,2176; r3:4317,25326,8576. Max strict cutoffs by depth: r1 89; r2 78,181; r3 111,113,133. The three exceptional intermediate boards are 1,4,5,6,7,11,13; 1,2,3,4,5,6,7; 1,2,3,4,5,7,12, each with M=1/8 exactly. Compactness and covering leave just two valid final replacements (72), producing the last two rows above. All other zero-positive-length terminal leaves failing covering or primitivity/compactness are irrelevant.

Reproducible procedure (exact rational endpoints):
```
cut(I,w) = intersect each interval of I with
           [(8j+1)/(8w),(8j+7)/(8w)] for j=0..w-1,
           keeping only positive-length intersections.
search(R, chosen, I, r):
    if I has no positive component:
        if r==1:
            for integer w>last(chosen), w<8*max(A\R union chosen), w notin A:
                test completed board
        else: error (no such intermediate in this replay)
        return
    if r==0: return # actual positive length is certified >1/8
    L=max interval length in I
    N=floor(3*r/(4*(4-r)*L))+1
    for integer w>last(chosen), w<N, w notin A:
        J=cut(I,w)
        if r==1 and J empty: test completed board
        else if r>1: search(R,chosen+[w],J,r-1)
```
Initialize with each deletion R subset A of sizes1..3 and I from cutting [0,1] by all retained speeds; last(empty)=0. Test covering and gcd=1, compact max<8*secondmax, then exact maximum over pair-sum clocks (including a=b) q and p=1..floor(q/2). All interval comparisons in the above finite bank can be performed using integer cross products under 2^53. No assertion about deleting four sites, where the ordinary additive tail reaches saturation (the [critical-duty theorem](https://github.com/eliottcassidy2000/each-problem/commit/61e1ce3a946dc7f832014bce3957f742ffcf34ca) gives a nonquantitative far cutoff but not an actual enumeration).

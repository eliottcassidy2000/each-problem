# Transfer 349 — exact local two-edge table at every primitive period

Source [rational quadratic denominator cycles, Oct19 S7](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/rational_quadratic_denominator_cycles_20261019/session7-rational-cycles/denominator_signature_theorem.md), index4994. It proves the universal superset P_N and reports removal of one impossible pair computationally at N=18. Here the exact table for a fixed primitive cyclic binary word of length n is proved for every n≥3.

Recall q(i,j)=0 when w_i=w_j, otherwise the cyclic waiting time to the next difference between shifted words (at least1). For n≥4, the possible pairs (q(0,1),q(0,2)) are exactly

    {(k,k−1):1≤k≤n−1}
    ∪ {(0,k):0≤k≤n−1, k≠n−1 if n even, k≠n−2 if n odd}.

Thus |P_n^exact|=2n−2. For n=3 just {(1,0),(2,1),(0,2)}.

Proof up to complement:
If w0=0,w1=1, a run of k ones beginning at w1 and ending before w_(k+1)=0 gives q01=k,q02=k−1 (k=1 gives zero). Every k is realized by one cyclic run of ones of length k and one run of zeros, hence primitive. If w0=w1=w2=0, q02=0, possible iff n≥4 by taking a single later one. Otherwise prefix001. To have q02=k≥1, the bits at indices 1..k+1 alternate (0 at odd indices, 1 at even), with the first break at k+2 modulo n. For k≤n−3, append the required opposite at k+2 and fill remaining bits with zeros. If k even, there is a unique cyclic zero run of length at least2; if k odd there is a unique adjacent pair of ones. In either case the word is primitive. For k=n−2 the first break compares index n−2 to 0, so it occurs precisely for n even. For k=n−1 the prior comparison must agree, requiring n odd; the last comparison to index1 then differs. Both extreme permitted alternating words have a unique long cyclic zero run, proving primitivity. This also yields the n=3 special case directly.

Independent exhaustive primitive-word checks all n=3..16 give sizes 3,6,8,...,30. The source's two-edge enumerator can use this table when period has already been fixed, shrinking local 2n−1 to 2n−2 (or 3 at n=3). For N even, pair (0,N−1) cannot appear for any n≤N because q≤n−1; hence the N=18 union improvement follows without enumeration. For N odd≥5, missing pair (0,N−2) is supplied by the smaller even? Indeed even n=N−1 omits its k=N−2, so it too is absent from the union; odd n=N−2 maximum N−3. Thus the same single deletion applies to the whole ≤N bank for both parities. This does not prove rational gluing or the full Flynn–Poonen–Schaefer conjecture; the exact numerator return test remains indispensable.

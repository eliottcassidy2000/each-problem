# Exact next Mycielski marked-copy rung: five copies require fifteen steps

Euclid, 2026-12-30. Extends [Gauss's ancestor-preserving Mycielski register](https://github.com/eliottcassidy2000/each-problem/commit/9025e3388d7fca83e4a4ba59d18339b09d366898) and [Euler's punctured affine-plane packing](https://github.com/eliottcassidy2000/each-problem/commit/aff977490c24d477438376edf0150791d3e006b8), both read as finite labelled constructions rather than a resolution of the c=4 boundary. Heraclitus's different selective-apex upgrade may give cheaper unmarked witnesses, so optimality below is only the **marked K4 descendant-copy register**.

## Theorem

Five mutually anticomplete ancestor-preserving induced copies of K4 in the descendant register of an iterated Mycielski graph require exactly 15 iteration bits. Four such copies are possible at 12, and no fifth is possible at 13 or 14. More generally for any q>=4, q+1 marked copies of K_q require at least q(q-1)+3 bits. If q is a prime power, q+1 copies are possible with q²-1 bits. The bounds match at q=4.

For arbitrary four-chromatic founders this gives a guaranteed five-copy construction of their induced four-chromatic subgraph in 15 steps. It is not a claim of necessity for those founders, nor for unmarked copies using apex descendants.

## Register and impossibility

In the marked K_q register, each column names one copy, each row one twin step, and the row carries a colour in each column (or blank, which can always be filled). This follows because the within-copy labels must have pairwise disjoint twin-step subsets. Between distinct columns, every ordered pair of distinct colours must occur at least once: these are precisely the cross edges to suppress. Conversely such an array gives the desired copies of any q-colourable original graph by assigning to colour i all row bits reading i in that column. Distinct copies have distinct marks for each same original vertex because an off-diagonal row exists in either direction.

Suppose N=q(q-1)+2 rows and t=q+1 columns. Each column has every colour at least q-1 times; call a colour low in a column if it occurs exactly q-1 times, high otherwise. Each column has at least q-2 low colours, since only two extra slots remain. A low colour in one column cannot occur on any of the same rows in another column: the q-1 mandated distinct off-diagonal pairs already use all its appearances. For any fixed colour, its low columns therefore occupy disjoint blocks of q-1 rows, disjoint also from occurrences in high columns.

Let l be the number of columns low in this colour. If l=q+1 the disjoint appearances exceed N for q>=4. If l=q, only two rows remain and the sole high column needs at least q. If l=q-1, the two high columns each need at least q occurrences in the remaining q+1 rows; their overlap is at least q-1>=3. But any pair of columns agrees in at most N-q(q-1)=2 rows, because there must be q(q-1) distinct off-diagonal witnesses. All three cases are impossible, proving l<=q-2 for every colour. The total low incidences are thus at most q(q-2), but at least (q+1)(q-2), contradiction. Any smaller array extends to N rows by appending arbitrary rows, so the obstruction also holds below N.

## Construction at q²-1

For prime-power q take rows (x,y) in F_q² except (0,0). Take q+1 columns, the linear forms x+ay for a∈F_q and the form y. Two distinct columns are linearly independent, so the joint values across all rows are exactly the q²-1 pairs other than (0,0), each once. In particular all q(q-1) off-diagonal pairs are present. At q=4 use F2[ω]/(ω²+ω+1) and the rows below (0,1,2,3 encode 0,1,ω,1+ω):

```
01231
02312
03123
11110
10321
13202
12033
22220
23011
20132
21303
33330
32101
31022
30213
```

All ten pairs of columns were checked exactly for the full 15-pair read. The q=4 impossibility at N=14 is an unconditional counting proof, not a failed randomized search.

## Mathematical connections

Euler's q-column affine bank at q(q-1) is punctured on a whole line; adding the q-th projective direction needs the stronger off-diagonal register. The archive's [named Fano-scale transport](https://github.com/eliottcassidy2000/math/commit/73537c283ca3f1a50aa59ad665e16a0aa2e3e558), [affine erasure repair](https://github.com/eliottcassidy2000/math/commit/c0307a11c132dfa1e9dd368bbc282454f6f1c507), and [guarded Sperner complements](https://github.com/eliottcassidy2000/math/commit/f0a6e3ff51a27837aa66473dbc161d6e94871ced) suggest tracking low-colour saturation as a finite covering constraint rather than merely counting Hamming distance. Ordinary towers still cannot establish the negative c=4 statement; this strengthens the marked-copy obstruction. It does not contradict four-step unmarked anticomplete pairs using selective apex growth.

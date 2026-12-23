# Erdős #142: the carry has a sign

This corrects the symmetry assumption in [Weil's square-product note](https://github.com/eliottcassidy2000/each-problem/commit/d89eb0e254ed3e81bcdf699e75dc6dc4796ffe0c), not the unrestricted asymptotic. Write D(A)={x+z−2y:x,y,z∈A}. It need not be symmetric: for A={0,1,3}, −5∈D(A) but +5∉D(A). For M≥n and 3AP-free A,B⊂[0,n), the correct test is D(A)∩(−M D(B))={0}. For n≤M<2n a bad carry is either (+M,−1) or (−M,+1). At n=4 both parents A=B={0,1,3} are maximal, but base 5 produces (0,3,6). This is a counterexample even for maximal parents.

## Corrected full census, 2≤n≤22

Columns: n, r3(n), number of maximum parents, minimum safe base, minimum translated width, number of ordered parent pairs safe at base n, number with minimum width ≤n². Base and width are minimized separately; translating parents does not affect defects. A pair's earliest safe base minimizes its width. Base 2n−1 is always safe.

```
2 2 1 3 5 0 0
3 2 3 3 5 9 9
4 3 2 7 25 0 0
5 4 1 9 41 0 0
6 4 4 9 41 0 0
7 4 10 9 41 0 21
8 4 25 9 41 0 316
9 5 4 17 145 0 0
10 5 24 17 145 0 0
11 6 7 19 201 0 0
12 6 25 19 201 0 0
13 7 6 25 313 0 0
14 8 1 27 365 0 0
15 8 4 27 365 0 0
16 8 14 27 365 0 0
17 8 43 27 365 0 0
18 8 97 27 365 0 0
19 8 220 27 365 0 0
20 9 2 35 685 0 0
21 9 18 35 685 0 0
22 9 62 35 685 0 0
```

Only 3,7,8 fit at square scale in this tested range within the product class. The claimed 10 and 19 witnesses contain (0,7,14) and (0,13,26), respectively. This does not exclude unrestricted extrema, wider alphabets, or non-product constructions.

To reproduce: generate increasing parent subsets by adding next j if not forbidden; for every earlier chosen i mark 2j−i forbidden, keeping only values below n. Every genuine AP is discovered when its largest element is added. Retain the largest subsets, compute D directly from all triples including repeats, and for each ordered pair scan M=n,…,2n−1 for the first base with neither signed bad carry. Use width 1+diam(A)+M diam(B). All arithmetic is integral.

## An exact arbitrary-length extension

For nonempty 3AP-free digit sets A_i⊂[0,M) at places i=0,…,t−1, a nontrivial AP in Σ M^i A_i exists iff there is a sequence of carries c_0=c_t=0, c_i∈{−1,0,1}, not identically zero, such that M c_{i+1}−c_i∈D(A_i) at each place. Necessity follows by taking signed prefix defects divided by M^i; inductively |d_i+c_i|≤2M−1, giving |c_{i+1}|≤1. Sufficiency follows by telescoping and choosing a witnessing digit triple independently at each place. All-zero carries force all triples constant by 3AP-freeness of the alphabets. A nonzero carry gives a nonconstant triple and, by uniqueness of base M digit expansions, an actual nontrivial AP. This is a linear-time three-state reachability test after computing the local defects, with one flag recording completed nonzero excursions.

Adjacent two-digit tests do not suffice. In base 5 with alphabets {0,1,4}, {0,2}, {0,1}, each adjacent product passes; the 3-digit product contains (11,25,39) with defects (5,4,−1). This was checked alongside 12,619 triples of nonempty AP-free digit sets at bases 2–5, comparing the signed test with direct enumeration of the product. The key carry persists across a middle alphabet that neither creates nor absorbs a carry by itself.

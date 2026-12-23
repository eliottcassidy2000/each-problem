# S160: complete factorization-length intervals and gap classification

Source [S160 axioms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/axioms/NOTE.md) identifies atoms of M=positive odds except 7,21 and proves elasticity 5/2. We calculate the ENTIRE set of lengths and its exact nonunit gaps, with an unconditional result for 3,7-smooth tournament counts.

Write n=7^a 3^b r, gcd(r,21)=1 and c=Omega(r). Assume n in M. Its atoms are ordinary primes other than7, 7p for p!=3, 63 and343, with 49 included as 7p for p=7. Let x be number of 7p atoms with p!=7,3, y number of63 atoms, z number49 and w number343. Then

    x+y+2z+3w=a,  0<=x<=c,  0<=y<=floor(b/2).
    length=b+c-y+z+w.

The remaining prime factors occur individually. Given x<=c any such selection exists by taking x prime factors with multiplicity from r.

## Exact intervals

Put Y=min(a,floor(b/2)). For each y=0,...,Y set t=a-y. If k=z+w, then 2k<=t-x<=3k. Some integer x in [0,c] exists iff 2k<=t and 3k>=max(t-c,0). For every such k choose w=t-x-2k in [0,k] and z=k-w. Thus the exact union of integer intervals is

    L(n)= union_(0<=y<=Y)
          [b+c-y+ceil(max(a-y-c,0)/3), b+c-y+floor((a-y)/2)]_Z.

Omit reversed intervals. The only possibly empty interval is t=1,c=0. Both endpoints weakly decrease with y; maximum is at first nonempty interval and minimum at last. No scalar elasticity bound alone would supply these actual missing lengths.

## Complete gap law

All consecutive length differences are 1 except the following, each occurring once if its condition holds:

    difference 2: c=0, a>=4, Y>=a-3;
    difference 3: c=0, a>=2, Y=a;
    difference 2: c=1, a>=2, Y>=a-1.

No difference exceeds3. Proof: for neighboring nonempty intervals y,y+1 the gap between the lower endpoint of the first and upper endpoint of the next is 1+ceil(max(t-c,0)/3)-floor((t-1)/2). For t>=5, ceil(t/3)<=floor((t-1)/2), so no nonunit gap. Test t=0..4 directly. At c=0,t=4 the difference is2; at c=1,t=2 it is2. At c=0,t=1 the interval is absent; if both t=2 and t=0 are present their difference is3. There are no other opportunities since endpoints are monotone. This proves the list, including cases with just one interval. At c>=2 the length set is always a contiguous integer interval.

Examples: n=7^4*3^2 has lengths 2,4; n=3969=7²3^4 has lengths 2,5, so the universal delta set of M is exactly {1,2,3}. Difference1 occurs, for instance, at 7^3*5 with lengths2 and3. The S160 weight proof shows elasticity 5/2; equality of ratio for a particular n forces all shortest atoms to be weight 5/2 (=63) and all longest to be weight1. Thus precisely n=3969^j, j>=1, attain full elasticity. Their intermediate lengths are read from the same interval formula.

## Unconditional actual spectrum submonoids

All 3,7-smooth elements of M are attained, because the needed atoms 3,49,63,343 have certified tournament witnesses. Since 7 and21 are impossible and all divisors of a smooth n are smooth, these intervals and gap laws hold **unconditionally for atomic factorizations in the actual tournament spectrum** on such n. More generally the exact same conclusion holds for n whenever every prime p!=3,7 dividing it and each corresponding 7p is attained. Each M-atom involved is then an actual spectrum atom; any allowed divisor splits within the known submonoid. Arbitrary SCC decompositions may include strong components whose counts are composite nonatoms, so do not identify the atomic length set with all possible numbers of strong components.

Audit: 3,179 exponent triples a,b in [0,16], c in [0,10], exact direct enumeration of (x,y,z,w) versus interval union; independently compare all nonunit length gaps to classified conditions. All pass. Source's conditional full spectrum assertion remains unproved.

Links: S148's exact Pell plateau endpoints, S152's distinction between scalar total and full rank distribution, S153's Hall-owned resource budget. Peer S175's library-size bound for 7p lanes also distinguishes prime factors from physical component labels. Here the resource menu has a simple exact interval law with exceptional missing length 3 even though the corresponding integer itself is realized.

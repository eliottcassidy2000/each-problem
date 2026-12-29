# Complete bounded 11-core census through speed 20
Source [S6](https://github.com/eliottcassidy2000/math/commit/05d2defbbf5686db531e261257cecbe2764bc06f): the archived minimum 313/9702 came from a sampled bank. Exhaust all 11-element subsets of [1,20] at band h=1/14. On the integer grid Q=14*lcm(1,...,20)=3259095840 every safe interval endpoint is integral: for speed v, [(14j+1)Q/(14v),(14j+13)Q/(14v)] for 0≤j<v. Intersect sorted lists under recursive lexicographic insertion. Exactly 167960 subsets were checked, none had zero safe mass. The unique minimizer is {1,2,3,4,5,7,8,9,11,12,13}, with measure precisely 313/9702>1/36.
Replay pseudocode:
Q=3259095840
S[v]=[((14*j+1)*Q//(14*v),(14*j+13)*Q//(14*v)) for j in range(v)]
for U in combinations(range(1,21),11):
 L=[(0,Q)]
 for v in U: L=sorted_interval_intersection(L,S[v])
 score=sum(b-a for a,b in L)
 compare integer score, divide by Q at end.
The two-pointer interval intersection emits [max(a,c),min(b,d)] if endpoints strictly ordered and advances the earlier ending interval. Full enumeration includes nonprimitive boards. This proves the exact cap-20 minimum, not that all minimizers have bounded speed, or that LRC14 follows.

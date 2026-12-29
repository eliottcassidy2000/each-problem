# Exact transfer Walsh support counts and fixed-degree energy

Transfer [S35c6](https://github.com/eliottcassidy2000/math/commit/8a2ad0db51051189e6b964736977934d8657a093). The archive's no-r-dependence claim misses orientation choices of unrooted even paths (absent at n=5). The [weighted coefficient proof](https://github.com/eliottcassidy2000/each-problem/commit/6a3f304ae0f4bbf9f774a318d6fe0f58e79c8187) gives the exact formula for odd n: magnitude 2^r (n-2-d)!/2^(n-2) at structurally legal odd degree d, where r counts nontrivial unrooted even paths. For n=7,d=3 one rooted single edge and one unrooted two-edge path already give 1/8, not 1/16.

Here is an exact support census and Parseval consequence. Let J=n-2,d=2k+1. With endpoints a,b distinguished, write e_a,e_b for edge lengths of their rooted blocks, and a_i>=1 for half-edge-lengths of the r free paths. Then e_a+e_b+2sum a_i=d. Fixing the two ordered root lists and a multiset of free path lengths gives (J)_(d+r)/(2^r prod_j m_j!) support edge sets, where m_j counts free paths of half-length j; unused vertices are singleton spectators. The denominator accounts for reversing each free path and exchanging equal-type paths. Equivalently sum over ordered half-lengths and divide by r!, yielding for r>=1
```
N_(d,r) = (J)_(d+r)/(2^r r!) sum_(A=r)^k (d-2A+1) binom(A-1,r-1)
        = 2^(1-r) (J)_(d+r) binom(k+1,r+1)/r!.
```
The last equality is two hockey-stick summations. For r=0 the same formula gives (d+1)(J)_d by choosing e_a. Set N=0 when d+r>J. All orientation signs are immaterial to Parseval but the factor 2^r in amplitudes is essential.

Normalize the transfer by J!/2^J. Its squared L2 norm at exact degree d is
```
sum_{r=0}^k N_(d,r) [2^r/(J)_d]^2.
```
For any fixed odd d=2k+1 as J tends to infinity, the r=k term alone has the highest power of J. Thus the degree-d energy is asymptotic to 2^(k+1)/(k! J^(k+1)). At degree one it is exactly 2/J. Degree three is asymptotic to 4/J². No tail or limit law beyond fixed degrees is claimed. This corrects the old amplitude extrapolation and shows precisely how unrooted components enter the normalized fluctuation.

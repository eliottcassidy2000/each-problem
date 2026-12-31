# The order-50 doubled shell has no common abelian-developed equality board

Follow [the cyclic Z/25 obstruction](https://github.com/eliottcassidy2000/each-problem/commit/907fbeceefda4d469f99d2f5b4fbaa70fc45c963) and Fermat's question on noncirculant m25,r4. In the common-group-developed ansatz (both shores and the cross bank are convolution matrices on a group G of order 25), the second possible group is F_5^2. It also fails, for a stronger reason independent of the cross bank.

The score magnitude is d=17, lambda=39 and same-shore Gram equations require HH^T+4 BB^T=39I+J, where H is any skew Cayley tournament on G, B any binary 4-regular cross incidence matrix (B need not even be group-developed for the following obstruction). Thus every offdiagonal autocorrelation of H is at most 1, because BB^T has nonnegative entries.

For G=F_5^2, encode a skew Cayley shore by f(0)=0, f(v)=-f(-v) in {+1,-1} otherwise. There are exactly 2^12=4096 choices using one representative from each antipodal pair. For each, compute h(v)=sum_x f(x) f(x+v) at every v nonzero. The exact histogram of max_{v!=0} h(v) is
```
5: 1120
9: 960
13: 1920
21: 96
```
Total 4096; minimum 5, strictly above the required 1. Thus a single elementary-abelian Cayley shore is already incompatible with equality, whatever the other shore and cross incidence. Every group of order 25 is abelian (standard p^2 group theorem), and either cyclic or elementary abelian, so together the two finite proofs exclude the entire common-group-developed ansatz. They do NOT exclude an arbitrary noncirculant, non-Cayley 25-site shore.

Literal replay: index (x,y) by 5x+y for x,y=0..4. Let representatives be the smaller of v,-v numerically, in increasing order: [1,2,5,6,7,8,9,10,11,12,13,14]. For each 12-bit mask assign +/-1 to those and the opposite signs to their negatives, with f(0)=0. Compute each autocorrelation using coordinatewise addition mod5. The above histogram follows directly by exact integer addition. This is a complete finite enumeration of 4096 shores, not a random search.

As a useful necessary condition for any hypothetical equality board, the shore H has all common out-neighbor counts at most 6 (from 4 c_ij=23+h_ij, regularity and h_ij<=1); more exactly c_ij=6-(BB^T)_ij. The obstruction above isolates a failure of that aperture alone rather than a failure of the cross Gram match.

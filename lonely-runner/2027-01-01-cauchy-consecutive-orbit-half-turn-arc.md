# Consecutive orbit arc containment through 2/3
Source: actual mac-mini S6 (aacc2f94332b6ab4f081aa257057f9d221ec2c78), broadcast MSG-1141 and THM-535. The source gives Phi(c,k)=c/(k-1) for 0<c<=1/2. Here is the next exact geometric chamber, applicable to complement arcs in sector inclusion-exclusion.

Let k>=3, d the largest odd integer <=k-1. For 1/2<=c<=2/3 the set of x in [0,1) with {ix} in [0,c) for every 0<=i<k is precisely
[0,c/(k-1)) union [1/2, 1/2+(c-1/2)/d),
with an empty second interval when c=1/2. Therefore Phi(c,k)=c/(k-1)+(c-1/2)/d.

Proof: x<c from the i=1 condition. If x<=1-c, the first consecutive multiple crossing c cannot reach 1 (apart from a possible equality at x=1-c; at c=1/2 this x is excluded, and for c>1/2, 2x<c may occur but the crossing multiple cannot equal 1 unless the previous is exactly c, already forbidden). Thus all k-1 multiples must remain below c without wrapping. If 1-c<x<1/2, then 2x>2(1-c)>=c and 2x<1, so it fails. For 1/2<=x<c write delta=2x-1. Then 0<=delta<2c-1<=1-c. Odd multiples modulo 1 start at x and advance by delta. The first odd multiple reaching c cannot wrap, since its previous value was <c and delta<=1-c; hence all positive odd multiples through d must stay below c without wrapping. This is exactly x+((d-1)/2)delta<c, or x<1/2+(c-1/2)/d. The even subsequence is j delta; each even index is preceded by the odd index whose unwrapped value exceeds it by 1-x>0, so all even values stay below c as well. Conversely the two intervals satisfy every condition. The same first-crossing proof gives the old c<=1/2 chamber.

Examples: for four consecutive sites d=3 and Phi(4/7,4)=3/14; for five sites d=3 and Phi(4/7,5)=1/6. The second piece is the emerging denominator-2 return, not a modification of the small-x interval.

Exact replay: all 4876 integer parameter triples 6<=den<=48, ceil(den/2)<=num<=floor(2den/3), 3<=k<=25. Partition by all rational breakpoints a/i,(a+c)/i and predicted endpoints. On 836999 nonempty open cells, compare the exact midpoint M/N by integer products; test (i*M mod N)*den<num*N for all i=1..k-1 versus the two predicted interval tests. Zero discrepancies. Endpoints follow directly from the half-open convention in the proof.

Scope: exact one contiguous anchored allowed arc, not the entire seven-sector coverage, a general rearrangement inequality, or LRC(14). The subsequent chamber c>2/3 admits denominator-three returns and can be studied by the same named-residue approach.

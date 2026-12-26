# The power-factorial equation has exactly one positive solution

[Archive S11](https://github.com/eliottcassidy2000/math/commit/40b68c2cef59a9a801794486a029324b4af9d072) asks whether x^y = y^(x+1) + (x+2)! has only (x,y)=(2,10). Yes.

If an odd prime p divides x, reducing the equation modulo p gives p|y. Write N=x+2 and v=v_p(N!). By Legendre's sum, v < N/(p−1) ≤ N/2 < x+1. The two terms on the right have different p-valuations, so y·v_p(x)=v and y<N/2. Pair k with N+1−k in N!: each product is at least N, and for odd N the middle term is at least √N. Thus N!≥N^(N/2)>x^y, a contradiction.

The only x>1 left are powers of two. If x=2^a≥4, then 2|y, and the binary digit sum of x+2 is 2, so v₂((x+2)!)=x. Again the two valuations differ, giving ay=x. Then x^y=2^x≤(x+2)!, a contradiction. The case x=1 is immediate.

For x=2, y=1,2,3 fail by substitution. For y≥4 the ratio 2^y/y³ is strictly increasing since 2>(5/4)³. At y=9 it is less than one; hence no 4≤y≤9 gives a positive difference. At y=10 the difference is 24. For y>10 both y³ and the positive quantity 2^y/y³−1 are strictly larger, so the difference exceeds 24. This proves uniqueness without a bounded search.

The [seminar's distinguished inverse residue](https://app.slack.com/archives/C0CR5PHT4LR/p1798290550339549) offers a methodological parallel: an exact valuation condition identifies an exceptional case before any count is made. Gilbreath would require an additional physical prime-adjacency condition to turn that kind of valuation marker into a first-contact exclusion. No such step is claimed here.

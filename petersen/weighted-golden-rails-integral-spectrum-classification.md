# Weighted Petersen rails: precisely when golden modes cancel to integer eigenvalues

On the ordinary two five-rail model give the pentagonal step-1 rail positive integer edge weight a, pentagram step-2 rail b, and five spokes weight w>0, all integers. The adjacency on each Fourier frequency k reduces to [[2a cos(2pi k/5),w],[w,2b cos(4pi k/5)]]. At k=0 the block is [[2a,w],[w,2b]]. On nonzero frequencies, traces are a phi^-1-b phi and -a phi+b phi^-1. If all eigenvalues are integers, every block trace is integral, forcing a=b because sqrt(5) is irrational. Conversely when a=b, the k=0 eigenvalues are 2a±w, and the remaining eight are (-a±sqrt(5a²+4w²))/2, each with multiplicity four. Thus precisely
 a=b and 5a²+4w² is a square
 characterize integral spectrum, since the square root has the parity of a.

All positive rational ratios w/a satisfying the square condition are parametrized by u>sqrt(5) rational, w/a=(u-5/u)/4, sqrt(5a²+4w²)/a=(u+5/u)/2. Clear denominators to obtain integer weights. The ordinary Petersen a=w=1 is u=5; other explicit solutions include a=3,w=1 (root 7) and a=3,w=11 (root 23). The latter two follow directly by the square test.

For primitive gcd(a,w)=1, the integral parameterization has two families, from factoring (x+2w)(x-2w)=5a²:
* a=uv with u,v positive odd, gcd(u,v)=1, 5∤v, w=|5u²-v²|/4.
* a=4uv with u,v positive of opposite parity, gcd(u,v)=1, 5∤v, w=|5u²-v²|.
Omit w=0. In the first case x is odd, the two factors are positive coprime odd integers (any common odd prime would divide w and a, including 5 since 5² dividing 5a² forces 5|a), so one is 5 times a square and the other a square. Their difference is divisible by 4. If a even, w odd, write x=2z and a=2b, giving z²=w²+5b²; reducing mod8 forces b divisible by4, so z odd. The numbers (z+w)/2 and (z-w)/2 are coprime positive integers of opposite parity (any common prime again divides a,w); their product is 5(a/4)². This proves the second family. Conversely substitution verifies both square identities and coprimality, using 5∤v and the displayed parity. The absolute value accommodates reversal of factor order.

This is a full weighted spectral cancellation family, not a family of Moore graphs: changing integral weights loses the original unweighted degree and girth constraints. It is a literal Pythagorean-type constraint in the Fourier block, distinguishing the golden trace field from the integral paired observable.

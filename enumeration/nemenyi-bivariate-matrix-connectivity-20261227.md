# Opus S50 transfer: two dimensions before Euler inversion

Source: [March 9 S50](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80). The archived diagonal inverse Euler sequences begin 2,4,24; the actual connected support interpretation requires a separate two-variable calculation. 

## Exact theorem
For matrices with entries in a fixed alphabet of q symbols, one designated 0, identify matrices by independent row and column permutations. Let a(r,c) count all such orbits; include zero-dimensional matrices. Let b(r,c) count connected bipartite support graphs with nonzero edges carrying their entry labels, including the isolated row and column as b(1,0)=b(0,1)=1. Then
A(x,y)=sum a(r,c)x^r y^c = product_(r+c>0) (1-x^r y^c)^(-b(r,c)).
This is a formal multiset product: the connected colored components uniquely determine the orbit, regardless of imbalance of their shores. Burnside gives
a(r,c) = sum_(lambda partition r,mu partition c) q^(sum_ij gcd(lambda_i,mu_j))/(z_lambda z_mu).
The two-variable logarithm has coefficient [x^r y^c] log A = sum_(d|gcd(r,c)) b(r/d,c/d)/d, interpreted also on the axes. Hence b(r,c) = sum_(d|gcd(r,c)) mu(d)/d * [x^(r/d)y^(c/d)]log A. For positive coordinates this is a finite exact formula.

In contrast, take the diagonal D(t)=sum a(n,n)t^n and apply univariate inverse Euler. A balanced multiset may contain several individually unbalanced pieces. Already a(1,1)=2, a(2,2)=7: inverse Euler yields 2 and 4, while connected binary support yields 1 and 2. Thus the archive's formal diagonal coefficients need not equal connected bipartite graphs. We are not disputing the sequence values.

## Exhaustive check
For r,c=1..3, all 2^(rc) binary matrices were canonicalized over all r!c! permutations; connectivity was checked by flood-fill on the literal r+c-vertex support graph. (all,connected):
{"1,1":[2,1],"1,2":[3,1],"1,3":[4,1],"2,1":[3,1],"2,2":[7,2],"2,3":[13,4],"3,1":[4,1],"3,2":[13,4],"3,3":[36,13]}
In particular a(3,3)=36 and b(3,3)=13, versus diagonal inversion 24. Sieve of the two dimensions is analogous to retaining a labeled side in the degree-pair tournament bank: forgetting the two separate masses before inversion changes the combinatorial objects.

Replay pseudocode: for each bit mask take minimum integer representation over independently permuted row/column positions; place representative in all set, and in connected set iff iterated adjacency closure from vertex 0 reaches every row and column. The product proof applies at every size and fixed alphabet; no assertion about the archived n-dependent alphabet diagonal.

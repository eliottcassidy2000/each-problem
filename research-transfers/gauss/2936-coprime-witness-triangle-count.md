# S58: primitive witness triangle is a visible-lattice count
Source https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e.

Put m=n−2. The archived count for missing k is n−k eligible moduli m+k<D<=2m+2. But the inverse-k witness is a reduced time only when gcd(k,D)=1. The actual number E*(k) is the number of integers j=D−k in [m+1,2m+2−k] coprime to k. In particular
 E*(k)=∑_(d|k) μ(d) [floor((2m+2−k)/d)−floor(m/d)].
The total has a literal Möbius-inverted triangle:
 ∑_(k=1)^m E*(k)=∑_(d<=m+1) μ(d) binom(floor((2m+2)/d)−floor(m/d),2).
Proof: write j≥m+1,k+j≤2m+2 and sum over common divisors. In the dilated region k',j' positive integers with j'>floor(m/d), k'+j'<=floor((2m+2)/d), the number is the indicated triangular binomial. The only extra point from allowing k=m+1 is (m+1,m+1), which is not primitive and cancels. Asymptotically the triangle count is (3/π²)m²+O(m log m) by expanding floors and using the absolutely convergent Möbius sum ∑μ(d)/d²=1/ζ(2)=6/π². Thus only asymptotic fraction 6/π² of the archived raw T_(n−1)−1 labels are actual reduced inverse witnesses.

At n=14 the correct total is 60 rather than 90, with E*=(13,6,8,5,7,3,6,3,4,1,3,1). At n=15 the k=12 row has ZERO witnesses in the whole band (D=26,27,28 all share a factor), despite raw capacity 3. This invalidates strict monotone exposure and suggests a genuine exceptional high-hole regime. Other reduced times may still force the bound. Compare transfer 2931 https://github.com/eliottcassidy2000/each-problem/commit/84e81a449c9e257fe1d8f7c8194bbe8aa21609e3, where the composite unit test is exact.
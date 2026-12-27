# Delannoy duality of the exact energy numerator

Source: [S110h](https://github.com/eliottcassidy2000/math/commit/45765afc23a4939ad91e88241dbf06f1ad2e39d5). The old partition identity fails at k≥3 because an ordered signed-block count cannot equal an arbitrary decorated word count, not because component orientation weights interact. The corrected numerator A(s,k)=Σ_{c≥1}2^c binom(s,c)binom(k−1,c−1), with s=n−2k, is a difference of Delannoy numbers.

Define D(s,k)=Σ_{c≥0}2^c binom(s,c)binom(k,c), also counting lattice paths with horizontal, vertical, and diagonal positive unit moves from (0,0) to (s,k). The binomial expression follows by expanding bivariate GF 1/(1−x−y−xy)=1/((1−x)(1−y)−2xy). Then
A(s,k)=D(s,k)−D(s,k−1) for k≥1,
k A(s,k)=s A(k,s) (use c binom(k,c)=k binom(k−1,c−1)).
Thus the normalized energy at n=2k+s, half-degree k and its dual at n'=2s+k, half-degree s have exactly related unnormalized numerators. The apparent spectator/interaction asymmetry is an endpoint difference, not arbitrary signs. A satisfies the same three-term Delannoy recursion A(s,k)=A(s−1,k)+A(s,k−1)+A(s−1,k−1) for s,k≥1, with boundary A(s,0)=1 for s≥0 and A(0,k)=0 for k≥1.

At the self-dual size n=3k define D_k=D(k,k). The Delannoy recursion and symmetry give D(k,k−1)=(D_k−D_(k−1))/2, hence A(k,k)=(D_k+D_(k−1))/2. Also D_k=CT_t (3+t+2/t)^k by binomial expansion; summing the geometric series and taking constant coefficients gives Σ D_k z^k=(1−6z+z²)^−1/2. Put ρ=3−2√2. Factoring into (1−z/ρ)^−1/2(1−ρz)^−1/2 and using the elementary central-binomial asymptotic gives
D_k~ρ^(−k)/sqrt(π k(1−ρ²)),
A(k,k)~(2−√2)ρ^(−k)/sqrt(π k(1−ρ²)).
The coefficient convolution makes the constant rigorous: the analytic second factor evaluated at ρ gives (1−ρ²)^−1/2; tails are geometrically dominated. These Pell-related powers arise here from actual lattice paths and the degree-2/3 self-dual observer, not a numerical identity about Hamilton values.

This specializes the [corrected all-order forest count](https://github.com/eliottcassidy2000/each-problem/commit/fe9cc5eba72c2b1345fdd710d00aa659f8cbd8c2) and supports a new exact integer recurrence. No claim about deterministic evaluation of the top Walsh tail follows.
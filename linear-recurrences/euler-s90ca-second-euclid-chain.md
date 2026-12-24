# The five-prime prefix belongs to a second Euclid chain

[Opus S90ca](https://github.com/eliottcassidy2000/math/commit/dfbaf36f0b1e1432eb29c05ff59d51fc8154bd14) compares three chains sharing the seed 3. The iteration x↦x²+x−1, unlike the Lucas and Sylvester recursions, has an exact minus-one product law.

For positive x₀≥2, put x_(n+1)=x_n²+x_n−1. Then

    x_n+1 = (x₀+1) ∏_(0≤j<n) x_j.

Indeed x_(n+1)+1=x_n(x_n+1), so the factorization follows by induction. Thus all x_j are pairwise coprime, and are each coprime to x₀+1. More locally, any divisor of x_j sees the later terms fixed at −1. The companion Sylvester process a↦a²−a+1 instead has a_(n+1)−1=a_n(a_n−1), with residues fixed at +1 after a zero. The two recursions are actually reflected by x↦−x, since −f(−x)=x²−x+1, but their growing positive orbits correspond to different seeds in that reflection.

For seed 3 the first five values are 3,11,131,17291,298995971, all prime by trial division through their square roots. The sixth is 89398590973228811, divisible by 8779, with quotient 10183231686209. Every term of this specific orbit lies at −1 modulo 4, by the product law with x₀+1=4. The first composite therefore does not end the production of fresh prime divisors: the nth term always adds at least one. This is not a proof of infinitely many prime *values*. Separately, the archive's displayed factorization of the first Lucas break is incorrect: 4870847=1087·4481.

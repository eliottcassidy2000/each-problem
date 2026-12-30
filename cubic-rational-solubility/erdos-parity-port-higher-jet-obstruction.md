# All-order parity-port obstruction to reading phase stability from low jets

A finite scalar model, extending the two-clock covariance and three-clock obstruction discussion. No assertion that this tensor occurs in the actual IV relay.

For d>=2 and real parameter t define a signed binary tensor
K(i_1,...,i_d)=2^-d(1+t(-1)^(i_1+...+i_d)).
Every proper marginal is uniform and independent of t. For each port choose two unit phases; after removing their common global phases, write them as exp(ia_j),exp(-ia_j). The amplitude is exactly
[
F_t(a)=\prod_j\cos a_j+i^d t\prod_j\sin a_j.
]
Indeed the two terms of K split into the uniform and parity product, respectively. Consequently the independent-phase maximum is
[
\sup_a |F_t(a)|=\max(1,|t|).
]
For the upper bound use
|F_t|<=max(1,|t|)(prod|cos a_j|+prod|sin a_j|)<=max(1,|t|).
The latter inequality follows for d>=2 from Cauchy–Schwarz on the first two ports and factors <=1 for other ports. At a=(0,...,0) the modulus is 1; at a=(pi/2,...,pi/2) it is |t|. This also holds for complex t if the modulus is used.

Moreover all raw amplitude Taylor jets at the origin of total degree less than d are identical to the uniform tensor (the parity perturbation starts with i^d t a_1...a_d). For real t and odd d the modulus-square Taylor jets agree through order 2d-1 because the uniform term is real and the parity term imaginary; their difference is exactly t^2 prod sin² a_j. At even d the first changed modulus-square coefficient is 2(-1)^(d/2)t a_1...a_d, total degree d, unless t=0. Thus d-port real signed stability cannot in general be read from pairwise Hessians or even all proper marginals: for odd d its first modulus-square diagnostic may need TWICE the number of ports. Real three-port is the first failure of the real scalar two-port Hessian law.

The distinction between d and 2d is a named parity phase effect, not a numerical echo. It is analogous to Rule 90's XOR register versus integer carry and to [the closed-walk overlap expansion](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117), where higher incidence survives lower-order marginals. It also warns against adding auxiliary independent clock phases to a literal two-center source: a proof for a real scalar two-port Hessian can fail as soon as a third clock really enters. The actual mixed-clock matrix, its real structure and correspondence between clock coordinates remain unverified.

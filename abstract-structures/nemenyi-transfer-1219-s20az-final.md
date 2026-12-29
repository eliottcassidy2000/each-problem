# Exact involutive quotient preservation on signed binary cubes

Source S20az-final: 4771aa3b3e226bd1428ed129e8570d6c44db4bc2. The archived universal Z/2 square-root conjecture is false: an involution alone supplies no return-probability scaling. Here is a complete exact law for the natural signed-coordinate involutions that include binary comparisons, reflections, and global complement.

On F₂^n take g(x)=P x+c where P permutes coordinates, g²=I. Write r for the number of transposed coordinate pairs, s for the number of P-fixed coordinates toggled by c. On a transposed pair {i,j}, the involution condition implies c_i=c_j; both coordinates differ between x and gx exactly when x_i+x_j+c_i=1. Under uniform x, these pair events are independent Bernoulli(1/2). On fixed coordinates the difference is deterministic. Consequently d_H(x,gx)=s+2K with K∼Bin(r,1/2).

For a uniform j-element perturbation set (j>0), flipping those j bits stays in the same g-orbit iff it sends x to gx. Therefore its exact probability is
1[j−s even and 0≤(j−s)/2≤r] · binom(r,(j−s)/2)/(2^r binom(n,j)).
For single-bit flips the answer is 2^−r/n if s=1 and zero otherwise. Global complement g(x)=x+1^n gives zero for n>1, a single coordinate toggle gives 1/n, and paired reflection gives zero for single-bit flips. Thus not even the exponent of quotient retention is universal. The hypercube orbit sizes are at most two, but the distance-to-converse distribution carries different information from the size of the orbit.

A genuine central binomial square-root law appears for the score-neutral endpoint equality because it is the return probability of a sum of independent centered Bernoulli differences, not because the action has order two. The binary symmetric channel has capacity 1−h₂(p)=2(1/2−p)²/ln2+O((1/2−p)^4), by Taylor expansion of its entropy, not the archived square root. The no-error probability is (1−p)^n. These are concrete countermodels to the general conjecture rather than unsupported analogies with spin or topology.

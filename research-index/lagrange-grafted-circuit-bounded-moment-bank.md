# A bounded moment bank for the hidden trace of a grafted circuit

For a circuit of length r and m marked sites carrying arbitrary rooted square-sum tree grafts, let ℓ_i be the positive lengths (in edges) of the consecutive gaps between marks around the circuit. Put q=# odd ℓ_i. The entire hidden contribution at an odd prime is determined by just the moments
```
M_j(p) = sum_(psi nontrivial) a_psi^j,   0 <= j <= q,   j = q mod 2 .
```
Here psi runs over characters of the square subgroup H and a_psi is the square-class diagonal of its hidden 2×2 block. Thus at most floor(m/2)+1 prime-specific scalar moments are needed, independent of circuit length and of p. The usual three-state trace is added separately. No assertion is made that a single bank of this size works uniformly for unbounded numbers of marks.

## Gap compression

On each nontrivial block, K_psi²=tI, regardless of the character. Writing each gap as K_psi^ell_i factors out t^floor(ell_i/2) and leaves an identity or one K_psi. The graft matrices are diagonal. After combining diagonal matrices across even gaps there are only q appearances of K_psi. By the [one-parameter reduction](https://github.com/eliottcassidy2000/each-problem/commit/f0700549f763345592c74ff37fcba9ad7ac9a49d), take its diagonal to be (a,−a) and its off-diagonal modulus to be sqrt(t−a²). A closed two-state word must switch states an even number of times; the two off-diagonal phases cancel. Its contribution with 2k switches is a scalar determined by the graft weights times a^(q−2k)(t−a²)^k. Expanding and summing gives the claimed bank. One need not construct or enumerate individual hidden matrices to use this evaluation.

## Computing the moments without enumerating characters

Set h=(p−1)/2 and c(x)=chi(1+x) on H. Restricting the [character-block formula](https://github.com/eliottcassidy2000/each-problem/commit/120ed90507a9db21405ecb98c9012aa21941b2a4) to its square diagonal gives a_psi=t sum_(x in H)c(x) psi(x) for every nontrivial psi. Hence for j>=1 ordinary character orthogonality gives
```
M_j(p) = t^j [h * c^{*j}(1) − (sum_H c)^j],
```
where the convolution is on the multiplicative subgroup H. Also M_0=h−1. This formula gives exactly the bounded list, with any method for finite group convolution. It is a local comparison identity; it does not constrain the moments by a prime-independent constant nor prove arithmetic cancellation for an integer circuit.
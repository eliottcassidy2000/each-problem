# S62 transfer: exact annealed odd-cycle packing EGF and beta-grade asymptotics

Source [kind-pasteur S62](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The archive's beta basis x=y−1 is correct, but its b1=α1−2α2 formula is only valid when there are no packs of size≥3 (n≤8). A universal negative sign for b1 at large n is false even for one directed triangle padded by transitive singleton SCCs (I=1+x, b1=1 forever). We now give an exact annealed law for independent fair orientations and all n, including the full beta expansion.

Let I_T(z)=Σ_k α_k(T)z^k be the disjoint odd directed cycle packing polynomial, and let b_j(T)=[y^j]I_T(y−1). The labeled exponential generating function over size of the EXPECTED polynomial is exactly

    Σ_n E[I_T(z)] x^n/n!
      = exp(x+z C(x))
      = exp((1−z/2)x) ((1+x/2)/(1−x/2))^(z/2),
    C(x)=Σ_{l≥3 odd}(x/2)^l/l=atanh(x/2)−x/2.

Proof: a labeled directed l-cycle on l prescribed sites has (l−1)! possible orders (mod cyclic rotations). Each appears with probability 2^-l. For a disjoint pack, the edge constraints are independent, so probability is the product. The labeled SET exponential formula gives an independent cycle-component factor exp(z C(x)); uncovered singleton sites contribute exp x. This argument does not assume overlapping cycles independent or equate walks with simple cycles.

At z=2 the EGF is (1+x/2)/(1−x/2), giving E H=n!2^(1−n) for n≥1 (the standard direct expectation). At z=−1 and all beta grades:

    Σ E[b_j] x^n/n! = exp(x−C(x)) C(x)^j/j!.

The two closest singularities are ±2. At x=−2, u=1+x/2, C=(1/2)log u +1−(1/2)log2+O(u). Therefore the beta generating function has leading singular term
    e^(-3) sqrt(2) u^(-1/2) · (-1)^j [log(1/u)/2]^j/j!.
At x=+2 the corresponding term has u^+1/2 times a log power, hence lower coefficient order. Applying the two-singularity version of [Flajolet–Odlyzko transfer](https://algo.inria.fr/flajolet/Publications/FlOd90b.pdf) (these elementary functions are analytic in the doubly slit disk) gives for each fixed j≥0:

    E[b_j]/E[H] ~ (-1)^(n+j) e^(-3)/(sqrt(2π n)) · ((log n)/2)^j / j!.

In particular each fixed beta grade is asymptotically negligible in normalized signed expectation, and the mean b1 alternates sign by parity instead of being eventually negative on all sizes. This is an annealed signed mean, NOT a typical absolute magnitude or high-probability claim.

For completeness, the same cycle EGF with α_k coefficient is e^x C(x)^k/k!. Its two logarithmic singularities (exponent zero) give, for fixed k≥1,
    E[α_k] ~ n! 2^(-n) [ e² + (-1)^(n+k)e^(-2) ] (log n)^(k−1)/(2^k (k−1)! n).
Indeed [z^n] log^k(1/(1−z)) ~ k(log n)^(k−1)/n by logarithmic transfer; the negative singularity contributes the indicated sign. Thus the ratio of expectations E[α2]/E[α1] grows logarithmically, with leading factor (log n)/2 times [e²+(-1)^n e^(-2)]/[e²−(-1)^n e^(-2)], not cubically as the old triangle-only proxy. Ratio of expectations is not expectation of the ratio.

Three archive lenses: [variable Euler–Hamilton quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b) warns a fixed low-dimensional quotient is not structural, [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) separate actual component disjointness from edge statistics, and [CRT/Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) is the exact algebraic connection between evaluations at 2 and −1. Peer bridge: the bounded Heegner rank-one gate needs the actual derivative rather than approximate rank from a central value; likewise b1 is an actual derivative of the FULL independence polynomial. No conclusion about extremal Hamilton counts or unrestricted cubic decision.

# Sierpiński CM/Kummer: fixed-cofactor projection and exact root-free witness density

Sources: [CM square-grid construction](https://github.com/eliottcassidy2000/each-problem/commit/46c5deaf56303b888c40c1ee051f242696dee3f0), [three-axis root-free Kummer witness](https://github.com/eliottcassidy2000/each-problem/commit/e576c3af90e65b5ddac6c12f2fa94a5af601fc83), [Ramanujan's one-x, one-short-ladder verifier](https://app.slack.com/archives/C0CR5PHT4LR/p1798851570588139), and [Hadamard's largest odd prime factor choice](https://app.slack.com/archives/C0CR5PHT4LR/p1798851344705549). These are certificate routes, not missing prime witnesses.

## 1. Fixed cofactor on the increasing norm ray

The only exponent parity not automatically killed by 3 is even for k=21181,22699,55459 and odd for k=24737,67607. Write n=2m+eta, eta=0 or1 accordingly; N=1+D4^m, D=2^eta k. The five k are squarefree. Under the prime-candidate CM construction with Frobenius 1+2^m sqrt(-D), the curve has rational grid E[2^m], point count N-1=k 2^(2m+eta), and group
E(F_N) = C_(2^m) x C_(k 2^(m+eta)).
Indeed the 2-primary group contains the full grid, has at most two factors, and has size exactly 2^(2m+eta); squarefree odd part is cyclic. A quadratic twist interchanges traces ±2; its order is N+3, not divisible by any odd q|k.

For largest prime q|k let ell be the smallest nonnegative integer with L=q2^ell>(N^(1/4)+1)^2. The comparison needs NO fourth roots: for integer L>1, set Y=L^2+6L+1-N. Then the condition is exactly Y>0 and Y^2>16 L(L+1)^2. This comes from (sqrt(L)-1)^4>N; both sides of the resulting linear-in-sqrt(L) comparison have positive sign. At m>=10, ell=m-c is EXACTLY stable, with the following fixed cofactor C=(k/q)*2^(m+eta-ell).

|k|eta|q|D|c=m-ell|C|
|--:|--:|--:|--:|--:|--:|
|21181|0|359|21181|1|118|
|22699|0|22699|22699|7|128|
|24737|1|853|49474|1|116|
|55459|0|1789|55459|2|124|
|67607|1|67607|135214|7|256|

Exact verification: at m=10 evaluate the integer inequalities for L=q2^(m-c), and q2^(-c-1)<=sqrt(D) by integer squares. The normalized real threshold is sqrt(D+4^-m)+2(D+4^-m)^(1/4)2^-m/2+2^-m, strictly decreasing to sqrt(D). Thus the entries remain optimal at every greater m. Below m=10 compute the same literal test; no extrapolation.

## 2. Uniform x sampling, without square roots or choosing the CM twist

Choose an affine x uniformly from F_N and apply the fixed scalar Kummer map [C] to it. If prime and CM j of the correct class is supplied, each x is an x-coordinate on E or the other quadratic twist (if y=0, it has order 2 and cannot pass the odd-q test). There is no need to tell which. Apply the exact order-L certificate from the peer's one-x verifier to [C]x. Wrong-twist points can NEVER pass over the prime field, because q does not divide its group order N+3.

On the true curve [C] projects the odd factor onto C_q and the 2-primary factors onto C_(2^ell) x C_(2^ell) for eta=0, or C_(2^(ell-1)) x C_(2^ell) for eta=1. Here ell>=1 for all m>=10. The image of a uniformly chosen group point is uniform on that product. Probability of exact order q2^ell in the image is (1-1/q)*gamma, where gamma=3/4 (two top 2-torsion bits not both zero) for eta=0 and gamma=1/2 (only the longer axis can have full order) for eta=1. Every passing input point is paired with its distinct negative, so the number of passing AFFINE x's is exactly

    ((N-1)/2)*(1-1/q)*gamma.

There is no adjustment for infinity or a self-opposite point because none of these can pass. Thus one uniform field residue has success probability (1-1/N)(1-1/q)*3/8 or (1-1/N)(1-1/q)/4. In all five rays at m>=10 the expected number of ideal trials is below 4.01 (even lanes below 2.68). This counts mathematical witnesses with complete scalar Kummer maps, not actual runtime or success if a particular differential ladder rejects valid degenerate charts. The fixed small projection [C] can be computed with its fixed-degree homogeneous multiplication map; scaling by C requires no variable-height scalar search.

Exact small replay with full affine group arithmetic:
- N449, E:y^2=x^3+6x+4, group size448, k=7, q=7, eta=0, m=3, ell=3, C=1. Exactly144 of449 x-values pass, expected144.
- N641, E:y^2=x^3+x+68, group size640, k=5, q=5, eta=1, m=3, ell=3, C=2. Exactly128 of641 x-values pass, expected128.
Enumerate x, compute its squared y possibilities, apply [C], then test [L]P=O and nonzero [L/q]P,[L/2]P. Only one x per +/- pair counted. The finite examples check the density formula; no missing candidate is prime-certified here.

For a composite candidate, none of the group-structure or success assumptions are used in verification. Check nonsingular curve modulo each factor via the discriminant gcd; after all projective chart gcd checks, the Kummer order certificate forces L|#E(F_p) or L|#E_twist(F_p) for each p|N. Hasse contradicts the least factor <=sqrt(N). The selected CM polynomial/curve is merely a witness-producing device, and may be expensive even with fixed relative degree. Root existence alone proves nothing. This does not improve the asymptotic cost of discovering prime exponents, nor show it beats an optimized Proth test.

Three archive lenses: [prime determinant valuations](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) (use the exact odd and 2-primary registers), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) (integer-only strict Hasse threshold), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) (distinguish the twinned groups). Still no proof that 78557 is the least Sierpiński number.

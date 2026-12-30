# A dynamic double-ballot tariff for marked bounded-height bridges

The [same-site joint input/output tariff](https://github.com/eliottcassidy2000/each-problem/commit/a833d72d2c014ed03dae7574f49006d628d3bccf) counts A∩B** by splitting CRT precision. One can allow the marks to be on DIFFERENT sites, at arbitrary separation in time, provided the backwards history at the output contains the input and enough older odds. No independence is assumed along the orbit.

Let T be shortcut Collatz, a=log2 3, p=1/a, q=1-p, sigma=H_2(p), b>=0 fixed. For y>=x>0, a marked history from a positive integer w to y passes through x, with x going to y in r shortcuts. This is a finite history, not necessarily a cycle-free path. Assume:
1. x is in A (no drop below x through its first floor(log2 x) shortcuts);
2. every reversed prefix of the marked history from y has S=a*(odd count)-length >= -b;
3. the part of the history BEFORE x contains at least d=floor((k-floor(k/2))/a) odds, where 2^k<=x<2^(k+1);
4. y<=R x, for R>=1.

Then the number of such x in that shell, allowing any r, w, y, is
 O((1+b+log2 R) q^(-b-log2 R) * 2^(sigma k) / k^3).
In particular fixed R gives the same log-cubed tariff as the single-site read. The condition y>=x is dispensable when the upper ratio remains true. Constants are absolute apart from the fixed A barrier.

## Exact cut and affine read

Let j be the number of odd steps on x->y. Its slope is 2^s for s=aj-r. Since all additive terms in T are nonnegative, y>=2^s x, so s<=log2 R. When read backwards from y, the prefix ending at x has exactly S=s. For any continuation of this reversed word past x, its additional deviation S' satisfies s+S'>=-b. Therefore the past ending at x has its own barrier -(b+s), and in particular the weaker constant barrier -B, B=b+log2 R. Truncate the past at the d-th odd. This leaves an affine congruence determining a single residue of x modulo 3^d. The positivity or distinctness of the past is not needed for this implication; it is a necessary condition for genuine marked histories.

## Uniform variable-barrier word count

For all d>=1 and B>=0 the number of reversed words with exactly d odds, any length N, and every S_t>=-B is at most
 C(B+1) q^(-B) 3^(sigma d) / d^(3/2).
Proof: final S_N=ad-N>=-B forces d<=N<=floor(ad+B). Put h=floor(ad+B)-N. In tilted Bernoulli(p), split into three blocks of comparable length N. First block survival starting at B costs <=C(B+1)/sqrt(N). Last block, read backwards from the prescribed endpoint, has starting height S_N+B in [h,h+1), and costs <=C(h+2)/sqrt(N). Conditional middle endpoint probability is <=C/sqrt(N). Survival estimates follow from stopping the bounded centered walk at exit from [0,sqrt(N)] and using first and squared martingales; for a high initial position use the trivial bound one. Therefore the endpoint event probability is bounded by C(B+1)(h+2)/N^(3/2). At fixed (N,d) all words have probability p^d q^(N-d), with reciprocal
 p^(-d) q^(-(N-d)) <= 3^(sigma d) q^(-B) q^h .
Here 3^(sigma d)=p^(-d)q^(-(a-1)d). Use N>=d and sum (h+2)q^h over all h>=0. This proves the uniform claimed bound. The argument also counts distinct output residues because each word gives one.

## CRT at the source, not across time

Set ell=floor(k/2). The A condition restricts the first ell letters at x to the constant barrier word bank: if all sites >=x, every prefix with j odds satisfies 2^t<=3^j(1+1/(3x))^j, hence deficit <=log2(192/191) for k large. Exactly as in the linked double-ballot proof, this gives O(2^(sigma ell)/ell^(3/2)) possible residues of x modulo 2^ell. The cut lemma above puts the same x in the variable-barrier past bank modulo 3^d. Product modulus 2^ell 3^d is between 2^k/3 and 2^k; each CRT residue meets the shell in at most four points. Multiply the two counts. This proves the displayed theorem, including a union over arbitrary bridge lengths r at NO additional union-bound cost.

For R=k^gamma, the overhead is O_b((1+log k) k^(gamma log2(1/q))). Since log2(1/q)=1.437..., any gamma<3/[2 log2(1/q)] still improves the one-bank k^(-3/2) logarithmic denominator (up to log k). This is a logarithmic, not power-exponent, enlargement of the admissible height ratio.

## Boundary and older mechanisms

This is an actual dynamic joint observation, not a claim that every minimum/restart can be sent to a suitable bank output. The large-scale compiler record y can be ~x^a, which is far beyond bounded R; the available past may also stop at x instead of extending d further odds. Those are the next precise conditions to repair.

- [Mixed-radix precedence and height chart](https://github.com/eliottcassidy2000/math/commit/f9e1eb7196fa46491c50b79ce3539b57d1753c5c): two moduli can be combined once a common marked site is identified; no independent forward affine transport assumption.
- [Binary versus ternary frieze menus](https://github.com/eliottcassidy2000/math/commit/50587a9fd911f4bf5b56a0b03e6e54d727de1bee): the fixed compatible chart is easy but picking compatible charts need not be; here a single actual past must pass through x.
- [Two-sided signed-orbit ballot](https://github.com/eliottcassidy2000/math/commit/6b095eec591b2c751c786e2664c1f5c84379193f): two independent survival factors plus a local atom bound; the extra variable barrier is explicitly priced.

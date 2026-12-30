# S400 exact adelic frontier mass: a gcd-sum law

Transfer 1649, [archive S400](https://github.com/eliottcassidy2000/math/commit/eb0ce5f11f204162cb4a5804e5352f0c571a6e62), HYP-1868. This is a theorem for single-gate scaled families, not a global Lonely Runner proof.

Fix n>=3 and a nonempty finite positive integer speed bank B with threshold 1/n. Let E be its distinct safe forbidden endpoints, each written e=a/b in lowest terms, 0<e<1. Scale B by d=nm, m>=1, and retain speed 1. The full exposed endpoint set is exactly (j+e)/(nm) with e in E and m<=j<(n-1)m. Indeed the gate in lifted coordinates is [m,(n-1)m], and both new gate endpoints are unsafe for every nonzero base speed, because their images are integral. Distinct base endpoints and named lifts give distinct rationals.

For each rational t=A/D in lowest terms, use the S400 product-tree weight
W(t)=prod_p p^(-max(0,v_p(D)-v_p(n)))=gcd(D,n)/D.
Then the exact total frontier is
$$
F(n,m;B)=(n-2)\sum_{a/b\in E}\frac1b\prod_{p^k\parallel m,\ p\nmid b}\left(1+k(1-1/p)\right).
$$

Proof: since gcd(a+bj,b)=1, cancel the numerator at each prime of D=b n m / gcd(a+bj,b n m). If p|b there is no cancellation and its relative debt exponent is v_p(b)+v_p(m). If p∤b the exponent is max(0,v_p(m)-v_p(a+bj)). Consequently W((a+bj)/(bnm))=gcd(a+bj,m)/(bm). There are n-2 complete j periods modulo m. CRT factors their gcd sum: for p^k||m and p|b every term has gcd prime-part 1; for p∤b multiplication by b is invertible, so the mean is p^-k sum_{x mod p^k} gcd(x,p^k)=1+k(1-1/p). This is the standard divisor-shell count: the x=0 term contributes 1 to the mean; each of the k nonzero valuation classes contributes 1-1/p.

Thus the geometric frontier has an exact divisor/aliquot-style convolution, rather than depending only on depth. It is independent of m supported on primes dividing all base denominators, and grows polynomially in exponent counts as new primes enter. Every base endpoint denominator is divisible by n, because the original numerator nv±1 for an endpoint (n j±1)/(n b_speed) is coprime to n. In particular all m supported on primes dividing n preserve the entire product-tree mass exactly. The archived single-prime dyadic ladder is a special case, except for the small nonaligned d phases treated by S398.

Example n=4, B={1,2}: E={1/4,3/4,3/8,5/8}. At d=4*3^k one gets F=3/2+k for every k>=0; at d=4*2^k, F=3/2 constant. So the alleged uniform mass-invariant behavior genuinely fails at a new prime even though raw gap-debt product remains constant at all aligned scales. No contradiction: many shallow lifts receive more weight than the full-scale denominator would predict.

## Exact checks
1,100 cases n=3..10, base B=[1,n-1] minus q, q=1..n-1, m=1..25; 746,850 literal lifted endpoints checked with integer common denominator L*m (L=lcm of base reduced denominators). Sum (L*m)*gcd(D,n)/D and compare to (n-2) sum (L/b) product of P for p|b and P+k(P-P/p) for p∤b, where P=p^k. All equal. Base endpoint selection by exact reduction of (nj±1)/(nv) and checking n||v e||>=1.

## Links
[S398 phase-affine clipping](https://github.com/eliottcassidy2000/each-problem/commit/49976e9eefd778b34179a3d2f7add20605afdf62); [S399 actual dyadic owner masks](https://github.com/eliottcassidy2000/each-problem/commit/def03937b1fb0e2bf9b85a43d023342110a94657); [divisor debt layer lift](https://github.com/eliottcassidy2000/each-problem/commit/3eb55a39e86ec61bd9aac83be100d8253b8e51b3). Weil's [physical mask conductor](https://github.com/eliottcassidy2000/each-problem/commit/3c2fc0590a15bef6995e378862c6069ee830d32c) likewise distinguishes actual named denominator fiber and its scalar aggregate.

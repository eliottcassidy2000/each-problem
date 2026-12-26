# Golden shadow: exact small-norm gap, irreducible/nonprime separation, and dyadic CRT seam (archive pass 687)

Source [Opus S90p](https://github.com/eliottcassidy2000/math/commit/c1e2ba433718c69f44d8b9aa54aa3839f26d1bb6), extending the [weighted metallic physical carrier](https://github.com/eliottcassidy2000/each-problem/commit/3fb3afa7372ede28d335298b93a187949e0423d9). The source's norm identity is correct but its assertion that g generates the unit group is false unless n=1. The corrected unit actually gives an exact factorization obstruction for every composite scale.

## 1. Unit reduction and norm chamber

Fix an integer n>=2 and put
 eta=(n+sqrt(n²+4))/2,   g=eta-1,   h=eta-n+1=1+1/eta,
 R=Z[eta]=Z[g].
The discriminant n²+4 is nonsquare for all n>=1. The conjugate of eta is -1/eta, and eta²=n eta+1. Thus N(eta)=-1, N(a+b eta)=a²+nab-b². Also gh=n and both N(g)=N(h)=-n.

**Theorem.** The entire unit group of R is ±eta^Z. Among nonzero elements of absolute norm at most n, every associate class has exactly one positive representative in [1,eta). The representatives are precisely:
- all integers j with 1<=j<=floor(sqrt(n));
- g and h (coincident only at n=2).

In particular all nonzero absolute element norms strictly below n are squares, and each is attained only by associates of the corresponding positive integer. The first non-integer associate classes occur exactly at absolute norm n.

Proof: For any nonzero element, change sign and multiply by an integer power of the known unit eta to normalize its real value alpha into [1,eta), uniquely among those powers/signs. Write its conjugate alpha'=±m/alpha, m=|N(alpha)|<=n. The coefficient b=(alpha-alpha')/sqrt(n²+4) is integral. For the positive norm sign, 1-n<=alpha-m/alpha<eta<sqrt(n²+4), giving -1<b<1, so b=0 and alpha is a positive integer. For the negative norm sign, alpha+m/alpha is positive and bounded by the maximum at endpoints 1,eta, by convexity. That maximum is <=max(n+1,eta+n/eta)<2sqrt(n²+4). Thus b=1 and alpha=eta-j with 1<=j<=n-1. Its norm is -[1+j(n-j)], whose magnitude is >=n with equality only j=1 or n-1. Those are g and h. For m=1 only the integer representative 1 occurs, proving that every unit is ±eta^k. Having established the full unit group (not presumed), uniqueness of the normalized representative follows.

Notice that this is about element norms in a fixed quadratic order, not arbitrary ideals of the maximal order, and does not require a class-number assertion.

## 2. An irreducible element reads composite n without becoming prime

For every n>=2, both g,h are irreducible in R. If g=ab with both factors nonunits, |N(a)|, |N(b)| are positive integers between 2 and n-1. The chamber theorem shows that each is associate to a positive integer. Their product would therefore be associate to an integer, whereas the normalized representative g is not an integer. Contradiction. The argument for h is identical.

On the other hand substitution eta=1 proves
 R/(g) = Z/nZ,
because the defining relation eta²-n eta-1 becomes -n. Substitution eta=n-1 likewise gives R/(h)=Z/nZ. Consequently g and h are prime elements iff n itself is prime. For every composite n the same two-site norm polynomial has an explicit irreducible nonprime element, giving a non-UFD quadratic order. This is an exact distinction, not an integer-factorization speedup. For n>=3 the two irreducibles are nonassociate, by the distinct normalized representatives.

There is a further witness for every composite n: choose any rational prime p|n with p²<=n, for example the smallest prime factor. Then p is irreducible in R. A factorization into nonunits would require both absolute factor norms less than p²<=n; they are associates of positive integers by the theorem, contradicting primality of the integer p. Yet p is not prime in R: p divides gh=n but divides neither g nor h, because the eta-coefficient of both is 1. This yields a concrete physical contrast between norm size, divisibility, and irreducibility, in the same arithmetic ring.

## 3. The exact joint split register has a binary defect

The quotient map R/nR -> R/(g) × R/(h), since gh=n, is written in the basis (1,eta) as
 (a,b) -> (a+b,a-b) mod n.
This follows from the two evaluations 1 and n-1=-1 mod n. The integral readout matrix has Smith (1,2). Consequently:
- n odd: a ring isomorphism R/nR ~= (Z/nZ)^2.
- n even: image consists of pairs with matching parity; kernel has precisely two elements (0,0),(n/2,n/2); cokernel Z/2.
The ideals (g),(h) are comaximal iff n odd: R/(g,h) ~= Z/gcd(n,2), since h reduces to 2 mod (g). The parity defect is real even though gh=n exactly, and cannot be repaired by reading the same two residues separately. Adding one marked bit to distinguish the kernel is necessary and sufficient to restore the underlying additive coordinates on the image.

This is a literal two-coordinate saturation law, not an analogy based only on the constant 2. The earlier dyadic graph-carrier parity also came from a signed matching count, but the present obstruction is an integral ring map.

## 4. Corrected continued fraction and memory difference

The continued fraction of g is [n-1; n,n,...], not [n-2; n,n,...]. Indeed g=n-1+1/eta. For n=1 the same relation gives [0;1,1,...]. The claimed constant half-bit loss is likewise false: log_2(g/n)=-1/(n ln2)+O(n^(-2)); it tends to zero.

For k=n-2>=1, m=M_k satisfying m²-km=1 and t the positive root of t³-kt²-t-1=0 obey t>m and
 (t-m)(t+m-k)=1/t.
Both are increasing functions of k since k=m-1/m=t-1/t-1/t². Also t+m-k is increasing for k>=1: each derivative exceeds 1/2 (m>1, t>=phi with 1/t²+2/t³<1). Thus t-m decreases strictly, with exact asymptotic k^-2. This validates the source's memory correction for this transfer family, not for arbitrary tournament adjacency matrices.

## 5. Exact replay

Enumerate a,b in [-2n,2n] for n=2..100, filter by signed norm and exact real interval 1<=a+b eta<eta. An exact comparison of c+d sqrt(D) with 0 uses signs if they agree, and otherwise compares c² and d²D. No floating continued fractions. The check visited 5,454,075 integral coordinate pairs and found exactly the predicted 821 normalized representatives. Separately all 338,349 pairs mod n in the same range gave the asserted kernel and image sizes. Portable replay:

```python
from math import isqrt
def sgn(x): return (x>0)-(x<0)
def s(c,d,D):
    if not c: return sgn(d)
    if not d or sgn(c)==sgn(d): return sgn(c)
    return sgn(c)*sgn(c*c-d*d*D)
for n in range(2,101):
    D=n*n+4
    got=set()
    for a in range(-2*n,2*n+1):
        for b in range(-2*n,2*n+1):
            N=a*a+n*a*b-b*b
            if not 0<abs(N)<=n: continue
            if s(2*a+b*n-2,b,D)<0 or s(2*a+(b-1)*n,b-1,D)>=0: continue
            got.add((a,b))
    assert got=={(j,0) for j in range(1,isqrt(n)+1)}|{(-1,1),(1-n,1)}
    image={( (a+b)%n,(a-b)%n ) for a in range(n) for b in range(n)}
    assert len(image)==n*n//(1 if n%2 else 2)
```

## Archive lenses and forward question

- [Weil's three independent norm-preserving sheet switches](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/weil-zeckendorf-ferrers-three-norm-preserving-sheet-switches.md) keeps a marked split-prime exponent box. The present fixed quadratic order has a simple two-root CRT sheet, with an exact parity collision at the prime 2.
- [Dyadic sandwich Ferrers carry staircase](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/research/hadamard-ferrers-dyadic-sandwich-carry-staircase.md) separates the lattice rank from literal prime-power heights. Here normalizing by the fundamental unit preserves the norm while constraining the physical coefficient b exactly.
- [Berggren three-branch Walsh/Pell synthesis](https://github.com/eliottcassidy2000/math/blob/9b4e1d914b0c90a34822b44105ba7215e0e34c90/07-reflections/berggren-three-branch-walsh-prime-five-factorial-synthesis-codex-20260814.md) distinguishes Pell growth from other branch types. The golden shadow is NOT itself the norm-one or norm-minus-one Pell step; eta=g+1 is the unit step, while g is an irreducible contact of norm n.
- The peer's [reciprocal runner pair-overlap collision](https://github.com/eliottcassidy2000/each-problem/commit/fbb81e0eeb07eb2c54aa2409442d79c2426de1b7) keeps the two reciprocal margins but loses the joint configuration. Our two evaluations have an explicitly computed kernel exactly at even n.

Next: classify the same norm chamber through 2n, then test which new nonsquare norms yield irreducibles not associated to g,h; or relate the exact parity seam to the congruence order's conductor in its maximal order. No conclusion about prime distribution, Fermat prime counts, or a general Collatz descent proof.

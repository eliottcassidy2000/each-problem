# Corpus 21: Gaussian Fermat angle compression, a sharp-height collision certificate and the additive factor box

Passage 21 (lines 9201–9946, sha256 2e8ee5b00c0774d8513b185819455e3651e9e2f0101a16d1f7e5513a5ec86f58) discusses moving tournament diagonals, Gaussian conjugation of the two F5 factors, spherical 3/4/5 and dyadic rotation, and the eighth-wedge Collatz chart. Here the norm is held fixed and the actual DYADIC angle register, rather than scalar norm or quadratic character, is compressed. This is not a proof that all higher Fermat numbers are composite.

## 1. A general chord collision lemma

Let M=2^N, N>=4, F=M²+1. Use all integral Gaussian norm-F addresses z=a+ib, normalized to a odd, a=1 mod4 and b even. They need not be primitive. At q=2^s, 3<=s<=N, record t=b/a modulo q. Assume 2s>=N+4.

**Theorem.** If two distinct such addresses have equal t, then either they are 1+iM and 1-iM (the unavoidable endpoint pair), or the squared scaled chord

    ell=((a'-a)/q)^2+((b'-b)/q)^2

is a nonsquare positive integer satisfying ell<=4M²/q², and its squarefree kernel divides rad(F). In particular gcd(ell,F) is a proper nontrivial factor of F. This extracts a factor from the *short scaled chord of an actual collision*; it does not construct a collision or supply a general factoring speedup.

### Proof of the integral chord

Equal slopes imply a'^2(1+t²)=a²(1+t²) mod q. The factor 1+t² is odd; a'/a is 1 mod4. The roots of x²=1 mod 2^s with this marked sign are 1 and 1+q/2. Therefore a'-a divisible q/2; since t is even, b'-b divisible q. Write initial difference as (q r/2,q u). Equality of exact norms gives

    r a + 2u b + (q/4)(r²+4u²)=0.

Here q/4 even, a odd, b even, so r even. Now write differences (q r',q u). Norm equality divided by 2q gives r'a+u b+(q/2)(r'^2+u²)=0; hence r' even. Thus the true difference is q w with w=(2v,u) integral, and ell=norm(w)>0.

Let D=det(w,(a,b)). Dot product with w is -q ell/2; the plane Gram determinant identity gives exactly

    D²=ell(F-q² ell/4).

The positive norm bound |z'-z|<=2 sqrt(F) gives ell<=4F/q², hence ell<=4M²/q² since 4M²/q² is integer and q>=8. The second factor is odd. Thus v2(ell) is even, and every odd p occurring at odd valuation in ell must divide F: otherwise valuation of the second factor is zero, contradicting the square. This proves the squarefree-kernel claim when ell is nonsquare; ell<F since q>=8, giving proper factor.

If ell=T², T divides D. With H=qT/2 integral, we obtain

    (D/T)²+H²=F.

H<=M (since sqrt(F)<M+1). If 0<H<M, K=|D/T| is odd and >1. Since H and M are divisible by q/2, the identity

    (K-1)(K+1)=M²-H²

has 2-adic valuation >=2s-2. One factor has valuation exactly one, forcing the other >=2^(2s-3)>M+1, impossible as K<=M. If H=M then K=1. Both original addresses are -q w/2 plus or minus a unit vector perpendicular to w/T. Because q/2 and w are integral, that perpendicular unit vector is integral, so w lies on an axis. A horizontal chord would have even real coordinates, excluded. A vertical chord forces a=1 by the mod4 mark and endpoints +/-M. QED.

## 2. Fermat factor-box compression

For F_j, j>=4, set N=2^(j-1) and M=2^N, s=N-floor(j/2), q=2^s. Every rational prime p dividing F_j is 1 mod 2^(j+2): the doubling order is 2^(j+1); since j>=2 we have p=1 mod8, so 2 is a quadratic residue and its order divides (p-1)/2. In particular p>=2^(j+2)+1. But 4M²/q²=4*2^(2floor(j/2))<=2^(j+2), and the height inequality 2s>=N+4 holds for all j>=4. The scaled chord cannot contain any such p. Therefore the slope read modulo q distinguishes ALL normalized Gaussian addresses except the original endpoint pair. The exponent saves floor(j/2) bits compared with the full M modulus. More generally one can choose any q satisfying the height inequality and 4M²/q²<least prime factor(F); F5 with least factor 641 permits q=8192.

To retain each physical toggle, factor the primitive endpoint

    1+iM = product_i pi_i^e_i

into oriented Gaussian primes, normalized individually with odd real part 1 mod4 and even imaginary part. This normalization is multiplicative (even*even is 0 mod4), so no unit correction remains. All full norm-F addresses, including nonprimitive ones, are

    z_k = product_i pi_i^(e_i-k_i) conjugate(pi_i)^k_i,
    0<=k_i<=e_i.

Unique factorization makes these addresses distinct; k=0 and k=e are the conjugate endpoints. For each pi_i define theta_i=arctan(b_i/a_i) in 2Z_2 by its convergent odd-power series (all denominators odd). The power series is an isometry there because the difference formula uses arctan((t-u)/(1+tu)) and all non-leading odd terms have higher valuation. Gaussian multiplication adds these theta angles by the tangent addition identity; these formal series converge in 2Z_2.

The complete additive read is

    theta(z_k) = theta(1+iM) - 2 sum_i k_i theta_i.

Reduction mod q yields zero base angle. It is exactly equivalent to the slope residue because arctan preserves congruence precision. Hence the **rectangular factor-address box is injective modulo q/2** under k -> sum k_i theta_i except for its two opposite corners 0,e, which both map to zero. In particular proper nonempty submultisets of the factor logs cannot have sum zero mod q/2; unlike a bare quadratic character read, repeated-prime choices are also retained. Every prime is 1 mod8 here, hence its normalized imaginary part divisible by four, so all theta_i lie in 4Z_2. Consequently prod_i(e_i+1)-1 <=q/8. This last capacity estimate is weak compared with basic magnitude bounds; the noncollision and physical factor recovery, not the numerical upper bound, are the substance.

For comparison F5=641*6700417 has normalized norm addresses (a,b)=(1,+/-65536),(20449,+/-62264). At q=8192 the slope residues are respectively 0 and 1480,6712 (the latter two sum to zero). Thus the two primitive hypotenuse addresses survive a smaller register, and the two endpoint orientations are the only deliberately unresolved bit. This is not an assertion that the smaller register gives a way to find the alternate spinor.

## 3. Exact replay

All norm-site checks in the following code for generic 2^N with 4<=N<=16 and all allowed s total 594; no non-endpoint collisions were found in this small bank. F5 tested separately at s=11..16. This is a theorem of all actual collisions; a finite census does not replace it.

```python
from math import isqrt,gcd
from itertools import combinations
def reps(M):
    F=M*M+1
    for b in range(-M,M+1,2):
        a=isqrt(F-b*b)
        if a*a+b*b==F and a%2:yield (a if a%4==1 else -a,b)
def check(M,s):
    F=M*M+1;q=1<<s;D={}
    for a,b in reps(M):
        t=b*pow(a,-1,q)%q;D.setdefault(t,[]).append((a,b))
    c=0;g=[]
    for L in D.values():
        for (a,b),(x,y) in combinations(L,2):
            assert (x-a)%(2*q)==0 and (y-b)%q==0
            w=((x-a)//q,(y-b)//q);ell=w[0]**2+w[1]**2
            if {(a,b),(x,y)}=={(1,M),(1,-M)}:continue
            d=gcd(F,ell);assert 1<d<F,(M,q,a,b,x,y,ell,d)
            g.append(d);c+=1
    return sum(map(len,D.values())),len(D),c,g
total=0
for N in range(4,17):
    M=1<<N
    for s in range((N+5)//2,N+1):
        n,k,c,g=check(M,s);total+=n
        if c:print('collision',N,s,g)
print('generic norm-site checks',total)
for s in (11,12,13,14,15,16):
    print('F5',s,check(1<<16,s))
# actual slope read at F5
M=65536;q=8192
for a,b in reps(M):print(a,b,b*pow(a,-1,q)%q)

```

## Cross-archive transport

* [Fermat–Berggren fibers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/fermat_berggren_fibres_moore_20261208/README.md) already identifies singleton primitive fibers with primality and gives the second F5 address. Here the register compresses the full Gaussian factor box rather than assuming primitive reps only.
* [S22 Cayley bridge](https://github.com/eliottcassidy2000/math/commit/619d7526ec4122c565210fccc8ea0752af47d22f): opposite orientations are literally opposite slopes, not merely equal scalar counts.
* [S402 rapidity formal log](https://github.com/eliottcassidy2000/math/commit/5500f1e599a41dd7edb4b19f2cbb11e7910640dc): the present tangent log has a minus in the addition law and is a dyadic isometry; the real hyperbolic law is a distinct coordinate.
* [S96 Gaussian tournament observer](https://github.com/eliottcassidy2000/math/commit/d437a285e2bab0707c4f919720ac48cd44abad49): equal norms alone lose named orientation. We make no claim that the tournament Eulerian evaluations are Fermat primality detectors.
* [Shannon's palindrome Pell classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/789787dc0badca1346fa110405ff85a44b21b85c) uses a different ramified norm seam with exact consecutive factors. Here the square-chord case also ends via consecutive even factors and the retained dyadic height. The peer's scope does not transfer to unrestricted nonpalindromic paths.

Next: can one force an actual collision at a still shorter modulus while keeping the square-chord height inequality? This would produce a factor rather than a merely abstract character alias. Currently there is no forced alternate Gaussian address, so neither the five-Fermat-prime conjecture nor Collatz is solved. Independent audit requested.

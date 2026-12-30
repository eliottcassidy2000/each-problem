# The first exit can break two of the three protected odd-return corridors at once

Use [the joint three-corridor theorem](https://github.com/eliottcassidy2000/each-problem/commit/477beb81dd453839303fb67e7deed6061c0c10c7) with X=2^(33b+1)q, b≥1, q positive odd, x_p=X−p. Write S(w)=oddpart(3w+1), p=1,5,17; J=33b,22b,21b respectively. The protected segment ends at Y=S^J(x_p)=2q3^J−p. Call a=v₂(3Y+1) the exit exponent. It is ≥2, while the negative cycle would want 1.

## Exact same-depth rivals

Each row below supplies a strictly smaller positive odd z=X/2^s−p with S^(J+1)(z)=S^(J+1)(x_p), under its displayed hypothesis. The incoming odd parents differ. This is sufficient, not an exhaustive classification.

    p     a at least   s    L   final L+1 exponents from z
    1          3       1    1   2, a−2
    5          5       1    1   5, a−4
    5          7       3    2   4, 2, a−6
    17        11       7    4   7, 2, 1, 1, a−10

In particular at the larger 5-cycle threshold there are two named competitors.

Proof. Put u=3^(J−L)q, c=(3p−1)/2. The required target is (3^(L+1)u−c)/2^(a−1), an odd integer. Until J−L the rival follows the actual negative-cycle lift: the deleted dyadic depth s is no greater than the total exponent of the omitted L cycle steps (respectively 1,2,3,8), so at least one extra dyadic bit remains through the prefix. The four starting values for the displayed tails, and the intermediate values before the final edge, are

    2u−1  → (3u−1)/2
    4u−7  → (3u−5)/8
    2u−5  → (3u−7)/8 → (9u−13)/32
    4u−55 → (3u−41)/32 → (9u−91)/128 → (27u−145)/256 → (81u−179)/512.

These are affine identities with the indicated denominators from the exponent words. Substitution on the last edge gives the required target. This also certifies the exact intermediate valuations: in a shortcut word 2^D w_end=3^m w_start+C, the first proposed bit must agree with the parity of the start by reduction modulo two. Strip one bit and repeat. The terminal value is odd and every block is one odd bit followed by its prescribed zeros. The two last exponents differ, so the incoming parents cannot coincide. See also [the paired parity-cylinder test](https://github.com/eliottcassidy2000/math/commit/3db6e90ac4a3f326306c5349f7b0cf2535cea2c4).

## Simultaneous first loss of protection

Fix **any** b≥1. In the progression

    q ≡ 25 · 3^(−21b−1) mod 1024

the seven-cycle exit has a≥11. Moreover 3^(33b+1) q ≡ 25·3^(12b) ≡1 mod 4, so the 1-cycle exit has a≥3. Thus both exits have smaller competitors at exactly their own odd-return time, not just at a delayed time.

More than one eighth of this progression inside [Q,2Q), for large Q, still passes **all three** earlier tests through i+floor(log₃(Q)/σ). Indeed in Section 3 of the joint theorem the frequencies of individual cylinders in this progression are at most 3^(−t)+O(1024/Q), since 1024 is a ternary unit. All other estimates are unchanged. The constants are uniform in b. In particular these are new, first failures of the protected-prefix property at the two exits. For fixed b and large Q the allowance exceeds J+1, so no earlier main-path site can have been visited anywhere along either respective rival prefix through J+1. No claim about still longer paths or eventual convergence is needed.

There is a second pairing: when b is odd, q≡7·3^(−22b−1) mod 16 gives the first 5-cycle rival and also the 1-cycle rival. The displayed 17 and 5 sufficient conditions cannot coincide: 25·3^b mod 16 is in {9,11,1,3}, never 7. This does not exclude other exit words.

## Replay

For b=1 and q=1, the 17-cycle row reads 17179869167 and 134217711 arriving at 15322783 after 22 odd returns. The example checks the exit identity, not the asymptotic joint survivor assertion.

~~~python
def odds(x,n):
    s=[x]; g=[]
    for _ in range(n):
        x=3*x+1; r=(x&-x).bit_length()-1
        g.append(r); x>>=r; s.append(x)
    return s,g
for p,A,D,L,j,B in [(1,3,1,1,33,[2]),(5,5,1,1,22,[5]),
                     (5,7,3,2,22,[4,2]),(17,11,7,4,21,[7,2,1,1])]:
    for b in range(1,13):
        J=j*b
        for t in range(100):
            r=1<<(A-1); q=((3*p-1)//2*pow(3,-J-1,r)%r)+t*r
            X=q<<(33*b+1)
            s,a=odds(X-p,J+1); v,h=odds((X>>D)-p,J+1)
            assert a[-1]>=A and h[-(L+1):]==B+[a[-1]-A+1]
            assert s[-1]==v[-1] and s[-2]!=v[-2]
~~~

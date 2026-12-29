# S334: stride-difference clock over prime-power alphabets

Source: [demonstration S334](https://github.com/eliottcassidy2000/math/commit/a888254b88eea91958649a59d592f693e2b32116) uses modulo-256 differences with strides 1,2,4 as reversible preprocessors. Its literal algebra yields a prime-power clock substantially longer than the XOR clock, even on a very short finite tape.

## Theorem
Let p be prime, b>=1, N>s>=1. On (Z/p^b)^N set S to the zero-filled shift by one position, D=I-S^s. Put L=ceil(N/s), k=floor(log_p(L-1)). Then D has order P=p^(b+k). The fraction of inputs of **exact maximal period P** is 1-p^(-(N-s*p^k)). For N<=s the period is one everywhere.

Proof: for 1<=j<=p^a, v_p(binomial(p^a,j))=a-v_p(j). Indeed binomial(p^a,j)=(p^a/j) binomial(p^a-1,j-1), and the second factor is a unit by the digit criterion (all digits of p^a-1 are p-1). In the expansion of D^(p^a), all nonzero shift powers satisfy j<L. At a=b+k all coefficients beyond the identity vanish mod p^b. At a=b+k-1, the coefficient of S^(s*p^k) has exact valuation b-1, and every coefficient of lower shift degree vanishes mod p^b. All surviving nonconstant terms are  p^(b-1) S^(s*p^k) U(S), where U has unit constant coefficient mod p; terms with j>p^a are simply absent. The nilpotent shift makes U invertible. Therefore D^(P/p)-I has kernel determined solely by S^(s*p^k) mod p, of rank N-s*p^k. Exactly p^(-(N-s*p^k)) of all residue vectors lie in that kernel. As the order divides P and the displayed operator is nonzero, the order is P, and every shorter orbit divides P/p. This gives the maximal-period fraction.

For b=8,p=2 and N=64, stride 1 has P=8192 and nonmaximal probability 2^-32; stride 2 has P=4096 and the same nonmaximal probability; stride 4 has P=2048 and again 2^-32. This is an exact contrast with S332's pixel Gray transform of order four: the direction and coefficient ring are both essential. No assertion that repeated transforms improve the compression of arbitrary files.

An immediate orbit-code lower bound for this maximal class: all maximal orbits have P members, so one needs log2 P bits to choose a uniformly random phase in its orbit; the object is still reconstructible only when its phase is supplied or deterministically implied by other data.

## Exact finite replay
Enumerated 72 (b,N,s) cases for p=2, b<=4, 2<=N<=8 and bN<=16, 935124 total named vectors. For each vector evaluated D^(P/2) by actual repeated modulo differences and counted its fixed locus. All counts agree.
```python
from itertools import product
for b in range(1,5):
    q=2**b
    for N in range(2,9):
        if b*N>16: continue
        for s in range(1,N):
            L=(N+s-1)//s
            k=(L-1).bit_length()-1
            P=2**(b+k)
            fixed=0
            for x in product(range(q),repeat=N):
                y=x
                for _ in range(P//2):
                    y=tuple(y[i] if i<s else (y[i]-y[i-s])%q for i in range(N))
                fixed+=x==y
            assert fixed==q**N//2**(N-s*2**k)
```

## Codec scope audit
The demo wraps the shortest of seven transformed zlib payloads, raw bz2 and raw lzma, with nine bytes for a nonempty input (four-byte magic, one-byte mode, four-byte length). It can never beat the best already-included payload by wrapping it; a real win against raw backends requires a transformation saving more than the header. The decoder accepts arbitrary short magic-prefixed input as empty and truncates decompressed output to recorded length, so this is not a strict corruption certificate. The mathematical transform is nevertheless reversible. Score conditioning does not in general halve entropy: under uniform bits it reveals the weight, whose entropy is O(log n), while conditioned pattern entropy is n-O(log n).

## Archive and peer bridges
- [S91n odd-cycle Burnside](https://github.com/eliottcassidy2000/math/commit/5e8fdfd5363869bba6567c09b2caa0463335fa72): counting the fixed locus before the orbit quotient is indispensable; here all smaller orbits are captured by the penultimate power.
- [S22 multiplicative tight-locus orbit](https://github.com/eliottcassidy2000/math/commit/45fc255e84588403cb3048d70e4f84a9e3722b4e): retain the actual acting generator to distinguish a finite phase register from an unmarked set.
- [S320 positive-control audit](https://github.com/eliottcassidy2000/math/commit/c156e67dfccf33b0a1ca83e16773f1514b9ce1ff): the high-order law is checked against a positive maximal-period vector by the nonzero leading shift, not inferred from random period samples.
- Riemann's recent full prime-power factorial-unit carry compiler similarly retains units after extracting valuations. Here the unit polynomial U separates the congruence rank from the scalar valuation; the exact invertibility is why a single shift determines the count.

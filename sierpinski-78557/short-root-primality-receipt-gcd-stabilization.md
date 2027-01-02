# A short root-of-unity primality receipt from the Proth factor-height fence

AI-assisted theorem and exact replay. This turns the existing composite factor-height obstruction into a **verification method** for actual prime witnesses, not a proof that any of the five unresolved multipliers has a prime.

Fix odd noncube k>=3, L=ceil(log2(2k)), n>=400L, N=k*2^n+1. The explicit [third-carry bound](https://github.com/eliottcassidy2000/each-problem/commit/afe6dfaece61ad749c407be504745fec4d56395f) states that if N is composite then 15 v2(p-1)<4n+24L for every prime p|N. Set H=floor((4n+24L-1)/15). Then H<n. Any improved *explicit* height bound may replace H.

## Two exact consequences

1. **Short root receipt.** N is prime iff there exists an integer b, 0<b<N, with b^(2^H)=-1 modulo N. Indeed if composite, any p|N divides b^(2^H)+1 only if ord_p(b)=2^(H+1), forcing v2(p-1)>H, impossible. If prime, its cyclic multiplicative group has order k*2^n and contains an element of order 2^(H+1). In fact for every b we have gcd(N,b^(2^H)+1) in {1,N}; the second possibility certifies primality. No Jacobi condition, auxiliary factoring of k, or trial division is part of the verification. The witness is a single residue and checks in exactly H modular squarings.

2. **Fermat gcd stabilization.** For every integer a, if N is composite, then
```
gcd(N, a^(k*2^H)-1) = gcd(N, a^(k*2^n)-1).
gcd(N, a^(k*2^H)+1) = 1.
```
For each p^j|N the order of a modulo p^j, when a is a unit there, divides p^(j-1)(p-1). Its 2-adic height is <=H. If it divides k*2^n, its odd part divides k and hence it already divides k*2^H. Conversely, H<=n. Nonunits at p contribute to neither gcd. This proves equality including all repeated prime powers. The signed assertion is the first result applied to b=a^k.

The stabilization applies to the *entire* Fermat gcd, not just the first nontrivial factor. In particular if a has Jacobi symbol -1, a full Fermat return with no early return certifies primality (for a prime with Jacobi -1 it necessarily has order of 2-adic height n). An early return for such a is a compositeness certificate. An intermediate gcd immediately factors N; an early gcd of 1 does **not** exclude a composite N. There is no claimed speedup for the usual screening stage when that ambiguity remains.

## A literal shortened certificate

Use k=3, n=2208: L=3, H=593. The witness below was generated with a=11, b=a^(k*2^(n-H-1)) mod N, then verified independently using exactly H repeated modular squarings (no need for the verifier to trust how b was obtained).
```
b=85715345302000790127567869597656212817937165112716251269623211299868114114771831302607758994046816323675887145584166111669305793860890535911426303620864936594779487652198973797784319338582014022300843241962268453585505515506414301922705117724228919077897097651983610921365306212075776447263276863587400162743045768238353038483745997339544949413750728860435327331116914778323369679705313136747839472919348486901531676040500668506830107810993448677660245812843051257736470216713757235204593983521186185005064535249617130247952743447834254215815085076661743094054109510361735534655216502856508304791486775891071820094334344776511583100233482193866158761663113214272437
```
The last residue is exactly N-1. The usual Proth check from a has n-1=2207 squarings after a^k; here the verifier needs only 593, a 73.13% reduction. Witness generation still needs the original long exponentiation and finding a prime is no easier merely from this certificate. This example is not one of the unresolved multipliers. The finite check was:
```python
k,n,b = 3,2208,85715345302000790127567869597656212817937165112716251269623211299868114114771831302607758994046816323675887145584166111669305793860890535911426303620864936594779487652198973797784319338582014022300843241962268453585505515506414301922705117724228919077897097651983610921365306212075776447263276863587400162743045768238353038483745997339544949413750728860435327331116914778323369679705313136747839472919348486901531676040500668506830107810993448677660245812843051257736470216713757235204593983521186185005064535249617130247952743447834254215815085076661743094054109510361735534655216502856508304791486775891071820094334344776511583100233482193866158761663113214272437
N = k*2**n+1
H=(4*n+24*3-1)//15
assert n >= 400*3 and 0 < b < N and H < n
for _ in range(H):
    b=b*b%N
assert b==N-1
```
Independent exact sanity replay over odd k=3..99, n=2..12: use actual maximum prime-factor height H (rather than the n>=400L asymptotic theorem) and skip composite terms with H>n. 390 composite terms, 96 with repeated prime powers; a=0..99; 39000 equalities and signed gcd tests passed. This checks the order-to-gcd transport, not the prior height proof at small n.

For the five unresolved Sierpinski candidates, the result makes future prime certificates smaller; it does not create prime witnesses. The reported 21/83 slope would improve verification to near one quarter of n once its constants are explicit and checked. The original [Fermat landing gcd partition](https://github.com/eliottcassidy2000/each-problem/commit/b9d03167092ae5d55efbd59a122f9a2e448351d8) gives a related all-or-nothing root-of-unity read; the present transfer uses the fixed-k factor height in place of a lower bound for a Fermat cofactor.

# Exact fixed-modulus support and mixing in the unsaturated 19/512 physical fiber

Littlewood chronological pass 118, index 5267 (S228). [Archived unsaturated block proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session228_recursive_constructions_20261108/unsaturated_module/PROOF.md) constructs 2^t distinct strong tournament counts on 7t+2 vertices at one sidecar, with gcd one. Read also the [session overview](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S228.md). Gcd one is much weaker than local distribution; here the local support and joint dependence can be proved for all fixed odd moduli. No prime attainment is claimed.

Use the inherited notation D(e)=D0(t)-sum e_i w_i(t), with independent binary choices, and
    w_i=(8400*512^i*19^(t-1-i)+1460*19^(t-1))/493  (i<t-1),
    w_last=(8400*512^(t-1)+474*19^(t-1))/493.
Each displayed scalar is physically realized and distinct. All assertions below concern this uniform distribution over the literal fiber.

## Theorem
Write odd modulus m=19^k * 5^a * m0 where gcd(m0,95)=1, set g=5 if a>=1 and 1 otherwise, M=5^max(a-1,0)*m0, K=max(1,k). For sufficiently large t the exact support cardinality mod m is
    M*2^k            if k>=1;
    2*M              if k=0,a>=1;
    M                if k=a=0.
Moreover the distribution approaches the uniform law on this (possibly t-dependent) support exponentially in t for every fixed m. When k>=1 the final k choice bits label 2^k distinct residues mod19^k exactly; if a>=1 the final bit also selects one of two classes mod5. Conditioning on those tail choices, the remaining CRT coordinates are asymptotically uniform on their whole compatible coset. In particular the exceptional primes 5 and 19 share the same final bit rather than independent averages.

### Exact period and quantitative threshold
For i<t-1 write w_i=19^(t-1) A_i, with
    R=512/19,  A_i=20+(8400/19) sum_(j=0)^(i-1) R^j.
This follows from telescoping (R-1)=493/19. All interior A_i are in Z[1/19] and divisible by 5 there, and A_i/5=4 mod5. This removes the apparent denominator 493=17*29, so both primes 17 and 29 are **included** in this argument. On modulus M (coprime19), normalize by g: the pair (A_i/g,R^i) evolves as (x,y)->(x+(8400/(19g))*y,R*y). This is a permutation of a finite set, and starts at (20/g,1); its period L is finite, at most M*ord_M(R). Set L=1 if M=1. At every index i divisible by L the normalized weight w_i/g is 19^(t-1)*(20/g), a unit modulo M. Indeed M is odd and if 5|M then g=5.

For t>=K the prefix of length t-K contains at least J=ceil((t-K)/L) of these identical unit weights, independent of the fixed final K choices. Their binary subset sums hit every element modulo M once J>=M-1, so t>=K+(M-1)L suffices, including M=1. Every other free bit contributes a convolution which cannot shrink a full subgroup/coset. The normalized Fourier coefficient of a single such free bit has modulus |cos(pi j/M)| at nontrivial frequency j, after unit permutation of the characters. Thus the conditional total variation distance to uniform on its M-element coset is at most
    (M-1)/2 * cos(pi/M)^J
for M>1, and zero for M=1. This is an elementary convolution bound, uniform in the fixed tail choices and independent of any assumption about primes or integer heights.

### Exceptional supports
For every interior index i, v19(w_i)=t-1-i. For i>=1 this is because the first numerator summand has exactly that valuation and the second has larger valuation; denominator is a 19-unit. At i=0 the simplified formula is w_0=20*19^(t-1). The last w is a 19-unit for t>=2 and for t=1 directly w=18. Thus only the final k bits affect mod19^k when t>=k. Their valuations are 0,1,...,k-1; any two distinct subsets differ at a unique smallest valuation, so the 2^k residues are distinct. For t<k the same reasoning gives exactly 2^t residues. Every interior w is divisible by5, whereas the last w is a 5-unit (its numerator mod5 is 474*19^(t-1), denominator unit); this fixes the mod5 class from the last bit. The prefix normalization by g permits all M residues in the remaining coset as above. CRT now gives the theorem. When k=0,a=0 conditioning on last bit yields uniform on the same full residue group, not two different copies. When k>=1 the uniform conditional supports are disjoint by the 19-register, so the claimed unconditional uniform support law follows.

## Sharpened literal prime obstructions
Use D0=[1050*512^t+(13862*t-2289)*19^(t-1)]/841 from the archive. For t>=2:
    D0 ≡ (-1)^t mod19, w_last ≡ 2*(-1)^t mod19,
so every fiber count is +1 or -1 mod19, never 0. At t=1 the two counts 653,635 also avoid 19, although their residues differ from the t>=2 law.
Modulo 5, for t>=1:
    D0 ≡ (3t-1)*(-1)^t mod5,
    D0-w_last ≡ (3t+2)*(-1)^t mod5.
Hence exactly half the physical counts are divisible by5 when t=1 or2 mod5, and none otherwise. For every fixed finite prime bank avoiding 5 and19, the probability of avoiding every divisor in the bank tends to the product of (1-1/p); this follows from the full CRT uniformity. Adding 5 multiplies that by 1/2 or 1 according to the displayed t phase; adding 19 costs nothing. These are local facts, not a sieve lower bound for prime counts in the whole growing fiber.

## Exact controls
18 fixed composite/prime moduli tested by literal subset-residue DP at the proved sufficient threshold; all exact support sizes agree. Includes 17 (17 residues at t273), 29 (29 at t813), 25 (10 at t17), 125 (50 at t481), 95 (2 at t1), 361 (4 at t2), 551 (58 at t813), 1805 (4 at t2), 9025 (20 at t18). The counts at t much smaller can already attain those sizes; no minimal threshold asserted. Compute weights modulo m by reducing their numerator mod493m then dividing exactly by493. The DP starts at {0}, then replaces support by its union with the translate of itself by each weight; D0 merely translates. No giant integers or graph census needed because the archived all-order scalar formula has a physical proof.

```python
def weight(t,i,m):
    mod=493*m
    c=474 if i==t-1 else 1460
    n=(8400*pow(512,i,mod)*pow(19,t-1-i,mod)+c*pow(19,t-1,mod))%mod
    assert n%493==0
    return n//493
for m,t,want in [(3,5,3),(7,37,7),(17,273,17),(29,813,29),(25,17,10),(125,481,50),(95,1,2),(361,2,4),(551,813,58),(1805,2,4),(9025,18,20)]:
    S={0}
    for i in range(t):S|={(x+weight(t,i,m))%m for x in S}
    assert len(S)==want
```

## Structural dictionary and boundary
S223 two-J prime valuations and the S225 shared-freeze coin mixture concern a different uniform word law. Here the shared bit is the actual final choice in a single physical sidecar fiber; mod19^k nonuniformity survives arbitrarily many earlier bits. S219's primitive-order guards and S227 double-factorial observer both show why denominators or local slot counts must be handled before claiming CRT independence; telescoping removes 17 and29 from *this* obstruction. The collision pairs of S226 demonstrate why the full physical module must be retained, not just gcd or rank. Gauss's S15 correlated freeze mixture is the direct contrasting mechanism: ours has an explicit deterministic tail register and exponentially mixing coprime prefix instead of independent prime divisibility.

Unresolved: can a different unsaturated module change the 19-register while maintaining gcd-one strong sidecars, then glue two complementary registers with an independent absolute-height certificate? Local coverage at all fixed moduli does not establish Chan–Pak or any primality in these exponentially sparse absolute sets.

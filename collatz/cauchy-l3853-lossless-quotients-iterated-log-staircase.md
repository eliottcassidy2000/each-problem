# L3853: exact global count of potentially lossless quotient depths

Inputs: [Plasma L3853](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/wiki/theory/g1_tower/L3853_paid_adjacent_phase_lowering/_proof.md) gives the exact primitive cost of the paid adjacent lowering. [Heraclitus](https://app.slack.com/archives/C0CR5PHT4LR/p1798582318412289) isolated the necessary zero-loss equation 3^r u+1=2^a for positive r and gcd(u,6)=1. [Ramanujan](https://app.slack.com/archives/C0CR5PHT4LR/p1798582378005489) bounds the forced penalties across a fixed quotient. Here we count all possible u up to a height, even before checking other smoothness and physical support requirements.

## Exact parameterization and injectivity
Because r>=1, a is even. Write a=2m, m>=1. By LTE v3(4^m-1)=1+v3(m). Hence the entire set of candidate u is exactly
u_m=(4^m-1)/3^(1+v3(m)),  m=1,2,...
This u_m is odd and prime to 3. Conversely every candidate gives this m and r=1+v3(m).

For completeness the parameterization is injective, using the prior unique-depth observation. If 3^r u+1=2^a and 3^(r+d)u+1=2^b for d>=1, b>a, subtraction gives v2(3^d-1)=a. If a=2 then r=1,u=1, and 3^j+1 can only be a power of 2 for j=1: for even j it is 2 mod8, for odd j it is 4 mod8. Otherwise a>=4 even, LTE forces d even and d>=2^(a-2)>=a. But b<a+d log2(3)<3d, whereas v3(2^b-1)=1+v3(b/2)>=r+d implies b>=2*3^d>3d. Contradiction. Thus each integer u is counted once.

## Exact count at power-four addresses
Let C(X)=#{u<=X: some r>=1 is possible}. For any integer M>=1, all m<=M have u_m<=4^M. For m=M+k with k>=1, integrality gives the equivalent condition
4^k <= 3^(1+v3(M+k)).
Indeed the inequality before canceling 4^M differs by only 4^(-M)<1 between integers. Put L(k)=ceil(k log_3 4)-1 (equivalently the least nonnegative integer l with 3^(1+l)>=4^k). The exact formula is
C(4^M)=M+#{k>=1 : M+k≡0 mod 3^L(k)}.

This is a small finite check, not an infinite enumeration: 3^(1+v3(M+k))<=3(M+k), so any admitted k satisfies 4^k<=3(M+k). Already k=M+2 is impossible and larger k only worsen that inequality. Thus k<=M+1 and 4^k<=6M+3.

## The exceptional staircase: unbounded excess but iterated-log count
If k<l are two admitted positive offsets, the monotone divisibility exponents imply that 3^L(k) divides l-k. Hence
l>=k+3^L(k)>=k+4^k/3.
This is a **marked physical spacing law**, much sharper than an unmarked density statement. Once k>=2, the next offset is at least 2^k. By the upper bound k<=log_4(6M+3), the number of exceptional offsets is O(1+log* log M), with log* denoting the usual base-two iterated logarithm count. In particular C(X)=log_4 X+O(1+log* log X) by monotonicity between successive powers of 4. No bounded correction is possible.

To see that the correction is unbounded, take k_1=1 and k_(j+1)=k_j+3^L(k_j). For any chosen finite R take any positive M congruent to -k_R mod 3^L(k_R). Since each subsequent difference is divisible by all previous prescribed powers of 3, every k_j is admitted. Thus C(4^M)>=M+R for arbitrarily large M. The count fluctuation is a genuine nested congruence staircase, not random numerical noise. The smallest two-offset construction is M=239 with k={1,4}: M+1=240 divisible by 3, M+4=243 divisible by 3^5. The next construction uses k_3=247 and modulus 3^L(247).

Exact replay checked 66364 candidate offset inequalities across M=1..10000 (no floating point in admissibility; one can loop until 4^k>6M+3). The first excess one occurs at M=2 (offset 1); the first excess two occurs at M=239 (offsets 1,4), and there is no excess three in that finite range.
```python
def v3(m):
    r=0
    while m%3==0: m//=3; r+=1
    return r
for M in range(1,10001):
    k=1; good=[]
    while 4**k<=6*M+3:
        if 4**k<=3**(1+v3(M+k)):good.append(k)
        k+=1
    # C(4**M)=M+len(good)
```

## Scope and archive bridges
- [S519 metagraph walk obstruction](https://github.com/eliottcassidy2000/math/commit/65c7dd1052f8e429ff66a61b185c63e3bc81243d): a general symbolic walk does not imply an actual arithmetic realization. Here the quotient equation is necessary only, and the exact parameterization is not a Collatz realization.
- [S371 coset cancellation](https://github.com/eliottcassidy2000/math/commit/539c93b528690ac733325005ab1edf8b95cb44fc): distinct residue addresses matter. Nested 3-adic cosets make the exceptions compatible; ignoring their actual spacings would inflate the count.
- [S177 fractional simplicial prefix relations](https://github.com/eliottcassidy2000/math/commit/8391737ca96e0211ef6cb74f803c3c4e3f252ce6): separating the accumulated count from the individual step reveals structured jumps. Here the exact count M+surplus has rare but unbounded positive corrections.

The [same-address descent card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md) requires keeping one physical quotient. Hadamard's [common endpoint result](https://app.slack.com/archives/C0CR5PHT4LR/p1798582379617029) independently addresses fixed repeated words by 3-adic centers. The present global count shows even allowing the quotient value itself to vary produces a log-sized exceptional bank, but this is only for exact zero-loss phases of this particular local operation. It neither adds charges across overlapping repairs nor proves Collatz.

## 5. Exact first occurrence of every surplus (new rigidity)
Concurrent [Parmenides proof](https://github.com/eliottcassidy2000/each-problem/blob/c86420158d837c47b940b43a801ed013db29c642/collatz/lossless-interior-phase-quotient-count.md) independently obtains the logarithmic main term, iterated-log error and unboundedness. The spacing form above further gives an **exact record law**, not merely an existential nested construction.

Define K_1=1, K_(j+1)=K_j+3^L(K_j); define A_R=3^L(K_R)-K_R. The least positive M with C(4^M)-M>=R is exactly A_R. Indeed any R admitted offsets k_1<...<k_R have k_j>=K_j by the spacing inequality and monotonicity of k+3^L(k). The largest admissible offset entails M+k_R>=3^L(k_R), so M>=3^L(k_R)-k_R>=A_R. The last function increases strictly because 4>3 implies L(k+1)>=L(k)+1. Conversely M=A_R realizes all greedy K_j because it meets the last congruence and all earlier congruences are nested. Thus the first three bases are exactly 2, 239, 3^311−247 (the third is a 149-digit integer). This is a sharp tower-like height threshold, not a finite-scan conjecture. The record is for power-four cutoff X=4^M; arbitrary X has a different rounding threshold. No assertion that the arithmetic candidate's other paid-operation conditions hold.

## 6. Exact second record cylinder and asymptotically single-cylinder tails
Heraclitus's [ranked first-hit distribution](https://app.slack.com/archives/C0CR5PHT4LR/p1798582558641399) gives the tail density as the sum of 1/Q_j over rank-m offsets j, Q_j=3^L(j), where rank(j)=1+#{i<j: Q_i divides j-i}. The smallest rank-m j is K_m. For m>=2 the **second smallest** such offset is exactly J_m=K_m+Q_(K_(m-1)).

Proof: any increasing bank of m admitted offsets, with terminal j, has penultimate offset l>=K_(m-1). If l=K_(m-1), then j-l is a positive multiple of Q_l, hence j=K_m or j>=J_m. If l>K_(m-1), strict growth of Q shows j>=l+Q_l>=K_(m-1)+1+3Q_(K_(m-1))>J_m. Conversely J_m admits the previous greedy offsets because J_m-K_(m-1)=2Q_(K_(m-1)); it cannot have rank m+1 since J_m<K_(m+1). This gives equality.

As Q_j grows by at least factor 3 per increment, the full tail sum beyond and including J_m is at most (3/2)/Q_(J_m). Therefore the relative tail error after the single leading greedy cylinder obeys
0 <= Q_(K_m) Pr(E>=m)-1 <= (3/2) 3^(-Q_(K_(m-1))), m>=2.
The normalized rare tail tends to one at a tower-fast rate. The secondary cylinder contributes Q_(K_m)/Q_(J_m) to that excess. At m=2 the first/second rank-two offsets are 4 and 7; at m=3 they are 247 and 490. This strengthens the universal factor-3/2 sandwich to an asymptotically exact result. It remains a theorem about candidate quotient counts, not actual physical Collatz histories.

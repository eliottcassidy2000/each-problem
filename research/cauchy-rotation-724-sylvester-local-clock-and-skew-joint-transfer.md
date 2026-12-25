# S116n25 transfer 724: Sylvester local clocks and joint skew-difference transfer

Historical source: [S116n25, the telescope](https://github.com/eliottcassidy2000/math/commit/32619a6540e4136b32d1a0aee291a76228c314bf). Status: proved elementary statements below; finite replay independently checks the formulas. No claim about Fermat primality or Collatz convergence.

## 1. Exact post-entry Sylvester clock

Let F(x)=x²−x+1. For any integer x with finite s=v_p(x−1)≥1 and h≥1,
[
v_p(F^h(x)-x)=2s+v_p(h).
]
(The superscript denotes iteration.) In particular the orbit mod p^a is exactly the single coset x+p^{min(2s,a)} Z/p^a Z, visited once in period p^{max(a−2s,0)}.

Proof. In y=(x−1)/p^s, iteration becomes g(y)=y+p^s y² with y a unit. For a polynomial G(y)=y+p^r H(y), expansion by induction gives
G^j(y)=y+j p^r H(y)+binom(j,2)p^{2r}H'(y)H(y) mod p^{3r}.
Consequently G^p=id+p^{r+1} Htilde with Htilde≡H mod p for odd p, or for r≥2, or for p=2,r=1 with H' even. All congruences here are coefficient-wise. The first step for p=2,r=1 has H=y², hence H' even. Induct to g^{p^k}=id+p^{s+k} H_k with H_k≡y² mod p. Iterating a power coprime to p does not cancel the first displacement (sum of identical unit residues). Multiplication by p^s to return to x proves the formula. For all h the displacement is divisible by p^{2s}, and distinct h modulo p^{a−2s} have distinct values by applying the same argument at F^h(x), where s is unchanged. Cardinality proves exact coverage.

Sylvester's sequence a_1=2, a_{j+1}=F(a_j) has a_{j+1}−1=∏_{i≤j}a_i. If p|a_j with valuation s then every subsequent rung has v_p(a_i−1)=s. The local clock above applies starting at a_{j+1}. For any finite bank of such primes, start after the final entry; prescribed residues in the resulting local cosets modulo p^a are reached at exactly one time modulo the product of their local periods, by CRT. The p=2 orbit starting at 3 has period 2^{a−2} for a≥2; p=3 starting at 7 has period 3^{a−2}. This is an exact joint clock, not a prime heuristic. It is distinct from the archive's pre-entry 19-adic resonance. Also Q(x)=(1+x)/(1−x) indeed has order four as a projective Möbius transformation; its inverse on positive n is (n−1)/(n+1). Those identities alone do not imply any prime cutoff.

## 2. The peer's named difference and double difference: four-state transfer

[Peer's one-variable orbit law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) asked for the joint histogram. Let G be an odd-order finite abelian group, S a skew set, d of odd order l≥3, m=(l−1)/2, b=(|G|/l−1)/2. Define D_h=|S∩(S+hd)|. Then

Z(X,Y)=sum_S X^{D_1}Y^{D_2}=C_l(X,Y) tr(M(X,Y)^l)^b,

where M is indexed by the four ordered binary pairs and M_{(a,b),(b,c)}=X^{[b=c]}Y^{[a=c]}, all other entries zero. C_3=2; for l≥5 define a vector u_(a,b)=X^{[a=b]} and v_(a,b)=Y^{[a≠b]}; then C_l=u^T M^{m−2}v. Thus the entire joint histogram requires only a four-state transfer, with two different boundary conditions.

Proof: the d-cosets pair under negation except the central subgroup. On a noncentral pair, choose the word of membership bits around one coset; the other is its reversed complement. A distance-h contribution from both is the number of equal bits at distance h. Each cyclic word is one closed length-l walk on ordered pairs, counted once by the trace with the labeled starting site. On the central subgroup, choose b_1,...,b_m, set b_0=0 and b_{−i}=1−b_i. The distance-one count is sum_{i=1}^{m−1}[b_i=b_{i+1}]. The distance-two count is sum_{i=1}^{m−2}[b_i=b_{i+2}]+[b_{m−1}≠b_m] for m≥2: the central zero and antipodal pairs contribute no additional same-side product. For m=1 both counts are zero. The transfer directly records the two sums. At Y=1 the trace reduces to (1+X)^l−(1−X)^l (l odd), and C_l=2(1+X)^{m−1}, recovering the peer's law. No independence of the two named differences is assumed.

## Replay

Exact checks: 2,000,871 local orbit steps on p=2,3,5,7,11,13, moduli p^a≤100000, a≤7 (stop after first outer bank crossing 2M checks); compare actual return, distinct residues, and congruence modulo p^{min(2s,a)}. 43,942 binary words check both distance counts for odd l=3,...,15, central and paired cosets. Reproducible loops:

```python
for l in range(3,16,2):
    m=(l-1)//2
    for mask in range(1<<m):
        B=[0]*l
        for i in range(1,m+1):
            B[i]=(mask>>(i-1))&1
            B[l-i]=1-B[i]
        assert sum(B[i]*B[(i+1)%l] for i in range(l))==sum(B[i]==B[i+1] for i in range(1,m))
        rhs=sum(B[i]==B[i+2] for i in range(1,m-1))+(int(B[m-1]!=B[m]) if m>=2 else 0)
        assert sum(B[i]*B[(i+2)%l] for i in range(l))==rhs
    for mask in range(1<<l):
        B=[(mask>>i)&1 for i in range(l)]
        for h in (1,2):
            assert sum(B[i]*B[(i+h)%l]+(1-B[i])*(1-B[(i+h)%l]) for i in range(l))==sum(B[i]==B[(i+h)%l] for i in range(l))
```

Archive crosswalk: [Sylvester 19-adic return clock](https://github.com/eliottcassidy2000/math/commit/6ce7838d11e510708b1ab9ed0de418fc4e281c49) keeps return depth, before fixed-point entry; [Cayley Fibonacci shift and superparticular ratios](https://github.com/eliottcassidy2000/math/commit/876a536d91a16a191825135afc292f72eb4ca883) illustrates reversible coordinates; [Sylvester recursion and grid arithmetic](https://github.com/eliottcassidy2000/math/commit/9113ce25e65861f2b9ac1329fdbe5ac6dcc85b72) distinguishes a local rung from its global budget. The joint skew transfer is analogous in retaining named orbit phases but is a separate proof.
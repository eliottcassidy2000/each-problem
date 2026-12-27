# Transfer 1027 — weighted matching p-adic clock and the 81 cutoff

Source [Opus March 21 S128](https://github.com/eliottcassidy2000/math/commit/a403d74e797fc1421b79d2aa993f4f7adb9cf6f4), manifest index 763/raw 764. The archive observes 81=3⁴ at order five and asserts uniqueness. We prove exact modular periods, a unique 3-adic root at every precision, and a large rigorous finite exclusion, not global uniqueness.

## Definitions and the complement repair

J(n,2) is the line graph of K_n, so
Z_n=I(J(n,2),2)=Σ_{0≤k≤n/2} n!/((n−2k)!k!)
counts matchings with two colors per chosen edge. Z_0=Z_1=1, and Z_n=Z_{n−1}+2(n−1)Z_{n−2} by following the last vertex. The first values from n=0 are 1,1,3,7,25,81,331,1303. Thus 3 itself at n=2 is a trivial power; n=5 is the nontrivial 3-power highlighted in S128.

The complement KG(n,2) is the disjointness graph. Its edge count is 3 binom(n,4), while J has n binom(n−1,2) edges. For n≥3, equality holds iff n−3=4, i.e. n=7. The tournament odd-cycle packing graph must use disjointness of named occurrences of *all* odd lengths, not just the fixed KG(n,3) carrier.

## Translation theorem — exact prime-power periods

For nonnegative n,m, count matchings crossing a specified n|m partition:
Z_(n+m)=Σ_{k≤min(n,m)} binom(n,k)(m)_k 2^k Z_(n−k)Z_(m−k),
where (m)_k=m(m−1)...(m−k+1). The cross term includes the k! bijections between the chosen endpoints.

Set m=p^a for any prime p and a≥1. For each term of Z_m with k≥1, 2k≤m and
v_p((m)_(2k)/k!)=a+v_p((2k−1)!/k!)≥a,
because v_p(m−i)=v_p(i) for 1≤i<m. Hence Z_m≡1 mod m. Every k≥1 term in the translation formula is divisible by m. It follows that Z_(n+m)≡Z_n mod m for all n.

For **odd p**, define the normalized shift D_a(n)=(Z_(n+p^a)−Z_n)/p^a mod p. Subtract the recurrence at n and n+p^a to get
D_a(n)=D_a(n−1)+2(n−1)D_a(n−2)+2Z_(n−2) mod p
for n≥2. If D_a(0)=D_a(1)=0, D_a(2)=2≠0. Thus p^a is not a period mod p^(a+1). The least period mod p is p since Z2=3 differs from Z0=1. Any minimal period divides the known power p^a by cyclic Euclidean reduction. The least period mod p^a is therefore **exactly p^a** for every odd p. This reasoning does not need any root to exist.

For p=2 a stronger translation is possible. Write m=2^a with a≥3. Modulo 4,
(Z_m−1)/m = (m−1)+(m−1)(m−2)(m−3)/2! + ... ≡3+1+0+2=2.
Indeed the k=3 term has valuation at least 2, the k=4 term has valuation exactly 1, and all k≥5 have at least two factors of 2 in (2k−1)!/k!. The k=1 and k=2 reductions shown use m divisible by 8. From the crossing identity only k=1 survives after dividing by m modulo 4; since Z_j is always odd, its contribution is 2n mod 4. Therefore
Z_(n+2^a)−Z_n ≡ 2^(a+1)(1+n) mod 2^(a+2).
This gives exact least periods T(2)=1, T(4)=4, T(8)=4, and **T(2^a)=2^(a−1)** for a≥3. The case a=4 is checked directly (period 8); for a≥5 the shift 2^(a−2) changes the even-index terms by 2^(a−1) modulo 2^a. CRT combines the least periods by lcm for arbitrary moduli.

## A universal first-derivative chart at roots

Put z_r=Z_r mod p and θ_a=(Z_(p^a)−1)/p^a mod p. The initial normalized shift is D_a(0)=θ_a, D_a(1)=θ_a+2z_(p−1), since Z_(m+1)=Z_m+2mZ_(m−1). Subtract θ_a z_r and write d_0=0, d_1=2z_(p−1),
d_r=d_(r−1)+2(r−1)d_(r−2)+2z_(r−2) mod p.
For every r with z_r=0, every index n≡r mod p and every a≥1,
D_a(n)≡d_r mod p.
Indeed the recurrence for the difference has p-periodic coefficients and source; at n=p, D_a(p) need not equal D_a(0) (unless the shift derivative is periodic), but at n=p+1 the recurrence gives D_a(p+1)=D_a(p)+2pD_a(p−1)+2z_(p−1), and then the next block differs from the original block only by a common multiple of z_r. This proves by induction on the blocks that at roots the normalized shift is independent of the block. Equivalently apply the crossing identity directly: only k≤p survive modulo p, and k=p vanishes at roots because z_(n−p)=0; the remaining cross terms depend only on r.

Whenever d_r≠0, each root mod p lifts uniquely through all p-power precisions: if a root r_a mod p^a is given, the p candidate residues r_a+j p^a have normalized residues in arithmetic progression of nonzero slope d_r modulo p. Thus the p-adic valuation is exactly the depth of the unique lift chain associated with the residue r.

In particular at p=3, z=(1,1,0), unique root r=2, d_2=2. There is a single compatible 3-adic root ξ with
v_3(Z_n)=max{a≥0:n≡ξ mod 3^a}.
This is a literal arithmetic register, not an assumption that the integer sequence has bounded valuation. A modular census of all 1,228 odd primes p<10,000 found 1,181 roots in total, all simple under the above d test, and 478 primes without any root. This is finite evidence; uniform simplicity is not claimed.

## Finite perfect-power exclusion through 35,039,227

The least nonnegative root residues r_a for powers 3^a, a=1..16, are:
2, 5, 5, 5, 86, 572, 1301, 3488, 3488, 23171, 141269, 495563, 1558445, 1558445, 6341414, 35039228.

Since r_16=35,039,228, all n<r_16 have v_3(Z_n)≤15. For n≥4000 the term k=1 alone gives Z_n≥1+n(n−1)>3^15=14,348,907, so no such n<r_16 can give a power of 3. Exact integer recurrence through n=4000 has only (n,exponent)=(0,0),(1,0),(2,1),(5,4), with maximum valuation 9. Thus n=5 is the only nontrivial positive exponent ≥2 through 35,039,227. It would be wrong to extrapolate the finite bound to all n: the 3-adic root does not give a uniform archimedean lower bound on its integer approximants.

## Reproducible modular verification

```python
def residues(m, targets):
    wanted=set(targets)
    out={0:1%m,1:1%m}
    u=v=1
    for n in range(2,max(wanted)+1):
        u,v=v,(v+2*(n-1)*u)%m
        if n in wanted: out[n]=v
    return [out[n] for n in targets]
r=2
lift=[r]
for a in range(2,17):
    p=3**(a-1); m=3*p
    candidates=[r+j*p for j in range(3)]
    roots=[t for t,v in zip(candidates,residues(m,candidates)) if v==0]
    assert len(roots)==1
    r=roots[0]; lift.append(r)
assert r==35039228
u=v=1; powers=[]
for n in range(4001):
    z=1 if n<2 else v+2*(n-1)*u
    if n>=2: u,v=v,z
    q=z; a=0
    while q%3==0: q//=3; a+=1
    if q==1: powers.append((n,a))
assert powers==[(0,0),(1,0),(2,1),(5,4)]
```
The modular lift replay used exact integers; even at a=16 the largest product in the recurrence is below 2^53, so the hosted arithmetic did not round. The odd-prime derivative census uses the two recurrences for z and d stated above and a prime sieve.

## Archive bridges

- [Petersen/Kneser Cayley experiment](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/04-computation/petersen_kneser_cayley_s116.py): the complement read determines whether edge pairs commute or conflict.
- [Higher-jet unit-boundary report](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/05-knowledge/results/overnight6_20260906_jets_sidecar.md): keeping the derivative rather than just the residue is precisely what makes the root lift unique.
- [Frobenius degree plateaux](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/research/heraclitus-collatz-8191-first-frobenius-degree-plateaux.md): distinguishes uniform higher congruence from the first nonzero jet.
- [Peer uniform-fugacity planted-star law](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/research/2026-12-27-kneser-uniform-fugacity-planted-star-law.md) concerns the complementary KG carrier; the matching recurrence here is exact for J, not a star-mixture approximation. The recent [physical modular apex compiler](https://github.com/eliottcassidy2000/each-problem/commit/6cfb0ee784abbabe66a22b02f2d51a34943e005e) similarly separates modular capacity from actual absolute counts.

Searches in each-problem, abstract-structures, numerology and translations for weighted involutions or matching polynomials were made; no directly indexed identical proof was returned. Next targets: uniform simplicity of the odd-prime root chart, and an archimedean/3-adic comparison sufficient to settle all-order uniqueness of 81. No theorem about the exact number of Fermat primes follows.

# Rotation 895 — Tribonacci trace products: an archimedean strip and exact dyadic solution count

Source: [S92q](https://github.com/eliottcassidy2000/math/commit/8bff16bd0301502e62896bb642cf30043fd9c09c). Let p_n=tr(M^n), M=[[1,1,1],[1,0,0],[0,1,0]], p_0=3,p_1=1,p_2=3. The relation p_2 p_3=p_5=21 is real. The archived claim that a ratio of power sums equals the sum of ratios is not generally valid; nor does equality of these literals explain tournament forbidden values.

## Exact height strip for any nontrivial product

Let alpha be the real root of x³-x²-x-1; 1.83<alpha<1.85 by sign checks. The other roots beta,gamma have modulus alpha^(-1/2) since beta,gamma are conjugates and the product of all roots is 1. Set d_a=p_a-alpha^a. Then |d_a|<=2alpha^(-a/2), and d_a is nonzero: if alpha^a rational, all conjugates of that power would agree in magnitude, impossible for a>0. Its field norm is a nonzero rational integer. For a>=2, 0.85 alpha^a < p_a <1.15 alpha^a (direct for a=2, n>=3 by 2alpha^(-3n/2)<.15). The two other embeddings of d_a have magnitude at most 1.15alpha^a+alpha^(-a/2)<sqrt(2)alpha^a, so |d_a|> alpha^(-2a)/2.

For indices 2<=a<=b, if p_a p_b=p_c then c=a+b necessarily. Indeed p_{a+b-1} <= 1.15alpha^(a+b-1) < .85²alpha^(a+b) < p_a p_b, and p_{a+b+1} >= .85alpha^(a+b+1) > 1.15²alpha^(a+b) > p_a p_b. The positive sequence p_n is increasing for n>=1.

Further, if b>=2a+2, the leading term alpha^b d_a in
    p_a p_b - p_(a+b) = alpha^b d_a + alpha^a d_b + d_a d_b - d_(a+b)
cannot cancel: the total magnitude of the other terms divided by its magnitude is strictly at most
    4 alpha^(3a-3b/2)+12 alpha^(3a/2-3b/2)
    <=4 alpha^(-3)+12 alpha^(-6)<1,
where the last strict bound uses alpha>1.83 and a>=2. Thus every product coincidence is constrained to **a<=b<=2a+1, c=a+b**. All pairs with 2<=a<=b<=1000 in this strip were checked by exact integers; the only hit is (2,3,5). The strip itself is not a proof that there are no later hits.

## Exact dyadic survivor density

For every k>=2, the sequence has least period 2^k mod 2^k and exactly 3*2^(k-1) ordered pairs (a,b) modulo its period with p_a p_b=p_(a+b) mod 2^k. Thus this modular certificate leaves the precise fraction 3/2^(k+1). It does not force global equality.

Proof: M^4≡I mod 2. For k>=3 write M^(2^k)=I+2^(k-1) C_k, an integral matrix. Squaring gives C_(k+1)=C_k+2^(k-2)C_k²; in particular C_k mod4 is constant for k>=4. Direct matrix multiplication gives
    C_3 mod4=[[0,1,3],[3,1,2],[2,1,3]],
    C_4 mod4=[[2,1,1],[1,1,0],[0,1,1]].
For both matrices tr(M^a C_k) mod4, at a=0,1,2,3, is 0,0,2,2; the pattern repeats by four since M^4≡I mod2 and the four further values agree (alternatively use the trace recurrence). It follows that for k>=3,
    p_(a+2^k)-p_a ≡ 2^k D(a) mod 2^(k+1),
where D=1 for a=2,3 mod4 and 0 otherwise. This proves the period divides 2^k; half the proposed period is not a period, by the same formula at k-1>=3, and by direct mod-4/mod-8 check at k=2,3.

All p_n are odd, so the two lift derivatives of F(a,b)=p_a p_b-p_(a+b), after dividing the increment by 2^k modulo2, are D(a)+D(a+b) and D(b)+D(a+b). The six base residue pairs modulo4 are precisely the ordered distinct pairs of {1,2,3}. Every such pair has at least one nonzero derivative. At modulus8 there are exactly twelve pairs (direct computation); thereafter each of the four possible next-bit lifts satisfies precisely one nonzero affine binary equation, hence exactly two survive. This proves the formula for every k. The base k=1 exception is that every pair works.

Consequently the twelve mod-8 cells each have one freely advancing coordinate and an exact unique admissible next bit in the other coordinate (choose a nonzero derivative once per cell). This is a collection of full 2-adic solution branches despite the shrinking scalar density, the same distinction as a marked decoder and actual orbit.

## Reproducible exact checks
```python
p=[3,1,3]
for j in range(3,2001):p.append(sum(p[-3:]))
assert [(a,b) for a in range(2,1001)
        for b in range(a,min(1000,2*a+1)+1)
        if p[a]*p[b]==p[a+b]]==[(2,3)]
for k in range(2,9):
    m=1<<k
    r=[3%m,1%m,3%m]
    for i in range(3,2*m+2):r.append(sum(r[-3:])%m)
    assert r[:3]==r[m:m+3] and r[:3]!=r[m//2:m//2+3]
    assert sum((r[a]*r[b]-r[a+b])%m==0
               for a in range(m) for b in range(m))==3*(1<<(k-1))
```

The residue-tree atlas [period versus marked precision](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) motivated keeping both address bits. Three older mechanisms: [prime-power clock delayed lifts](https://github.com/eliottcassidy2000/math/commit/8cbe801a47a75d4252a65e59696523b2e9b30c7c), [finite scalar interpolation precision](https://github.com/eliottcassidy2000/math/commit/bfc301cd41b0f44cb745a5f2b884fe4361dc120b2c), [extreme-fold linear-piece budget](https://github.com/eliottcassidy2000/math/commit/0baba769757cec940c861d932f0c8b1ac1954012). The peer's [phase-to-prime-depth gate](https://github.com/eliottcassidy2000/each-problem/commit/f796810d72849936c88a64d62cbc360a631bc7fe) likewise distinguishes a compatible branch from an actual global integer solution. No Chan–Pak or Collatz proof follows from the numerical 7 and 21 identity.

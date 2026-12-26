# Weighted k-nacci: complete local trace clock and exceptional Smith factor at primes dividing the alphabet

Archive cycle pass 781/5413 (index 517/raw 518), [Opus S90au closeout](https://github.com/eliottcassidy2000/math/commit/43efc4bcf08dead8f1332b1e450757c3c7b9dd83). The correct universal-zone theorem extends beyond binary, and all higher powers of a given prime dividing the alphabet have an exact clock. The scalar return and the integral trace-lattice defect need not have the same size.

For q≥2 and k≥2 let M have top row q−1 everywhere, subdiagonal 1, and zero elsewhere. Set f(X)=X^k−(q−1)(X^(k−1)+…+1), h=k+1, t_n=Tr(M^n). At p|q write e=v_p(q), b=v_p(h), r=min(e,b), and a≥1 is the modulus exponent.

**Theorem 1 (two clocks).**

* M has exact order h·p^max(0,a−e) modulo p^a.
* The scalar sequence t_n (n≥0) has exact period 1 at a≤r, and h·p^max(0,a−e−r) at a>r.

Thus the trace sees r fewer prime-adic time digits once the precision is sufficiently large; e.g. q=4,k=3 has two hidden binary digits rather than just one. When q=2 this specializes to the [binary clock theorem](https://github.com/eliottcassidy2000/each-problem/commit/7af2d71fdd4cab920b82a82978d12ffb829810ce).

**Theorem 2 (integral precision cost).** The p-primary Smith exponents of the trace matrix G=(t_(i+j))_(0≤i,j<k) are:

* all zero if r=0;
* 0 followed by k−1 copies of r if e≠b and r>0;
* if e=b=r>0, one zero, k−2 copies of r, and one exponent
  
  D=2r+v_p(f(u))−v_p(f(1)), with u=qk/h.

Here u is a p-adic unit in the equal-valuation case. Sort the listed exponents if necessary. The extra exponent is a real effect: q=4,k=3,p=2 gives (0,2,3); q=3,k=5,p=3 gives (0,1,1,1,3). An observation of the cycle alone thus cannot recover the full algebra's precision cost. The congruence kernel of the k-trace bank over Z/p^a has size p raised to the sum of min(a,s) over these exponents s.

## Proof of the clocks

Newton's identities give t_n=q^n−1 for 1≤n≤k. Equivalently the companion is the transfer for cyclic indexed q-symbol words avoiding k consecutive zero symbols; q−1 choices reset the zero-run length. The characteristic identity is

(X−1)f(X)=X^h−qX^k+q−1,

so M^h=I+qA, A=M^k−I. Mod p the minimal polynomial is (X^h−1)/(X−1), and X has order exactly h (a proper divisor of h is smaller than k). A is nonzero mod p.

For odd p, or p=2,e≥2, the normalized difference (M^(h p^s)−I)/p^(e+s) is congruent to (q/p^e)A mod p, by the binomial expansion at each p-power. For p=2,e=1 the first square reduces instead to A+A²=M^(2k)−M^k mod 2, which is again nonzero because M^k is a unit not equal to I. All later normalized differences reduce to that same expression. An exponent multiplier prime to p preserves the first nonzero layer. This proves the matrix order.

Modulo p^r every trace is −1 (if r=0 the congruence is vacuous): this holds for t_0=k, t_1,…,t_k and is preserved by the weighted recurrence because q−1≡−1 and k≡−1. In particular Tr(M^n A^j)≡0 mod p^r for every j≥1 by the binomial identity for A. The shift h is a trace period mod p^(e+r), since its difference is exactly q·Tr(M^n A).

At precision r+1, the length-h trace pattern is constant −1 except possibly at positions 0 and 1, whose differences from −1 are h and q respectively. At least one is nonzero modulo p^(r+1). This pattern has exact period h: a proper period cannot preserve a singleton or a pair of adjacent sites on a cycle of length h≥3. Thus the minimum valuation of t_(n−1)−t_n is r, with negative subscripts interpreted through the matrix's p-adic inverse (or by reducing modulo the period at precision r+1).

The normalized p-power return differences above are polynomials in A of zero constant term. Their congruences modulo p differ from (q/p^e)A or, in the exceptional binary squaring case, A+A² by p times a polynomial in A with zero constant term. Every such error term has trace pairing divisible by p^(r+1). The principal term has minimum trace-pairing valuation exactly r: A shifts by −1 at level r+1, while A+A²≡M^(2k)−M^k shifts the same consecutive difference one slot. In detail when p=2,e=1 the congruence of polynomials is Q A+Q² A² ≡ A+A², Q odd, so this argument applies without a denominator loss. Hence h·p^s is a trace period precisely through modulus p^(e+s+r), and not at the next precision. Any multiple of h with the same p-valuation behaves identically (prime-to-p power preserves the leading polynomial), while a>r already forces h to divide the period. This establishes both bounds of Theorem 1.

## Proof of the Smith list

Work in R=Z_p[x]/f, using its monogenic power basis. The polynomial is separable in characteristic zero: the derivative of (x−1)f(x) has its only nonzero critical point at u=qk/h>1; the augmented polynomial decreases strictly between x=1 and u, so u is not a root. No zero root exists.

Let λ read the coefficient of x^(k−1) in the representative of degree<k. Its multiplication pairing is unimodular (reverse the basis order to see the triangular matrix with diagonal ones). By Lagrange interpolation at the roots, λ(g)=Σ g(α)/f'(α). Therefore ordinary trace pairing is λ(f' times -), and its Smith exponents are those of multiplication by f'(x).

If p∤h, f mod p is squarefree, giving all zero. Otherwise r>0 and the trace matrix has mod-p rank one, since all t_n≡−1. Its cokernel has exactly k−1 nontrivial cyclic factors.

Differentiating the augmented polynomial gives

(x−1)f'(x)=x^(k−1)(h x−qk).

The matrix x−1 has Smith factors 1^(k−1),p^v with v=v_p(f(1)) (substitution x=1 identifies the quotient). Multiplication by x^(k−1) is a unit.

If e≠b, after dividing h x−qk by p^r its reduction is either a nonzero scalar or nonzero scalar times x, hence a unit. Then v=r. Multiplication by (x−1)f' has cokernel (C_(p^r))^k; quotienting by its cyclic submodule of order p^r gives (C_(p^r))^(k−1).

If e=b=r, h x−qk=p^r(h/p^r)(x−u). Multiplication by x−u has cokernel Z_p/(f(u)), by evaluation. Thus the product cokernel has exponents r repeated k−1 times and r+c once, c=v_p(f(u)). The cokernel of f' is its quotient by a cyclic subgroup of order p^v (multiply by f' to identify the intervening ideal quotient with R/(x−1)). In the uniform block of k−1 factors an automorphism concentrates the cyclic generator in one coordinate, leaving k−2 untouched factors of order p^r. The remaining two-factor quotient must have exactly one nontrivial factor because the trace mod p has rank one. Its order is p^(2r+c−v). This proves the list.

For rational u compute c exactly by evaluating f(qk/h) after clearing the p-unit denominator h/p^r. In the unequal case the same argument does not depend on the size of the real Perron root.

## Exact replay

3,080 period tests (p=2,3,5,7; p|q≤60; k=2…12; a=1…4) independently checked the minimal period of the recurrence. A further 324 full local Smith eliminations checked the formula for p|q≤24, k=2…13, using a modulus p^40, pivoting on minimum valuation and eliminating columns with unit inverses. Replay below uses exact integers only.

```python
def vp(x,p):
    if x==0: return 1000000
    v=0
    while x%p==0: v+=1; x//=p
    return v
def ts(q,k,N,m=None):
    t=[k]
    for n in range(1,N+1):
        x=q**n-1 if n<=k else (q-1)*sum(t[n-k:n])
        t.append(x if m is None else x%m)
    if m is not None: t[0]%=m
    return t
for p in (2,3,5,7):
    for q in range(p,61,p):
        for k in range(2,13):
            h=k+1; e=vp(q,p); r=min(e,vp(h,p))
            for a in range(1,5):
                N=h*p**max(0,a-e); t=ts(q,k,N+k,p**a)
                P=next(d for d in range(1,N+1) if N%d==0 and t[:k]==t[d:d+k])
                assert P==(1 if a<=r else h*p**max(0,a-e-r))
def smith(A,p):
    m=p**40; n=len(A); A=[[v%m for v in row] for row in A]; out=[]
    for i in range(n):
        v,j,l=min((vp(A[j][l],p),j,l) for j in range(i,n) for l in range(i,n))
        assert v<40
        out.append(v); A[i],A[j]=A[j],A[i]
        for row in A: row[i],row[l]=row[l],row[i]
        g=p**v; inv=pow(A[i][i]//g,-1,m)
        for z in range(i,n): A[i][z]=A[i][z]*inv%m
        for j in range(i+1,n):
            c=A[j][i]//g
            for z in range(i,n): A[j][z]=(A[j][z]-c*A[i][z])%m
    return out
for p in (2,3,5,7):
    for q in range(p,25,p):
        for k in range(2,14):
            h=k+1; e=vp(q,p); b=vp(h,p); r=min(e,b)
            S=[0]+[r]*(k-1)
            if e==b and r:
                x=q*k//p**r; y=h//p**r
                fn=x**k-(q-1)*sum(x**j*y**(k-j) for j in range(k))
                S[-1]=2*r+vp(fn,p)-vp(h-q*k,p)
            t=ts(q,k,2*k-2)
            assert smith([[t[i+j] for j in range(k)] for i in range(k)],p)==sorted(S)
```

## Synthesis and source boundaries

The closeout's trace formula, real Cayley identity, and ghost series [2]−[1] are genuine. The [prime-power projective Cayley classification](https://github.com/eliottcassidy2000/each-problem/commit/52e7aff4f6506d12af6c3c4c75d73a2d52e376bd) separates the dyadic sign and ternary torsion slots; the [Witt-coordinate gap proof](https://github.com/eliottcassidy2000/each-problem/commit/97f6b3585359c05dd08cb0ba1be692ac28a421a7) corrects the necklace claim. Neither the q-ary counts nor these local periods imply the existence or nonexistence of particular Hamilton counts, Artin density, or Collatz descent.

Three archive lenses: [monogenic coefficient trace](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/research/hadamard-monogenic-coefficient-trace-all-prime-transient-20261223.md) motivates the unimodular comparison; [reducible companion marked phase minima](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/05-knowledge/results/ramanujan_reducible_companion_marked_phase_minima_20261211.md) keeps the individual lattice slot rather than just determinant; [weighted recurrence overview](https://github.com/eliottcassidy2000/math/blob/b4719678c5f122e17989418789fba27de935d527/04-computation/recurrence_deep_overview.py) supplies the wider-alphabet direction. The [strict chart memory result](https://github.com/eliottcassidy2000/each-problem/commit/a51cd9c7ffbedcaae9daa2eb2a30008ff7befd60) is a peer parallel: knowing the projected state can be weaker than identifying the actual register. The next question is the distribution of the exceptional exponent D when e=b and q varies, rather than simply counting its average.

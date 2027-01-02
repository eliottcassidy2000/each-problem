# A new Sierpiński search lens: exact Kummer phase compiler on six rows

## Target and status

[PrimeGrid's Seventeen or Bust](https://www.primegrid.com/forum_thread.php?id=13913&nowrap=true) still reports the five candidate multipliers 21181,22699,24737,55459,67607. The known control is 78557, with its seven-prime cover. A prime term for each smaller k is still required. Prior [smooth-order exclusions](https://github.com/eliottcassidy2000/each-problem/commit/414d7a7a099a1f74b879dc70f1d0a47efe8054c7) and [symbolic irreducibility](https://github.com/eliottcassidy2000/each-problem/commit/4fa679b92041a5e7b85e090f198b1fa755b66754) do not reach actual primality. This note gives an exact prime-side phase compiler and unconditional joint density law; it intentionally distinguishes that law from the exponent-side first-prime problem.

Let k=(21181,22699,24737,55459,67607,78557). Their factorizations are 59*359, 22699, 29*853, 31*1789, 67607, 17*4621, all displayed factors prime. Choose respectively distinct marked primes l=(59,22699,29,31,67607,17), each occurring once in its own multiplier and in no other.

## 1. Prime-side phase compiler

Fix d>=2, p≡1 mod d, p not dividing 2 product k. Put A=2^((p-1)/d) mod p, h=ord_p(A)|d, and B_i=(-k_i^(-1))^((p-1)/d) mod p. A prime divisor p of k_i*2^n+1 MUST satisfy A^n=B_i. Thus either that candidate is rejected for this p (B_i not in <A>), or exactly one phase n mod h survives. This is more informative than the usual yes/no power-residue sieve. Once it passes, the actual full order/discrete logarithm test is still necessary.

If the d-quotient is used before enumerating the candidate's full orbit, the allowed candidate phase has h times fewer exponents; when h=1 all phases survive or all are rejected. This is an exact algorithmic reduction, not a measured speedup over PrimeGrid's already specialized algorithms.

## 2. Exact unconditional joint phase law

Let m be a fixed multiple of d with no marked prime l_i dividing 2m, and let K=Q(zeta_m,2^(1/m)). It is Galois over Q and unramified at the marked primes (the defining cyclotomic and radical discriminants permit ramification only above 2m). Let E=K(((-k_i)^(-1))^(1/d):1<=i<=6). K contains the d-th roots of unity and E/Q is Galois.

The six Kummer classes of -1/k_i are independent in K^*/(K^*)^d: if product_i(-1/k_i)^b_i=z^d, take any prime of K above marked l_i. Its normalized valuation on -1/k_i is -1 (unramified), and on all other classes 0. Hence d divides b_i for every i. By Kummer theory Gal(E/K)=(Z/d)^6. This is an exact independence theorem even when d is composite.

Condition on ANY positive-density conjugacy-invariant set of Frobenius elements of Gal(K/Q) which fix zeta_d (thus p≡1 mod d), possibly specifying the quotient power residue class A up to conjugacy, and in particular its order h. All d^6 lifts of each such Frobenius element occur uniformly in the finite Chebotarev density count. This is because it fixes zeta_d, so each choice of independent Kummer translations gives an arbitrary tuple of B_i in the d-th roots of unity, with the same multiplicity. Although identifying a generator of these roots requires a prime above p, the event A^j=B_i or B_i outside <A> is conjugacy-invariant and so is well-defined at rational primes. Consequently at each fixed h the six phase outputs are independent: each j mod h has probability 1/d, and the rejection probability is 1-h/d. The number of candidate rows passing is Binomial(6,h/d); for the five unresolved rows it is Binomial(5,h/d).

In particular, conditioning on d|[F_p^*: <2>] (p splitting completely in K_d=Q(zeta_d,2^(1/d))) gives h=1. Each row passes independently with probability 1/d. This is unconditional **finite** Chebotarev, not the infinite Artin primitive-root problem (see Lenstra, Moree, Stevenhagen, [Character sums for primitive root densities](https://arxiv.org/abs/1112.4816) for the separate entanglement problem).

As a sharper positive case, conditional on h=d all six named phase classes mod d are uniformly independent. This permits a sparse, parallel marked phase sieve when d has full order in the character of 2. Unconditionally checking A^n=B_i never eliminates a possible prime divisor, but passing this test is not sufficient for divisibility unless this quotient captures the needed full index/exponent phase.

## 3. Exact finite check

Sieve p<=1,000,000; condition on p≡1 mod d, all k_i nonzero mod p, and A=1. Count B_i=1 in the six rows, same order as above. Counts:
d=2: 39217 primes; 19570, 19533, 19610, 19613, 19662, 19528; 64 realized six-bit patterns.
d=3: 13030 primes; 4254, 4344, 4376, 4307, 4339, 4272; 64 realized six-bit patterns.
d=4: 9769 primes; 2434, 2438, 2490, 2438, 2486, 2517; 64 realized six-bit patterns.
d=5: 3912 primes; 768, 766, 815, 722, 761, 735; 59 realized six-bit patterns.
d=8: 4924 primes; 624, 611, 631, 633, 643, 615; 49 realized six-bit patterns.

These are literal modular counts, not the proof of the limiting density or of actual divisibility. Reproduce with modular pow and Eratosthenes:

```python
K=[21181,22699,24737,55459,67607,78557]
B=10**6
sieve=bytearray(b'\x01')*(B+1)
sieve[:2]=b'\x00\x00'
for p in range(2,1001):
    if sieve[p]: sieve[p*p:B+1:p]=b'\x00'*(((B-p*p)//p)+1)
for d in (2,3,4,5,8):
    C=[0]*64
    for p in range(3,B+1,2):
        if not sieve[p] or (p-1)%d or any(k%p==0 for k in K): continue
        e=(p-1)//d
        if pow(2,e,p)!=1: continue
        # -k being a d-th power is equivalent to its inverse being one.
        mask=sum((pow(-k,e,p)==1)<<i for i,k in enumerate(K))
        C[mask]+=1
    print(d,sum(C),[sum(C[z] for z in range(64) if z>>i&1) for i in range(6)],sum(x>0 for x in C))
```

## 4. Next real proof gate

A finite bank of these prime-side power/phase statistics **cannot distinguish the known Sierpiński control from the five unresolved rows** in its limiting joint law. This is a stronger negative control than polynomial irreducibility: even the joint arithmetic distribution on every finite unramified order register is exchangeable. It does not say their actual exponent-side covering classes are exchangeable. The distinguishing register must be the placement of full discrete logarithm classes, especially their intersections on a *finite exponent range*, or a new proof of primality on the dyadic orbit.

Use the necessary phase filter before the full discrete logarithm sieve; measure actual surviving n in a new exponent window beyond verified computation, and prove each surviving Proth term by direct modular exponentiation. Every unresolved k is odd and not divisible by 3; for n>=2 after excluding 3 the term is 5 mod12. Its Jacobi symbol (3/N)=-1, so for 2^n>k the SINGLE base-3 Proth congruence 3^((N-1)/2)=-1 mod N is equivalent to primality. It is a final proof certificate, not a heuristic. A new analytic avenue would control the correlation of full exponent classes under the joint prime-side law, not extrapolate independence to exponent-side primality. No candidate has been eliminated in this note.

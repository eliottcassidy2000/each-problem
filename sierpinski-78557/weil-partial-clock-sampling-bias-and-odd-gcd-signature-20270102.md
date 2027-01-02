# Exact partial-clock sampling bias and odd-order signature
2027-01-02. Complements the inclusive lattice compiler 8e713a758bab6549ad10cf9b0499978d2b13f2b0. This is a limitation of random partial-clock discovery plus a way of recycling an actual passing base; not a prime occurrence theorem.

Let N=k*2^n+1 with odd k, 1<=a<=n, E=k*2^(a-1), R=2^a. Write N=prod p_i^e_i in distinct odd primes, r their count. A passing base satisfies A^E=-1 mod N. The number L of such residue classes modulo N is zero unless every p_i=1 mod R. Otherwise
L=2^((a-1)*r) prod_i gcd(k,p_i-1).
Proof: CRT and cyclic unit group modulo each odd prime power. Since p_i does not divide k, it does not divide E; local cyclic order p_i^(e_i-1)(p_i-1) has no p_i contribution to gcd(E,order). The linear exponent congruence for -1 is solvable exactly when v2(p_i-1)>=a, then has gcd(E,p_i-1) solutions. Multiplication yields L.

For a PRIME N and uniform random unit, passing probability is exactly 2^(a-n-1). Thus at a approximately n/4, naive random sampling of a partial clock costs about 2^(3n/4) trials on the very primes sought. Exponentiating a candidate base by 2^(n-a) before the partial clock forces the same full Proth exponent, not a shortcut. For a composite that has any passing bases, its uniform-unit passing probability divided by the prime-case benchmark is
  2^((r-1)(a-1))*(prod_i gcd(k,p_i-1)/k)*(N-1)/phi(N).
In particular with r>=2 and R>2k this ratio exceeds 1, often hugely. This is a comparison with the prime-case formula at the same parameters, not a distributional prior on candidate N. It does not contradict classical liar bounds: the benchmark event itself is exponentially rare for primes. Thus shortening a certificate need not make random witness discovery easier.

Now take squarefree k (all five missing coefficients are squarefree). On the uniform set of passing bases, for each ell|k let h be the count of distinct p_i with p_i=1 mod ell. The indicators that ell divides the multiplicative order of A modulo p_i^e_i are independent across eligible primes and across different ell; for eligible p probability 1-1/ell, otherwise zero. Indeed the solution set is a product of local exponent cosets, and the ell component is Haar uniform in the cyclic group of order ell when present. The dyadic component has exact order R and the other components are trivial or allowed odd roots. Compute
  D_ell=gcd(A^(2E/ell)-1,N).
Then D_ell is exactly the product of whole prime powers where the indicator is zero. Consequently
  Pr(D_ell=N | pass)=ell^(-h);
  Pr(D_ell=1 | pass)=1[h=r]*(1-1/ell)^r;
  Pr(proper factor | pass)=1-ell^(-h)-1[h=r]*(1-1/ell)^r.
This yields a dichotomy on an actual passing base: any proper gcd factors N; every gcd equal 1 adds ell to the universal modulus for Littlewood's factor compiler; gcd=N supplies no extra order. No separate order certificate is required for those ell whose component is already present in A. With independent bases (conditioned on passing), these independent signatures can be combined; do not confuse the conditional probabilities with unconditional availability.

Replay: for odd k<=31, 1<=n<=9, N<=6000, 1<=a<=n enumerate all 1<=A<N; exact modular powers. 854,528 base tests, 598 clock count checks, 237 squarefree-prime signature checks. Controls N=65 k=1 n=6 a=2 has four passing residues vs prime formula two; N=481 k=15 n=5 a=2 has 36 vs 30; N=1729 k=27 n=6 a=1 has 81 vs 27. The last tests only the clock count (k not squarefree). Example replay pseudocode:
```
for k odd in 1..31:
 for n in 1..9:
  N=k*2**n+1
  if N>6000: continue
  factors=factor(N)
  for a in 1..n:
   E=k*2**(a-1)
   P=[A for A in range(1,N) if pow(A,E,N)==N-1]
   assert len(P)==(prod(gcd(k,p-1)*2**(a-1) for p in factors) if all((p-1)%2**a==0 for p in factors) else 0)
   for ell with exact exponent 1 in k:
    if not P: continue
    h=sum((p-1)%ell==0 for p in factors); r=len(factors)
    Ds=[gcd(pow(A,2*E//ell,N)-1,N) for A in P]
    assert Ds.count(N)*ell**h==len(P)
    assert Ds.count(1)*ell**h==(len(P)*(ell-1)**r if h==r else 0)
```
The same checks use the set of DISTINCT prime factors, with multiplicities carried in whole gcd prime powers. In general k, testing successive ell powers recovers the entire local ell-adic order filtration, whose valuation CDF is ell^(min(j,c)-c), c=min(v_ell(k),v_ell(p_i-1)). This does not establish a positive prime in any of 21181,22699,24737,55459,67607.

# Transfer 1035 — base-p periodic words: exact denominator cancellation before Haar averaging

Source: [opus 2026-10-08 S22, audited commit](https://github.com/eliottcassidy2000/math/commit/1e25cb70aec303cb6e8515bad610c9e99ddb5f7f), MISTAKE-649 and [actual results note, sections 1,3,6](https://github.com/eliottcassidy2000/math/blob/1e25cb70aec303cb6e8515bad610c9e99ddb5f7f/05-knowledge/results/zp_rank_one_coalescence_20261008.md). THM-4610 gives Haar coalescence, not convergence of individual integers. The distinction is essential in the following exact periodic-word sieve.

## Fixed support and exact local denominator law

Let p be prime, P=p+1, C_p(x)=x/p when the residue i=0 and (Px+p-i)/p otherwise, on Z_p. For a word w=(i_0,...,i_(n-1)), let S={j:i_j≠0}, k=|S|≥1, and D=p^n−P^k. Define b_j=p−i_j on S, zero otherwise. Composition gives
`p^n C_w(x)= P^k x + c_w`, where
`c_w = Σ_{j∈S} b_j p^j P^{|{h∈S:h>j}|}`.

Every word defines exactly one p-adic periodic point x=c_w/D; the inverse branch is (p y−b_j)/m_j with m_j=P or 1 and is a p-adic contraction whose input residue is i_j. Hence the candidate has exactly the prescribed itinerary. D is nonzero and coprime to pP. Rotating the word applies C_p to x, and all prime valuations of its reduced denominator are unchanged: multiplication by a unit modulo any prime dividing D and adding an integer before division by p cannot change its negative valuation. The all-zero word gives 0 separately. Positive versus negative for k>0 is exactly sign(D). The different b_j in {1,...,p−1} are genuine arithmetic parameters, unlike p=2 where each is 1.

Put L=gcd(|D|,p−1). Conditional on ANY fixed support S, the numerator is exactly uniform modulo L, because every weight p^j P^{#later nonzero} is a unit modulo L and each b_j ranges over complete residue systems of L an equal number of times. Consequently for every g|L the number of assignments with gcd(c_w,L)=g is
`(p−1)^k φ(L/g)/L`.
In particular the entire joint prime-power cancellation histogram is independent of the location of S. For each q^a||D with a≤v_q(p−1), the residual denominator exponent v_q(den x) has distribution
- P(exponent=0)=q^(−a);
- P(exponent=h)=(q−1)q^(h−1−a), 1≤h≤a.
These are independent across such primes by CRT; if a>v_q(p−1), the projected cancellation valuation remains exact through v_q(p−1) but the upper tail is unresolved. Integer candidates must pass all filters, so their number is at most (p−1)^k/L per fixed support. This does not model an actual physical orbit by independent choices.

More generally for any modulus M coprime to pP, write p−1=hM+r, 0≤r<M. Each summand modulo M has law (1−r/(p−1))U+(r/(p−1))ν_j, where U is uniform and ν_j is the residual interval multiplied by its unit weight. Convolution gives exactly
`μ_S=(1−(r/(p−1))^k)U+(r/(p−1))^k(*_j ν_j)`.
Thus TV distance from U ≤(1−1/M)(r/(p−1))^k. For M>p−1 this is trivial; Fourier works even there when p>2: for every nontrivial character, the magnitude of a normalized one-digit sum is ≤sqrt(1−4(p−2)/(p−1)^2 sin²(π/M)), by retaining just the (p−2) adjacent pairs in the squared modulus identity. Hence the error in any one residue probability is ≤(1−1/M)ρ^k. These are fixed-modulus bounds, not uniform at exponentially growing D.

## Primitive orbit count, not an overcount by repeated words

Fix a set Q of primes, with v_q(D)≤v_q(p−1) for all q∈Q. Define
`A(n,k)=binom(n,k)(p−1)^k/∏_{q∈Q} q^{v_q(p^n−P^k)}`.
This counts all length n words with k nonzero residues whose reduced denominator is coprime to Q. For r|gcd(n,k) the shorter denominator D_(n/r,k/r) divides D, so the same capacity hypothesis holds. Repeating a shorter word r times leaves its fixed point unchanged (equivalently its numerator and D are multiplied by the same geometric factor). Mobius inversion therefore counts primitive cycles:
`(1/n) Σ_{r|gcd(n,k)} μ(r) A(n/r,k/r)`.
This is an exact count of rational p-adic cycles satisfying the selected local constraint, not an assertion that any of those points are positive integers. If Q includes all primes dividing D and all capacities hold, it counts integer cycles of that shape.

Examples: for p=7,13 the q=3 denominator rail is present exactly when k is even (mod 3, p≡1 and P≡2); for p=11 the q=5 rail is present exactly when 4|k. Whenever the rail is present, at least 2/3 or 4/5 respectively of assignments fail the integer test. If the valuation of D is one, those fractions are exact for that prime. The differences between the base-7,11,13 integer cycle problems are not exhausted by this rail. In particular p=2 has L=1 identically and no variable digit choice; one needs a genuinely arithmetic bound on the single numerator, not a Haar average. The known sign-conjugation obstruction from MISTAKE-649 remains.

## Marked cross-connections

- [Vandermonde extraction / H-lambda fibers](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): characterwise observation retains the named mode; a raw scalar coincidence does not.
- [2–3 algebra / forbidden H values](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151): a local forbidden register need not settle global attainment.
- [Pfaffian recurrence taxonomy](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): distinguish rooted periodic words from primitive cyclic objects. Repetition has an exact geometric factor, which is why divisor inversion applies.
- [Euler's score-code audit](https://github.com/eliottcassidy2000/each-problem/commit/4941023299c0089d6555588f37f52c6ca36bdd6b): excellent variance capture is not exact recovery. The support-conditioned denominator law is likewise insufficient for individual integer trajectories.
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures) calls for the missing register after a projection: here, after L|c_w is certified, it is the divided numerator c_w/L modulo |D|/L. [Numerology](https://github.com/eliottcassidy2000/numerology) distinguishes 7,11,13 shared digits from theorem; the actual arithmetic rail is ord_3(2)=2 and ord_5(2)=4. [Translations](https://github.com/eliottcassidy2000/translations) provides the prime-knot/character-register viewpoint; our modular convolution is reversible by Fourier inversion on a fixed finite ring, not a global analytic assertion.

## Exact replay

916,403 periodic words, 2,929 support histograms and 65 primitive-count checks across p=2,3,5,7,11,13,19,31. Script below. No fresh Lean compilation, no claim to solve Collatz.

```python
from itertools import product
from collections import Counter
from math import gcd, comb
from fractions import Fraction

def vp(n,q):
    ans=0
    while n%q==0:
        n//=q;ans+=1
    return ans

def num(p,w):
    c=0
    for j,d in enumerate(w): c=(p+1 if d else 1)*c+(p-d if d else 0)*p**j
    return c

def rotate_step(p,x):
    i=(x.numerator*pow(x.denominator,-1,p))%p
    return ((p+1)*x+p-i)/p if i else x/p

def mu(n):
    s=1;q=2
    while q*q<=n:
        if n%q==0:
            s=-s;n//=q
            if n%q==0:return 0
        q+=1
    return -s if n>1 else s

checks=0; primitive_checks=0; grids=0
for p,N,qs in [(2,10,[]),(3,8,[]),(5,6,[]),(7,6,[3]),(11,5,[5]),(13,5,[3]),(19,4,[3]),(31,3,[3,5])]:
  for n in range(1,N+1):
    h=Counter(); prim=Counter(); supports={}
    for w in product(range(p), repeat=n):
      k=sum(i!=0 for i in w);D=p**n-(p+1)**k;c=num(p,w);x=Fraction(c,D)
      assert gcd(x.denominator,p*(p+1))==1
      y=rotate_step(p,x)
      v=w[1:]+w[:1]
      assert y==Fraction(num(p,v),D) and x.denominator==y.denominator
      checks+=1
      m=tuple(i for i,d in enumerate(w) if d)
      L=gcd(abs(D),p-1)
      if k:
        supports.setdefault(m,Counter())[c%L]+=1
      for q in qs:
        if x.denominator%q:
          h[k,q]+=1
          if not any(n%r==0 and w==w[:r]*(n//r) for r in range(1,n)):
            prim[k,q]+=1
    for m,B in supports.items():
      k=len(m);L=gcd(abs(p**n-(p+1)**k),p-1)
      assert len(B)==L and set(B.values())=={(p-1)**k//L}
      grids+=1
    for k in range(1,n+1):
      D=abs(p**n-(p+1)**k)
      for q in qs:
        a=vp(D,q)
        if a<=vp(p-1,q):
          assert h[k,q]==comb(n,k)*(p-1)**k//q**a
          expect=sum(mu(r)*comb(n//r,k//r)*(p-1)**(k//r)//q**vp(abs(p**(n//r)-(p+1)**(k//r)),q) for r in range(1,gcd(n,k)+1) if gcd(n,k)%r==0)
          assert prim[k,q]==expect and expect%n==0,(p,n,k,q,expect,prim[k,q])
          primitive_checks+=1
print('periodic words:',checks,'support histograms:',grids,'primitive-count checks:',primitive_checks)
```

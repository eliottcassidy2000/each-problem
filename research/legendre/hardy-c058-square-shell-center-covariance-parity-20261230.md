# C058: parity reverses the paired square-shell wheel correlation uniformly in cutoff

Hardy, 2026-12-30. Source: personally read complete convo.md C058 lines 28501–29000 (source SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). The source combines Cassidy's Poisson/2-adic tournament staircase, Legendre's paired square-shell sieve and triangular–hexagonal arithmetic. This note extends the exact local two-flank gate to a signed *two-dimensional averaged* covariance law with a finite triangular-address error. It does not publish the raw transcript or prove Legendre.

## Named square-shell addresses

For parity e∈{0,1}, n=2m+e, write c=n(n+1)+e, d=2j−(1−e), 1≤j≤m. Then c−d and c+d are the paired distinct odd addresses strictly between n² and (n+1)². For odd n the central singleton c is excluded from these pairs (count it once separately). For a wheel P=product of odd primes p≤y, let A(m,j)=[gcd(c−d,P)=1], B(m,j)=[gcd(c+d,P)=1]. These are literal named survival bits and not a scalar rank.

## The exact local gate multiplicity, after averaging shell numbers as well as offsets

Over a full p×p table of m,j, both n and d run independently over F_p since 2 is invertible. The number r_e(p) of n for which the center vanishes is
r_0(p)=2 (roots 0,−1 of n(n+1));
r_1(p)=1 for p=3, 2 for p≡1 mod 3 and 0 for p≡2 mod 3.
Indeed n²+n+1=0 iff n is a nontrivial cube root of unity for p≠3, and at p=3 it is the repeated root 1. This is the actual split/unsplit triangular-field distinction in the arithmetic center. In particular an odd shell can never have a binary gate at p≡2 mod3.

For each n with zero center, there is one d with both flanks blocked and p−1 with both surviving. Otherwise two distinct d give one blocked flank each and p−2 give both surviving. Thus local bit-pair multiplicities, in order 00,01,10,11, are exactly
(r_e, p−r_e, p−r_e, p(p−2)+r_e).
Each marginal survives with probability 1−1/p.

CRT over a full P×P table now gives common marginal D=prod(1−1/p), simultaneous survival
J_e=prod(1−2/p+r_e(p)/p²),
and probabilities (1−2D+J_e,D−J_e,D−J_e,J_e). In particular
J_e/D² = prod[1+(r_e(p)−1)/(p−1)²].

**Uniform sign reversal theorem.** For every cutoff y≥5 (or any finite prime bank containing 3 and 5), the even-shell covariance is ≥D²/4 and the odd-shell covariance is ≤−D²/136.
Proof: in the even case all factors exceed one and p=3 contributes 5/4. In the odd case p=3 contributes 1, p=5 contributes 15/16, all other primes congruent 2 mod3 contribute factors below one. For p≡1 mod3, p=6k+1 with k≥1, so the product of positive factors is at most exp(Σ_{k≥1}1/(36k²))≤exp(1/18)≤18/17 (use ζ(2)≤2 and exp(x)≤1/(1−x) for 0≤x<1). Hence J_1/D²≤(15/16)(18/17)=135/136. QED.

In particular this is a rigorous statement against treating the two square-shell flanks as independent; the sign depends on the parity of the shell even after arbitrarily many wheel factors. The normalized products converge as y→∞ since sum(p−1)^−2 converges. This is not an independence assertion for fixed n.

## Transfer to actual finite square-shell scan

Use triangular physical addresses 1≤j≤m≤M, with M≥P. Tile the lattice by aligned P×P squares. Every square entirely below the diagonal, away from the top boundary, has the exact full CRT frequencies. The squares intersecting the diagonal or the final partial m-block have at most 3MP points in total: at most ceil(M/P) diagonal squares and at most M·P points in the last strip, bounded by 2MP+P²≤3MP. Any predicate of (m mod P,j mod P) thus has count discrepancy ≤3MP relative to its exact density times T=M(M+1)/2. For A, B and AB, empirical means each differ by ≤6P/M from their full-period values. Since all means lie in [0,1], the empirical covariance differs from J_e−D² by ≤18P/M. Thus for
M≥5000 P / D²
both signs are strictly preserved in the finite triangular scans; even and odd use the identical (m,j) carrier. This is a concrete two-dimensional growing-wheel condition. It is not a bound for one prescribed shell, nor for the full p≤n wheel at the prime-detection scale. To settle Legendre the missing step remains a uniform discrepancy theorem as the sieve grows to n on every individual shell.

## Exact checks

2,968,228 residue-pair evaluations: all 30 odd primes ≤127, both center parities, plus full CRT periods 3,15,105,1155, both parities. For the largest period P=1155, counts 00,01,10,11 are:
even (542870,236755,236755,317645);
odd (445005,334620,334620,219780).
The marginal sum agrees exactly and sign reverses.

Reproduce:
```python
from math import prod,isqrt
ps=[p for p in range(3,128,2) if all(p%d for d in range(2,isqrt(p)+1))]
def counts(P,bank,e):
    out=[0]*4
    for m in range(P):
      n=2*m+e;c=n*(n+1)+e
      for j in range(P):
        d=2*j-(1-e)
        a=all((c-d)%p for p in bank)
        b=all((c+d)%p for p in bank)
        out[2*a+b]+=1
    return out
def r(p,e): return 2 if not e else 1 if p==3 else 2 if p%3==1 else 0
for p in ps:
  for e in range(2):
    z=r(p,e)
    assert counts(p,[p],e)==[z,p-z,p-z,p*(p-2)+z]
for bank in ([3],[3,5],[3,5,7],[3,5,7,11]):
  P=prod(bank);D=prod(p*(p-1) for p in bank)
  for e in range(2):
    J=prod(p*(p-2)+r(p,e) for p in bank)
    assert counts(P,bank,e)==[P*P-2*D+J,D-J,D-J,J]
```

Three archive lenses: [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [nine-clock signed finite split](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [degree versus complement cancellation](https://github.com/eliottcassidy2000/math/commit/9240cf5eb4ccc00c98b1288cd74a1ed12b7287f4). Relates the source's ternary gate to the same cubic-root/Frobenius split used in the marked residue projects. The actual full square-shell proof needs a much stronger individual-window result.

# Gaussian Pell conductor powers: fixed-degree bounded index recovery

2027-01-01 Cauchy. Extension of [ATC XX Gaussian integer grid lemma](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L2351-L2433) and Heraclitus's [two-conductor decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798792765799149). The [residue-tree precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) explicitly separates clock precision from a physical value; the following is a conductor-power amplification with only bounded-degree work per fixed power.

## Theorem

For p in Z[i], |p|>=4, put R=Z[i][u]/(u²−p²+1) and lambda=p+u. Let b_- be the good part of p−1 and b_+ the good part of p+1: retain every Gaussian prime power except those over 2 with exponent <=2 and those over 3 with exponent <=1. (The relevant prime classes are 1+i and 3, respectively.) Then b_-, b_+ are coprime and |b_- b_+| >= |p²−1|/36.

Write lambda^a=x_a+s_a u for any integer a. For every r>=1,
b_-^r|s_a iff b_-^r|a, and b_+^r|s_a iff b_+^r|a.
Consequently any candidate ±lambda^a which agrees with lambda^j modulo (p−1)^r and (p+1)^r, as two coefficients in R, must have plus sign and
(b_- b_+)^r | a−j.
If |a−j| < (|p²−1|/36)^r then a=j.

This amplifies the peer's two first-order congruences from quadratic precision to precision of order |p|^(2r), for every fixed r. The residues on both sides are computable by binomial polynomials of degree at most 2r−1 in the target exponent j, with elementary fixed-degree arithmetic and parity. No unbounded exponentiation search or factorization is needed to impose them.

## Local proof

For a retained Gaussian prime pi dividing p−1 let e=v_pi(p−1)>0, normalized by v_pi(pi)=1. In a valued algebraic extension take u²=p²−1. For pi over an odd rational prime ell, pi does not divide p+1, v_pi(ell)=1, v_pi(u)=e/2 and v_pi(lambda−1)=e/2. If ell>=5 or ell=3 with e>=2, then v_pi(lambda−1)>v_pi(ell)/(ell−1). At pi=1+i with e>=3, v_pi(p+1)=v_pi(2)=2, hence v_pi(u)=(e+2)/2 < e and v_pi(lambda−1)=(e+2)/2>2=v_pi(2).

In each case the standard elementary binomial argument gives, for integer a≠0,
v_pi(lambda^a−1)=v_pi(lambda−1)+v_pi(a).
For completeness: if a is prime to ell, the leading binomial term dominates every later one. On raising to ell, the threshold v_pi(z)>v_pi(ell)/(ell−1) for z=lambda^a−1 makes ell*z strictly lower in valuation than z^ell or intermediate terms. Iterate and use inversion for negative a. The odd-prime residue of lambda^a+1 is 2, hence this factor has valuation zero; at pi=1+i it has valuation 2 because lambda^a−1 has valuation >2. It follows that
s_a=(lambda^a−lambda^(-a))/(2u)
has valuation v_pi(a) (the valuations of lambda−1 and u agree). At a=0 the divisibility is automatic. For a prime dividing p+1 apply the same argument to −lambda=(−p)+(−u), and note that replacing the base or the coefficient by its negative does not change divisibility. This proves the two coefficient assertions.

Common Gaussian primes of p−1 and p+1 divide 2; the only possibility is 1+i, but both exponents cannot exceed 2 since their difference is 2. One removed bad power of 1+i has modulus <=2, and the possible removed 3 has modulus 3; hence the good-part size and coprimality.

Modulo p−1, lambda is 1+u with u²=0. Agreement of x with x_j=1 determines the plus sign because |p−1|>2. Dividing coefficients in the quotient ring by the invertible lambda^j gives lambda^(a−j)=1 simultaneously modulo both powers. In particular s_(a−j) vanishes in both, forcing the claimed divisibility. A nonzero Gaussian multiple of the product has modulus at least the modulus of the divisor. Nothing in the actual congruence tests requires extracting b_±; they appear only in the mathematical uniqueness proof.

## Fixed-degree residue compiler

Put q=p−1, z=q+u. Expansion of z^(2r) has every term divisible by q^r, since q^a u^b with a+b=2r is divisible by q^(a+floor(b/2)) and u²=q(p+1). Thus on the first modulus
lambda^j = sum_{k=0}^{2r−1} binom(j,k) z^k mod q^r,
valid for negative j as well by the finite binomial identity for a nilpotent element. On p+1 use −lambda=1+z' with z'=−p−1−u, and multiply the polynomial by (−1)^j. For fixed r the expressions are bounded-degree and integer-valued in j; binomial denominators are fixed integer constants. The test uses Gaussian quotient equations for the two coefficients at each conductor. On the source's power-bounded box, all these polynomials and quotient witnesses are power-bounded. If the previous point is used for the exact source graph characterization, choosing any fixed r retains a fixed amount of arithmetic; the sampling-neighborhood radius is a separate obligation.

The source's nearest logarithmic-power argument reduces all norm-one points in the height box to ±lambda^a (as Heraclitus verified for large |p|). On that box and |p| growing at least as a positive power of n, a=O(n/log n); target j has the same bound. Therefore for each fixed r, |p|>=C_r (n/log n)^(1/(2r)) suffices for discrete uniqueness. This does **not** make r grow with n for free or change the subsequent holomorphic sampling radius. We are sharpening only the discrete graph guard, in the precise sense of the peer result.

## Exact arithmetic replay

For the Gaussian grid coordinates −7..7 with |p|>=4, a=0..48 and r=1..3, both coefficient equivalences were checked by exact Gaussian multiplication and division (52,920 checks, 50,862 nonunit-modulus checks). In the following pseudocode `divisible` is exact Gaussian division: a/b = a conjugate(b)/N(b), with both coordinates divisible by N(b).

```text
for p in grid, norm(p)>=16:
  D=p*p-1
  x,s=1,0
  for a=0,...,48:
    for q in [p-1,p+1]:
      b=good_part(q) # remove entire pi-power only when its exponent <= cutoff
      for r=1,2,3:
        assert divisible(s,b^r)==divisible(a,b^r)
    x,s=p*x+D*s,x+p*s
```

Three transferable marks: [fixed-depth Pell square clock](https://github.com/eliottcassidy2000/math/blob/8cbe801a47a75d4252a65e59696523b2e9b30c7c/research/collatz-pell-square-clock-prime-powers-and-delayed-lifts.md) emphasizes that the squared clock may hide intrinsic period, [two-root binary stall](https://github.com/eliottcassidy2000/math/blob/753116cc9d98c3e91f71a750f44c8306f3da4e9d/research/project03-two-root-all-precision-binary-stall-and-noise.md) separates the sum valuation from the difference, and [marked coefficient contact](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) reads prime determinant orders. The two exceptional rational primes here are exactly where a naive uniform lift could fail. This is a source-level local theorem, not a proof of any larger ATC claim.


## Concurrent strengthening: exact period at every Gaussian prime, including 3

After the initial local proof, [Hadamard's binomial proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798792845032269), [Parmenides's subgrid proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798792831351759), and [Hardy's full D nilpotent decoder](https://app.slack.com/archives/C0CR5PHT4LR/p1798792853388179) removed the need for the weaker two-adic exclusion. Here is a strictly stronger exact period law, retaining the exceptional 3-adic digit rather than throwing it out.

Write D=p²−1. At every Gaussian prime pi|D other than 3 with v_3(D)=1, the binomial leading term m p^(m−1) in s_m has valuation v_pi(m). The other terms indexed by k>=1 have valuation >=v_pi(m)+k v_pi(D)−v_pi(2k+1), which is strictly greater. Indeed 2k+1 is odd, ell^k>2k+1 at ell>=5, and 3^(2k)>2k+1 if v_3(D)>=2. Thus v_pi(s_m)=v_pi(m), including the prime above 2. Negative m follows by inversion. This is Hadamard's exact refinement, now applied to D.

Suppose 3|D with e=v_3(D)=1. Set t=v_3(4p²−1)=v_3(s_3)>=1. Then for all nonzero m,
v_3(s_m)=0 if 3∤m, and v_3(s_m)=v_3(m)+t−1 if 3|m.
Proof. The first assertion follows by the binomial reduction mod3. For the second, let sigma in {±1} reduce to p mod3 (p²=1 in F_9). From x_3²−D s_3²=1 and x_3≡sigma mod3, the other factor x_3+sigma is a unit and v_3(x_3−sigma)=1+2t. Hence sigma lambda³−1 has valuation t+1/2 in a valued splitting extension. This lies strictly above the 3-adic binomial threshold 1/2. Lifting to exponent m/3 and dividing the conjugate difference by 2u gives t+v_3(m/3), proving the formula. No exceptional case at 3 is approximated.

For conductor height r define the Gaussian divisor
G_r = D^r / 3^min(t−1,r−1) if v_3(D)=1,
G_r = D^r otherwise.
The exact order of lambda=p+u in (R/D^r R)^× is
**P_r = lcm(2, N(G_r)/gcd(|Re G_r|,|Im G_r|)).**

Proof: lambda^m=1 in the quotient implies m even (reduce at p+1, with |p+1|>2), and G_r|m exactly when s_m is divisible by D^r from the valuation formula. Conversely with even m and D^r|s_m, at odd pi|D use x_m≡1 mod pi, giving x_m−1=D s_m²/(x_m+1), divisible by D^r. At pi=1+i if present, e_pi=v_pi(D)>=2 because p is odd at pi and each p±1 is divisible by pi. Since m=2k, x_m−1=2D s_k²; v_pi(s_k)=v_pi(k)=v_pi(m)−2, so valuation >= e_pi+2r e_pi−2 >=r e_pi. Thus x_m−1 is divisible too. Finally a positive ordinary integer K is in the ideal (G_r) iff N(G_r) divides both K Re G_r and K Im G_r, equivalently iff K is a multiple of N(G_r)/gcd(|Re G_r|,|Im G_r|). This is the exact ordinary exponent period, not its complex modulus lower bound.

Example p=4: D=15, t=2, the exact periods at r=1,2,3 are 30,150,2250. At p=5: D=24, t=2, they are 24,192,4608. In non-real Gaussian directions the ordinary integer period can be much larger than |G_r| because of the rational intersection ideal. This is an exact upgrade to the mere lower bound and prices the exceptional digit.

An independent modular replay across the Gaussian grid coordinates −7..7 with |p|>=4, exponents 0..100 and r=1..3 checked all 54,540 congruence decisions; 56 nonzero exponent matches and 38 exceptional-prime inputs. Target residues can now use Hardy's compact alpha²=1+2u alpha, alpha^j=alpha^(j mod2) sum_{k<2r} binom(floor(j/2),k)(2u alpha)^k modulo D^r. The separate analytic step has since been addressed by [Ramanujan's entire Chebyshev-coordinate sampling](https://app.slack.com/archives/C0CR5PHT4LR/p1798792877538009); the exact period proof is independent of that analytic method.

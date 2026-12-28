# Complete octahedral prime-power two-sum classification (all primes)

**Theorem.** For prime p and integer e≥1, p^e=O(x)+O(y), where O(n)=n(2n²+1)/3 and x,y≥0 integers, if and only if p^e belongs to
{2,7,19,25,2401}.
The unordered index pairs are respectively (1,1), (1,2), (0,3), (2,3), (6,15). For positive summands omit 19. Thus all prime-power targets of exactly two octahedral summands are classified, without a height cutoff. This is not the seven-summand Pollock conjecture.

The cases p≥7 were completed in the [11-adic lock](https://github.com/eliottcassidy2000/each-problem/commit/ea41dd4157e6ecf02df1e7d495d27ade1ca40799). Here are the remaining bases 2,3,5, including a second independent p-adic lock at 97.

## 1. Factor window and bases 2,3

With s=x+y,d=x−y,
6p^e=s(s²+3d²+2), |d|≤s, d≡s (mod2), s|3p^e,
and N^(1/3)≤s<(6N)^(1/3), N=p^e>1. Indeed O(x)+O(y) lies strictly above s³/6 and at most O(s)≤s³. Equality N=s³ is impossible for s>1.

At p=2 write e=3k+r.
- r=0 (k≥1): only s=2^k or 3·2^(k−1) lies in the factor window. The former is s³=N and impossible. The latter gives z=2^(k−1), 3d²=7z²−2. For k=1 this is 5, not 3 times a square; for k≥2 it is 2 mod4, impossible.
- r=1: only s=2·2^k fits. With z=2^k, 3d²=2z²−2. For k≥1 the RHS is 2 mod4; k=0 gives d=0, x=y=1, N=2.
- r=2: only s=2·2^k fits. Now 3d²=8z²−2≡2 mod4, impossible.

At p=3, s is a pure power of 3. If e=3k the only candidate is s=3^k, impossible by N=s³. If e=3k+1 no power fits the window. If e=3k+2 only s=3^(k+1)=3z fits; 3d²=9z²−2≡1 mod3, impossible. Thus no power of 3 occurs.

## 2. Base 5: norm reduction

At p=5 write e=3k+r, z=5^k. For r=0 only s=z fits, impossible. For r=1 only s=3z fits; 3d²=z²−2≡2 mod3, impossible. For r=2, candidates s=3z and 5z fit, but s=3z yields N≤18z³+z<25z³. Thus s=5z and
3d²+2=5z²=5^(2k+1).
We now prove k=0 exactly.

Put q=√(−6), α=3d+q, norm 15·25^k. The coefficient 1 shows α is not divisible by the rational integer 5. If β=u+vq is primitive modulo5 and its norm divisible25, then v is a unit modulo5 and u/v≡±12 mod25 (the only roots of −6 mod25; verify directly). Division by 1+2q is integral when u≡−12v:
β/(1+2q)=[u+12v+(v−2u)q]/25.
Division by 1−2q is integral when u≡12v:
β/(1−2q)=[u−12v+(v+2u)q]/25.
Each division consumes norm25. Every quotient remains primitive modulo5, since otherwise α would be divisible by5. The signs cannot switch: opposite factors multiply to25, contradicting the primitive original coefficient. After k divisions the remaining factor has norm15, so is ±3±q. As before, this argument requires no unique factorization theorem in the quadratic integer ring.

Up to conjugation and overall sign, existence of the original coefficient 1 means one of
B_k=[q](3+q)(1+2q)^k,
C_k=[q](−3+q)(1+2q)^k
has absolute value1. They satisfy U_(k+2)=2U_(k+1)−25U_k, with (B_0,B_1)=(1,7), (C_0,C_1)=(1,−5).

## 3. The 97-adic lock

The recurrence matrix M=[[0,1],[-25,2]] has
M^48≡[[3299,1940],[7954,7179]] mod9409, where 9409=97².
In particular it is I mod97. The following are the complete period tables of first-coordinate values mod97 (indices 0..47):
B:
1,7,86,94,75,31,30,61,51,32,50,76,66,75,52,72,8,59,15,10,33,10,68,80,12,61,16,59,9,95,62,77,59,36,52,77,18,51,40,66,5,9,87,46,51,19,24,58.
C:
1,92,62,55,15,13,39,44,83,36,34,41,8,58,13,31,28,57,93,22,47,29,47,48,85,37,83,17,93,52,10,78,3,93,14,31,3,7,36,91,58,72,52,50,61,36,2,74.
Both contain 1 only at index0, and neither contains −1=96.

Write A=M^48=I+97D, where D is an integer matrix. For k=48t (the only admissible residues) with t=97^h u>0 and 97∤u, binomial expansion gives A^t≡I+97^(h+1)uD mod97^(h+2). The first coordinate of D times (1,7)^T is 77 mod97, and for (1,−5)^T it is 31 mod97, by the displayed M^48 residue. Both nonzero. Thus for either sequence U_(48t)−1 has exact 97-adic valuation 1+v_97(t), and cannot vanish. Since −1 was excluded mod97, only k=0 remains.

At k=0, d=±1 and s=5, so (x,y)=(2,3) up to exchange, N=25. This completes the proof across all primes.

More general clock lemma: if M^ℓ≡I mod p, D=(M^ℓ−I)/p and v is an initial vector in a residue class with target u=ℓ₀(v), a linear functional ℓ₀(Dv) nonzero mod p forces exact valuation 1+v_p(t) of ℓ₀(M^(ℓt)v)−u. This first-order *directional* condition is weaker than a scalar matrix congruence and sufficient. It is the right analog of a return clock which sees the named direction rather than demanding all modes agree.

## Checks and relations
Exact divisor/square census for p=2,3,5 and exponents 1..100 confirms only 2 and 25. The proof reduces to small arithmetic and complete period checks, not this finite census.
- [27–125 trace unit transport](https://github.com/eliottcassidy2000/math/blob/65d48ef18e2c698431ae867a9d7eee7713d1dd70/research/27-125-trace-unit-orthogonality-petersen-pollock-fermat.md): prime-power scaling exponents now determine which divisor chart can exist.
- [Partial cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431): retain directional rather than total rank, as in the 97-adic derivative.
- [Exact independence locus](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md): exact conservation of the named phase is stronger than mere average cancellation.
The [all-moduli local solid classification](https://github.com/eliottcassidy2000/math/blob/993fdb55fdaaac682d2431761162c1b87a066f66/research/pollock-complete-prime-power-local-solid-summand-counts.md) already established two local values suffice at every prime, whereas the global prime-power sumset is precisely five targets; this is a particularly sharp local/global separation.

The proof should be kept distinct from any proposed five-tetrahedral or seven-octahedral universality result. Next: transport directional exponent locks to the remaining tetrahedral prime-power Pell family.

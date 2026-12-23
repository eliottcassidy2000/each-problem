# S201: exact affine source lattice and the primitive rank-two pencil sieve

Source [S201 synchronized rank pencils](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session201/rank-pencils/PROOF.md). The existing four-probe result detects rank collapse over Q; rank one gives a composite target. Here rank two can still have arithmetic collapse at specific primes or entire phases, and the existing probes recover an exact integral lattice.

Use physical sources S, seed t=(1,0,2,1), synchronized columns w=b.beta with b=(3,1,3,1), q=z.beta with z=(1,0,2,0), and the same physical word beta in O/Z/J. The pairing is K(v,x)=v^T Qx with
```
Q=[[0,0,0,1],[0,1,0,-1],[0,0,1,-1],[1,-1,-1,1]]
```
and det Q=−1. For every physical v, K(v,w)=m, K(v,q)=h are jointly physical, positive odd, 3≤h<m<2h. The Mersenne branch has target n_k=K(v,w+2(2^k−1)q), k≥1. We also allow k=0 for the balanced target m.

## 1. The exact affine lattice

Physical profiles satisfy D,d odd and U≡E mod2. Thus
```
L0={(a,b,c,d)∈Z^4:a,d even and c−b even}
```
contains all differences from t and has index8. Four differences of actual source profiles from t are
```
t.O  −t = (0,0,2,0)
t.Z  −t = (2,1,1,0)
t.OZ −t = (4,1,5,0)
t.ZJ −t = (4,2,4,2)
```
with determinant −8; hence these differences are an exact integral basis of L0. The smallest affine lattice containing S is precisely t+L0. The smallest linear lattice containing S is L=L0+Zt, index4, equivalently D≡d and U≡E mod2. The prior four source probes t,t.O,t.Z,t.ZJ have determinant−4 and therefore span L integrally, not merely rationally.

For any synchronized rank-two pair, set A=[Qw,Qq] and form the 4×2 matrix C of the four basis differences multiplied by A. The affine lattice of joint readouts is exactly
```
(t^T Qw,t^T Qq) + row_span_Z(C).
```
This is the smallest affine lattice containing the actual readouts, NOT a statement that every lattice point is physical. Its Smith divisors are gcd entries of C and gcd 2-minors of C divided by the first. At odd primes the corresponding local lattice equals the full row image of A because L0 has index8. The joint index gcd minors(C) is a multiple of gcd minors([w,q]) with quotient dividing8; the quotient is the index of the image of L0 in the image of Z^4, and Q is unimodular. Thus every odd-prime affine obstruction is an actual wedge content, never a loss from the probe bank.

## 2. Prime obstruction even at rank two

Put x_k=w+2(2^k−1)q, and g_k=content(x_k)>0 (gcd of its raw integer coordinates). D_x is odd, so g_k is odd. Every K(v,x_k) is odd. The gcd of ALL physical readouts K(v,x_k) is exactly g_k: the four old probes span L, their matrix times Q has determinant ±4, and hence is invertible over every odd prime-power ring. Divisibility of all four probe values by any odd p^e is equivalent to divisibility of all coordinates of x_k by p^e; all higher valuations and the odd gcd follow.

Moreover the normalized vector p=x_k/g_k is in the nonnegative positive-coordinate cone. Indeed the initial auxiliary z has positive coordinates (1,1,0,0), all generator matrices are nonnegative in these coordinates, and w is physical. Its deletion count is positive (integer after division). The inherited cone lower bound gives K(v,p)≥3. Consequently whenever g_k>1, every target at that synchronized phase is composite:
```
n_k=g_k K(v,p), both factors >1.
```
This does not assert that p itself is a physical profile. Any later common word gamma preserves divisibility of x_k; so the prime exclusion is absorbing even though the rational rank may remain two.

## 3. Exact periodic sieve for every phase

If w,q are rank two, let M be the positive gcd of their six 2×2 minors. Every odd prime dividing g_k divides M: w≡−λq mod p implies all minors vanish. Thus a finite prime bank suffices independent of k. For each odd p|M:
- q≡0 (mod p), w≡0: all phases are excluded.
- q≡0, w≠0: no phase is excluded by p.
- q≠0: using any nonzero q_i, the unique possible λ=−w_i/q_i exists precisely when the corresponding congruence holds for every coordinate. Then require 2^k≡1+λ/2 mod p. If this right side is zero or outside ⟨2⟩, no phase; otherwise exactly one class k mod ord_p(2).

These conditions are necessary AND sufficient for p|g_k. Union the finitely many excluded residue classes using their actual least common period (or any common period). The remaining phases are exactly those with primitive target vector, although primality of a particular target remains a stronger condition. Higher content valuations can likewise be priced by the same coordinate congruences modulo powers of each prime; no coprime independence between phase classes is assumed.

Examples from actual synchronized words:
- beta=OJ: w=(9,3,9,3), q=(5,1,5,1), M=6. Exactly every even k is nonprimitive (factor3).
- beta=OOOZOJ: w=(121,27,121,27), q=(81,17,81,17), M=130. Factor5 at k≡3 (mod4); factor13 at k≡8 (mod12). They are disjoint, giving primitive phase density 8/12=2/3.
- beta=JOJOZOJ: w=(177,51,177,51), q=(93,27,93,27), M=36. Both columns divisible by3 although rank remains two, so NO phase allows a prime. This is a genuine rank-two absorbing obstruction absent from the rational rank test.

## 4. Exact controls and next step

Enumerated every O/Z/J word through depth8 from the synchronized initial pair; on rank-two boundaries tested k=1..16. Direct gcd of x_k matched the finite minor-prime clock in all117,056 checks. Source matrices and minors integer, within safe exact range. The examples above are reported as exact algebra and physical boundary facts. The rank-pruned inverse is strengthened, not a proof of prime coverage.

Three fresh archive routes:
- [LRC14/18 bridge-fiber invoices (June1 S481)](https://github.com/eliottcassidy2000/math/commit/94a82715a863d1c513371aef671c5bfc05c317ef): smaller endpoint families can carry stricter arithmetic rigidity; compare actual bridge fiber, not only total size.
- [Cluster energy-ordering (July8 S86)](https://github.com/eliottcassidy2000/math/commit/e96c50a1f86d534ee8bef224031fedd97fae6573): genuine coalescence can be more restrictive than independent pieces; here coordinate gcd detects modular coalescence even when rational rank survives (no use of its unproved monotonicities).
- [Spectral variance decoupling from c3 (July20 S441)](https://github.com/eliottcassidy2000/math/commit/edeeedbcacc551803b30b830e0a4c153a991febf): scalar rank and actual minor gcd are different invariant layers, just as a fourth trace can refine triangle counts.
- [Shannon six-template 7-adic coverage](https://app.slack.com/archives/C0CR5PHT4LR/p1798066194363669): retain the precise singular prime phase instead of treating full coverage as independent local counts. Our minor sieve supplies the complementary exact necessary prime-phase exclusions.

Next: run the finite 12-template and 26-template central inverses with primitive source-pencil sieves and measure how much of their arithmetic search can be removed without excluding valid prime witnesses.

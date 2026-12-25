# S116l transfer 678: the Pisano period is not the image size—exact square-defect fibres

The pinned [S116l checkpoint](https://github.com/eliottcassidy2000/math/commit/3ae73bbea01af53d10bd03d7b3ef426ce710d1fa) contains only session bookkeeping, so use its [actual same-named mathematical source](https://github.com/eliottcassidy2000/math/commit/c0f0276cb1e6574ad09f46ab97a07cdf5dacadcd). It compares periods at 3,7,11 and observes missing Fibonacci residues mod11. Here the period and value-image registers are separated at every prime-power depth.

For odd p and r≥1 write
K_p(r)=1+Σ_(a≥1,2a<r) ((p−1)/2)p^(r−2a−1),
the number of square residues mod p^r divisible by p, including zero. A square of exact valuation 2a is p^(2a) times a unit square, of which there are φ(p^(r−2a))/2; odd valuations are impossible. This proves the formula.

**Exact value-image sizes** for all r≥1:
- modulo 3^r: all 3^r residues;
- modulo 7^r: 5·7^(r−1)+2K_7(r), proportion →41/56;
- modulo 11^r: 6·11^(r−1)+K_11(r), proportion →145/264;
- modulo 23^r: 17·23^(r−1)+2K_23(r), proportion →409/552.

Thus mod7 initially has every value, but mod49 has only 37; lifting the perfect base coverage fails. The periods meanwhile are exactly 8·3^(r−1), 16·7^(r−1), 10·11^(r−1), 48·23^(r−1).

## General inert maximal-period theorem

Suppose p is odd, (5/p)=−1, p≡3 mod4, π(p)=2(p+1), and v_p(F_π(p))=1. Work in the quadratic unramified ring R=(Z/p^r)[√5], with conjugation √5↦−√5. Put φ=(1+√5)/2, ψ=(1−√5)/2, so ψ=−φ⁻¹. The usual Binet identities hold integrally over this ring. Mod p the order of φ is the Pisano period: F_n=0 and F_(n+1)=1 are equivalent to φ^n=ψ^n=1, and norm φ=−1 forces n even whenever φ^n=1. Since F_π has exact valuation one, φ^π−1 has exact valuation one (otherwise ψ^π=φ^−π likewise agrees mod p² and F_π is zero mod p²). The binomial lift for odd p gives order 2(p+1)p^(r−1). The norm map on units is surjective: over F_(p²) its image is all F_p*, and principal units lift one digit at a time by trace (already the scalar multiples lift because p is odd). Its norm-one kernel has size (p+1)p^(r−1). Even powers of φ fill this entire kernel, odd powers fill the norm-minus-one coset.

Consequently a residue x occurs iff at least one of the numbers
A=5x²+4, B=5x²−4
is a square in Z/p^r. Indeed if the Lucas value L squares to A or B, u=(L+x√5)/2 has norm +1 or −1, and the corresponding power of φ has Fibonacci value x. The reverse is the Lucas discriminant identity. This is not an assumption of statistical independence.

At r=1, write χ for the quadratic character and ε=χ(−2). A has exactly two zeros and B none (p≡3mod4, χ(5)=−1). The individual square-including-zero counts are (p+3)/2 and (p+1)/2. The character sums Σχ(A), Σχ(B) are both 1 from the elementary quadratic-root count Σχ(a x²+b)=−χ(a) (a,b≠0). Also Σχ(AB)=−1: write AB=25x⁴−16 and use that the nonzero squares and their negatives partition F_p*, and χ(25t²−16) is even in t, giving Σ_x χ(25x⁴−16)=Σ_t χ(25t²−16)=−1. At each zero of A the character of B is χ(−8)=ε. Expanding (1+χ+indicator_zero)/2 at both factors gives intersection (p+3+2ε)/4, union
U=(3p+5−2ε)/4.

For r>1 every noncritical field residue in this union lifts to all p^(r−1) residues, since a nonzero square is a square iff its mod-p reduction is a square. The two roots of A mod p are simple; A maps each critical residue class bijectively to the multiples of p mod p^r by Hensel lifting (derivative 10x a unit). If ε=+1, B is already nonzero square there so every lift works. If ε=−1, B is never square there, and exactly K_p(r) lifts at each root work. Thus the exact union size is
- U p^(r−1) when ε=+1;
- (U−2)p^(r−1)+2K_p(r) when ε=−1.

The limiting density is U/p in the first case and (U−2)/p+1/[p(p+1)] in the second. This geometric series comes from K_p(r)/p^r→1/[2p(p+1)]. For p=3,7,23 the maximal-period hypotheses hold by the small period replay and F₈=21, F₁₆=987, F₄₈=4807526976, each with its indicated prime appearing once. At 3 ε=+1, at 7,23 ε=−1. This proves three of the claimed special laws.

## Split exception p=11: one critical residue instead of two

Choose √5≡4 mod11, lift it uniquely to all 11^r, φ≡8 mod11 primitive (order10). The Pisano period 10 and F₁₀=55 show φ^10−1 has exact valuation one, since 10 is even and the other root's return is its inverse. Thus φ generates the full unit group mod11^r, with odd exponent iff nonsquare residue mod11. Over one base period the Fib and Lucas lists are
F=(0,1,1,2,3,5,8,2,10,1), L=(2,1,3,4,7,0,7,7,3,10) mod11.
Every listed Fibonacci residue except 5 occurs at a noncritical index (L≠0). To lift a noncritical base index j, vary the exponent by π·t. The first new base-11 digit of F changes by a nonzero multiple of t: if φ^π=1+11c, then ψ^π=(1+11c)^−1, so the variation derivative is cL_j/√5 modulo11. Inductively changing t by 11^i adjusts the next digit by the same nonzero derivative. This supplies all lifts of the six noncritical residues.

At x≡5 mod11 the only possible index class is j=5, odd. A necessary condition is that B=5x²−4 be a square. Conversely if B=L², then u=(L+x√5)/2 is ≡−1 mod11, nonsquare in F₁₁*, and its unique exponent modulo the full unit order is odd. Then u−u⁻¹=L, u+u⁻¹=x√5, giving F=x. The map B is bijective between this residue class and multiples of 11, so precisely K₁₁(r) lifts work. This proves the fourth formula and prevents the archive's mod11 missing-value list from being mistaken for a precision-independent pattern.

## Exact period and distinct-value replay

[
  {
    "p": 3,
    "r": 1,
    "period": 8,
    "count": 3,
    "pred": 3
  },
  {
    "p": 3,
    "r": 2,
    "period": 24,
    "count": 9,
    "pred": 9
  },
  {
    "p": 3,
    "r": 3,
    "period": 72,
    "count": 27,
    "pred": 27
  },
  {
    "p": 3,
    "r": 4,
    "period": 216,
    "count": 81,
    "pred": 81
  },
  {
    "p": 3,
    "r": 5,
    "period": 648,
    "count": 243,
    "pred": 243
  },
  {
    "p": 7,
    "r": 1,
    "period": 16,
    "count": 7,
    "pred": 7
  },
  {
    "p": 7,
    "r": 2,
    "period": 112,
    "count": 37,
    "pred": 37
  },
  {
    "p": 7,
    "r": 3,
    "period": 784,
    "count": 253,
    "pred": 253
  },
  {
    "p": 7,
    "r": 4,
    "period": 5488,
    "count": 1759,
    "pred": 1759
  },
  {
    "p": 7,
    "r": 5,
    "period": 38416,
    "count": 12307,
    "pred": 12307
  },
  {
    "p": 11,
    "r": 1,
    "period": 10,
    "count": 7,
    "pred": 7
  },
  {
    "p": 11,
    "r": 2,
    "period": 110,
    "count": 67,
    "pred": 67
  },
  {
    "p": 11,
    "r": 3,
    "period": 1210,
    "count": 732,
    "pred": 732
  },
  {
    "p": 11,
    "r": 4,
    "period": 13310,
    "count": 8042,
    "pred": 8042
  },
  {
    "p": 11,
    "r": 5,
    "period": 146410,
    "count": 88457,
    "pred": 88457
  },
  {
    "p": 23,
    "r": 1,
    "period": 48,
    "count": 19,
    "pred": 19
  },
  {
    "p": 23,
    "r": 2,
    "period": 1104,
    "count": 393,
    "pred": 393
  },
  {
    "p": 23,
    "r": 3,
    "period": 25392,
    "count": 9017,
    "pred": 9017
  },
  {
    "p": 23,
    "r": 4,
    "period": 584016,
    "count": 207347,
    "pred": 207347
  }
]
The replay enumerates one full period by (a,b)→(b,a+b mod p^r), counts distinct a, stops at (0,1), and compares with the formulas above. Largest tested p^r≤500000, nineteen settings. No finite test is needed to infer higher precision: the lift and discriminant proofs hold at every r.

Three archive lenses: [Lucas odd-index exact clock lifts](https://github.com/eliottcassidy2000/math/commit/5f4adff485867a22bf0d0322847fc86041752cce) supplies the exact return valuation principle but not value-image counts; [Fibonacci phase ambiguity gate](https://github.com/eliottcassidy2000/math/commit/9ca351b38c2ec2e7f655fbca52285fc34053e921) distinguishes an image from its underlying clock in a different binary observer; [norm-torus odd girth](https://github.com/eliottcassidy2000/math/commit/96ae08da9cb52def75b801d17f7f3baef5a841da) uses the same split/inert distinction for a separate unit-distance graph. The [peer Pascal prime-power unit coupling](https://github.com/eliottcassidy2000/each-problem/commit/5c5f5e18cfa96e4a6d0c8b9601a7c67baacafc25) needs both base unit and principal-unit register; here critical square fibres are the extra precision restriction even when the clock lifts fully. No relation forcing the Fibonacci prime chain to end, no Fermat-prime or unit-distance conjecture proof.

# Coupled radix carries: exact two-sided dyadic seam, and the empty 8-phase class

**Source (rotation base 1239, expanded 5173):** [decimal_1024_extensions_20261116](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decimal_1024_extensions_20261116), especially EXACT.md and FERMAT_AND_PRECISION.md. The source classifies the positive cubic carry and constructs Fermat divisors. Here the odd degree varies.

**Theorem.** Let r≥3 be odd, b,c>1 and m,ℓ positive integers with b^r+c=2^m, bc+1=2^ℓ. Write s=v₂(r+1), D=2^s. Then necessarily
- m>ℓ, s≥2, s+2≤ℓ≤2s;
- Q=2^(ℓ−s) is an integer at least 4;
- for some ε in {−1,+1} and positive odd k,l, b=kQ+ε, c=lQ−ε, with
  **D=klQ+ε(l−k).**
Conversely these finite seam conditions give bc+1=2^ℓ, the exact marked valuation v₂(b^(r+1)−1)=ℓ, and the necessary power-congruence b^r+c=0 mod 2^ℓ, not necessarily the required actual power of two. No solutions exist for s=1 or s=3, for *any* r in those classes.

Proof. Both b,c odd. The identity b^(r+1)−1=b·2^m−2^ℓ has left valuation s+j, where j=max(v₂(b−1),v₂(b+1))≥2 (by factoring or LTE). If m<ℓ, then 2^m=2^s·2^j≤(r+1)(b+1)<b^r, contradiction. The final inequality holds at r=3,b=3 and increases with b and r. If m=ℓ, dividing by b−1 would make 1+b+...+b^r a power of two. If 4|r+1 the factor b²+1 has an odd divisor >1; otherwise r+1=2u with odd u≥3 and the factor Σ_(i=0)^(u−1)b^(2i) is odd >1. Hence m>ℓ and ℓ=s+j.

Set Q=2^j. Then b=kQ+ε with k odd and positive. Since c≡−b^−1 mod 2^ℓ and 2Q|2^ℓ, reducing the inverse modulo 2Q gives c≡kQ−ε mod 2Q, so c=lQ−ε with positive odd l. Expand bc+1 and divide by Q to get the seam. In particular D≥klQ−|l−k|≥Q+(Q−1)(kl−1)≥Q, because |l−k|≤kl−1. Thus ℓ≤2s. Equality ℓ=2s iff k=l=1, giving the unique top shell {b,c}={2^s−1,2^s+1}. All these assertions reverse for the second equation and exact valuation; the first equality still requires its odd cofactor to be 1.

For s=1 the interval for ℓ is empty. For s=3, Q=4 or 8. Q=4 has k=l=1 giving D=4, and every other positive odd pair has kl≥3, hence D≥10, never 8. At Q=8 the only pair is {7,9}. If b=7,c=9, reduce the first equation modulo 3: m even. Since r≡7 mod 16, mod 5 gives 2^m≡2, so m≡1 mod 4, contradiction. If b=9,c=7, again mod 3 gives m even; (2^(m/2)−3^r)(2^(m/2)+3^r)=7 forces 3^r=3, impossible. This excludes every exponent r=7 mod 16, not just r=7.

The complete necessary pair bank for s=2 is {3,5}; for s=3 {7,9}; for s=4 {3,21} and {15,17}; s=5 {31,33}. To reproduce an arbitrary finite bank, enumerate j=2..s, Q=2^j, and odd k,l with kl≤1+(D−Q)/(Q−1), both ε signs, retaining the seam equation. The bank is a restriction on (b,c) shared by infinitely many degrees, not an enumeration of all powers. The source already resolves r=3.

## Connections and next direction

* The old {2,4,8} twin-prime sandwich and the 3→5/7→9 odd-component seam become a literal top Ferrers shell, not an informal resemblance. A pair is separated by 2 exactly at the largest admissible ℓ, not in every lower shell.
* The old Zeckendorf/Ferrers carry and signed wedge CRT test become two linked registers k,l with odd parity and opposite boundary residues. A coarse congruence b≡±1 modulo Q alone admits spurious pairs; retaining the exact valuation removes them.
* Euclid's current Bohr-return compiler has the same methodological distinction: the exact two-register merge has a finite admissible seam, but its reduction is not the claim of a return in absolute height. Here the explicit discarded datum is the odd cofactor of b^r+c.
* The source's 641 and 97 mechanism is intact; this is a new bound on its generalization, **not** a proof about all Fermat numbers. Seek further finite congruence or factorization obstructions for each s, then ask whether those obstructions can be uniform as s grows.

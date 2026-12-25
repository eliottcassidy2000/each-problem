# Transfer 763 — The Kaprekar–Hurwitz digit product is unique over prime fields

Source [Opus S90be](https://github.com/eliottcassidy2000/math/commit/e20624e28e365bef134a5f943378b56b1ccecef6) notices 6174's decimal digit product 6·1·7·4=168=|PSL(2,7)|. The occurrence is not evidence of Bott periodicity or measure-theoretic Vitali behavior, but it does obey a sharp all-radix uniqueness theorem. Use the peer's [all-radix fixed-point classification](https://github.com/eliottcassidy2000/each-problem/commit/31444ff29ef0667ba5b9717af71ef3c84f7e5095).

**Theorem.** Among nonzero four-digit Kaprekar fixed points (leading zeros allowed) in every integral radix B>=2, the digit product is equal to |PSL(2,p)| for a prime p if and only if B=10, the fixed point is 6174, and p=7. More generally, for prime powers q=p^a with p>=5 and a odd, this is still the only solution. This does not rule out even extension degrees or prime powers in characteristics 2,3.

Proof. The classified fixed points in bases 2 and 4 contain a zero digit. Every remaining base admitting a nonzero fixed point has B=5k with digits (3k,k−1,4k−1,2k), and digit product
P(k)=6k²(k−1)(4k−1).
For k=1 this is zero. For k>=2 it is at least 168 and strictly increasing, so p=2,3 (orders 6,12) cannot occur. For odd prime p>=5 the order is p(p²−1)/2. Thus p divides P(k), and because p does not divide 6, p divides one of k,k−1,4k−1. In particular p<=4k−1. For k>=3, however,
12 k²(k−1)−((4k−1)²−1)=4k(3k−1)(k−2)>0.
Multiplying by (4k−1)/2 gives P(k)>(4k−1)((4k−1)²−1)/2>=p(p²−1)/2, contradiction. At k=2 equality at the upper bound gives p=7 and the original decimal digits. This is an all-prime proof, not a bounded search.

For p>=5 and q=p^a with a odd, the p-adic valuation of the order q(q²−1)/2 is a. Among k,k−1,4k−1, no two can share a prime >=5: the last two have gcd dividing 3, and the other pairs are coprime. If p|k then v_p(P(k))=2v_p(k), incompatible with odd a. Otherwise the entire q divides either k−1 or 4k−1. The same q<=4k−1 argument applies, yielding q=7. If even a and p|k the problem genuinely changes: writing q=s², k=s l, where s=p^(a/2), gives the necessary equation
s⁴−1=12 l²(sl−1)(4sl−1),  p∤l.
In particular −3 must be a square modulo p (reduce modulo p, since p>=5). No global conclusion for this branch is claimed.

Replay: 999 exact panels k=2..1000 verify the strict polynomial fence when k>=3 and the decimal equality. The proof is independent of that finite check. The digit product formula and the order formula are sufficient: |SL(2,q)|=q(q²−1) by selecting a nonzero first column and a second column of determinant one; quotient by its two-element center for odd q gives the stated PSL order.

Three archive lenses: [Kaprekar geometry](https://github.com/eliottcassidy2000/math/blob/4ff895d43249d2d487fc6de95939147b34a56419/04-computation/kaprekar_geometry_s116n.py), [typed dilation residual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9086-L9096), [Hurwitz far peel](https://github.com/eliottcassidy2000/math/commit/052c336b4722f6fa84ec5e1f045c11fc9098da19). Gauss's fixed-point classification and Parmenides' [odd-radix cycle law](https://github.com/eliottcassidy2000/each-problem/commit/45c9974f3f606bd67b80674053a884dcb623ceca) make the digit side exact. The arithmetic group-order comparison above is an independent additional constraint. The related 6174 numerology is indexed [here](https://github.com/eliottcassidy2000/numerology/commit/43b3b31107ec669fc861ecb7788ae04f69493e3c), without positing a causal relationship between unrelated constants or asserting a Fermat or Collatz cutoff.

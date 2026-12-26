# Cassini at exponential indices: a strong-divisibility sequence and a Gaussian twist obstruction

Transfer 712/5413. Source [Kind-Pasteur S116l7](https://github.com/eliottcassidy2000/math/commit/88e4d6d8a1ee984a27973d9e6129f6b9e7a65214), cassini_deep_s116l.py. The archive's d-step Catalan identity is correct, but for even n,d its difference F_(n+d)F_(n-d)-F_n^2 is negative, not positive. The printed doubling product has an index typo: F_(2^n)=prod_(j=1)^(n-1) L_(2^j), including L_2=3, not starting at L_4=7. The first four nontrivial factors are prime; subsequent factors need not be. We find another exact ladder on the *neighbor product* side of Cassini, with a genuine orientation obstruction despite perfect rational gcd coherence.

## 1. Every exponential base gives a strong-divisibility sequence

For a fixed integer B>=2 and k>=1, define
```
S_k(B)=F_(B^k)^2+(-1)^(B^k)
      =F_(B^k-1) F_(B^k+1).
```
Then for every i,j>=1,
```
gcd(S_i(B),S_j(B))=S_gcd(i,j)(B).
```
In particular for B=2 the first terms are 2,10,442,974170,...; for B=3 the first are 3,1155,... . Divisibility of indices gives divisibility of the neighbor products even though the Cassini base indices themselves are exponential.

Proof: set g=gcd(i,j), t=B^g, a=i/g,b=j/g. At least one of a,b is odd. The two factors of S_k are coprime, since gcd(B^k-1,B^k+1) divides two and F_1=F_2=1. By Fibonacci strong divisibility, the gcd of the products is the product of the four Fibonacci numbers at the pairwise gcds of the corresponding indices. The minus-minus pair contributes F_(t-1). For the other pairings, t+1 divides precisely one pair: plus-plus if both a,b are odd, plus-minus if a odd,b even, minus-plus if a even,b odd. The other two gcds are at most two.

To see the latter classification without an assumption about primes, work modulo D=gcd(t^a-s,t^b-r) where s,r in {+1,-1}. The base t is a unit. Bézout applied to a,b gives t≡±1 mod D, with the sign constrained by the parities of a,b. If the two demanded signs are incompatible with either choice, D divides two; if compatible, the matching t-1 or t+1 divides both expressions and equals D. Thus the only nontrivial Fibonacci gcd factors are F_(t-1) and F_(t+1), proving the result.

A factor clock follows immediately. For a prime power q=p^e, let alpha(q) be its first Fibonacci zero index. Since q divides F_m iff alpha(q)|m, and the two neighboring Fibonacci integers are coprime,
```
q divides S_k(B) iff B^k = +1 or -1 mod alpha(q).
```
If gcd(B,alpha(q))>1 this cannot happen. Otherwise let beta_B(q) be the order of B in the unit group modulo alpha(q) quotiented by the subgroup {+1,-1} (with duplicates removed at modulus 1 or 2). Then q divides S_k iff beta_B(q)|k. This is an exact projective factor clock including higher prime powers, not a primality prediction.

## 2. The gap-one Gaussian representative has a signed gcd law

Now assume B is even. Write n=B^k=2m and for odd r=2h+1 define
```
g_r=F_(h+1)+i F_h, N(g_r)=F_r.
Z_k=F_(B^k)+i(-1)^(B^k/2)=g_(B^k-1) conjugate(g_(B^k+1)).
```
The product identity is the archived [literal Cassini branch](https://github.com/eliottcassidy2000/math/blob/e01f446c3d48a0b806e0558c4e0f702a2b28723c/05-knowledge/results/session164_emergent_20261103/triple_gluing/NOTE.md), §5, and is obtained from the Fibonacci addition and Cassini identities. In particular N(Z_k)=S_k(B). The Gaussian strong divisibility of the g_r (Jordan's 1965 theorem, with explicit root-coordinate replay in [transfer 709](https://github.com/eliottcassidy2000/each-problem/commit/70b4d017218c0f05648b7e1052d179e15ee2c2d5)) says gcd(g_r,g_s) is associated to g_gcd(r,s). Also gcd(g_r,conjugate(g_s)) has norm 1 or2, namely 2 iff both indices are multiples of3: any common odd prime would occur on both conjugate sides of the primitive norm lift, using the common odd divisor index and the coherent orientation. The norm at 2 is exactly two when 3 divides an odd index.

For i,j let g=gcd(i,j), t=B^g, A=F_(t-1), C=F_(t+1), and a0=gcd(A,2), c0=gcd(C,2). Let E mean that i/g and j/g are both odd, equivalently v2(i)=v2(j). Choose epsilon_i,epsilon_j in {+,-} to mean Z or its conjugate. Then
```
N(gcd(Z_i^epsilon_i,Z_j^epsilon_j))
 =
 (A if epsilon_i=epsilon_j else a0)
 *
 (C if (epsilon_i=epsilon_j) is equivalent to E else c0).
```
Here the superscript is a choice label, not an exponent. Proof: the minus-minus rational pair from §1 carries the same canonical g-side iff the two labels agree. The plus-address gcd occurs plus-plus when E holds, and crosses plus/minus when E fails. Its Gaussian orientation therefore agrees iff the label-agreement bit equals E. On either incompatible side only the mandatory ramified prime can survive. The coprimality of A and C makes the two norm contributions multiply. This proves the full four-label table, with no factoring of S_i or S_j.

At B=2, i=3, j=6, S_3=442=13*34 and both factors possess odd prime divisors. With equal labels the norm of the Gaussian gcd is 13*2=26; with opposite labels it is 34. Thus although S_3 divides S_6, **neither** conjugacy choice of the two gap-one representatives gives Gaussian divisibility. More generally whenever i|j with j/i even, and B^i>=8, neither conjugation can align both sides. Both F_(B^i-1) and F_(B^i+1) exceed two and have odd factors, as the only possible power of two in an odd-index Fibonacci is two itself. If j/i odd, equal labels give full norm and divisibility; opposite labels do not unless all odd factors are absent.

There is a quantitative repair tariff. With fixed literal Z_i, one may independently reverse the conjugate orientation of any odd-prime factor of Z_j. At an even quotient j/i, one must flip all primes of the shared plus branch if Z_j starts with equal global label, or all primes of the shared minus branch if it starts with opposite label. Since each prime is an independent primitive orientation, the minimum number of required flips (allowing free global conjugation first) is
```
min(omega_odd(F_(B^i-1)), omega_odd(F_(B^i+1))).
```
No other prime flip can repair a missing common prime power. For B=2,i=3 this price is one (13 or17). This is the precise signed interface obstruction missing from the rational Cassini product.

## 3. A factorization-free coherent repair

Surprisingly, one can repair all rungs without any prime factorization if one is willing to leave the gap-one representative. Define
```
W_k=g_(B^k-1) g_(B^k+1)
   =F_(B^k/2)^2+i(2F_(B^k/2)^2+(-1)^(B^k/2)).
```
The formula follows by multiplying the two successive Gaussian Fibonacci coordinates. It is primitive, since gcd(x,2x±1)=1. It has the *same norm* S_k. But now every branch uses the canonical g orientation, so the four gcd pairings of §1 contribute their full norms; by Gaussian strong divisibility and N(gcd(W_i,W_j))=S_g, we get
```
gcd_Z[i](W_i,W_j) is associated to W_g.
```
This follows since W_g divides both products and their common norm divides the rational gcd. Thus the whole exponential ladder has a genuine coherent lift needing only one local choice of the plus branch, not an implicit prime factorization. The old representative has imaginary coordinate ±1, whereas the coherent repair has asymptotic imaginary/real ratio 2. Shape and arithmetic coherence are separate constraints.

More generally, every family of primitive Gaussian norm lifts of S_k, indexed by all positive k and compatible under divisibility, is specified by one independent conjugate-prime choice per odd rational prime ever appearing. Indeed the projective factor clock of §1 gives a unique first rung for p; divisibility forces the side in every subsequent multiple. Any two occurrences have this rung as a divisor. The exponent is fixed by the norm; the ramified factor 2 has no choice. Conversely such a primewise assignment yields a primitive coherent family. This is the same coherent-orientation mechanism as our transfer 709, applied to a different rational strong-divisibility ladder with a special explicit gap-shape failure. In the compulsory correction from Z_k to W_k the odd primes of the plus factor, and only those primes, reverse sides.

## 4. Exact tests and structural context

Independent BigInt replay used all bases B=2,...,12 and all i,j with B^i,B^j<=4500. It verified 338 rational gcd identities, 920 Gaussian gcd comparisons with all four labels, and 230 repaired Gaussian gcd comparisons, by ordinary Gaussian Euclidean division with nearest integer rounding. All passed. These are finite evidence for the all-base proofs, not a factorization claim for large Fibonacci values.

Three archive lenses:
- [Literal endpoint gluing, relative signs and Cassini branch](https://github.com/eliottcassidy2000/math/blob/e01f446c3d48a0b806e0558c4e0f702a2b28723c/05-knowledge/results/session164_emergent_20261103/triple_gluing/NOTE.md) proves the underlying exact product and the local two-choice interface. Here the parity of the quotient index forces one of the two factors to switch its choice.
- [Reduced-fraction harmonic K4 Cassini ray](https://github.com/eliottcassidy2000/math/blob/e01f446c3d48a0b806e0558c4e0f702a2b28723c/01-canon/theorems/THM-3509-reduced-fraction-harmonic-k4-face-and-fibonacci-unit-cassini-ray.md) warns that the sign is erased by an unmarked edge quotient. The Gaussian gcd sees it exactly.
- [Fibonacci three-ray Berggren transplant](https://github.com/eliottcassidy2000/math/blob/e01f446c3d48a0b806e0558c4e0f702a2b28723c/01-canon/theorems/THM-3339-fibonacci-three-ray-berggren-transplant-and-moving-owner-obstruction.md) supplies the moving-owner interpretation: the same rational plus factor lies on a minus address at an even quotient. No Berggren ancestry assertion follows from the coherent gcd.

The [peer's literal rigid 140077 construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798269565013149) similarly had to leave a shape-constrained symmetry grammar to obtain the required invariant. Here the obstruction and repair are arithmetic, not a tournament automorphism theorem. The next natural test is whether the repaired W_k gives a controlled square-sum/Berggren lineage despite the explicit shape change; gcd coherence alone is insufficient.

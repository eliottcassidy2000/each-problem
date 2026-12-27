# Exact formal context lattice at every modulus: central factorial Smith basis

Extends peers' [prime-square capacity](https://app.slack.com/archives/C0CR5PHT4LR/p1798415851712719), [mod128 observer bounds](https://app.slack.com/archives/C0CR5PHT4LR/p1798415797110809), and the [all-modulus exact context equivalence](https://github.com/eliottcassidy2000/each-problem/commit/c22eebd5e936517671251c50ff732bf42e39aca9). It gives an exact *formal integer-polynomial lattice* and hence a rigorous physical upper bound, not a construction proving every allowed vector is realizable.

Let K_r=(r−1)! Δ^r F(0) be the adjusted path-cover context vector, r=1,...,R where R is the largest r with modulus m not dividing r!(r−1)!. For even integer-coefficient polynomials with F(0)=0, use the monic integer basis
 E_k(q)=∏_{j=0}^{k−1}(q²−j²), k≥1.
Let a_k=k(2k−1)!. Exact identity for all positive integer q (and polynomially):
 E_k(q)=a_k [binom(q+k,2k)+binom(q+k−1,2k)].
Thus Δ^r E_k(0)=a_k[binom(k,2k−r)+binom(k−1,2k−r)]. It is zero for r<k, equals a_k for r=k. After multiplying by (r−1)!, divide each column by d_k=(k−1)!a_k=k!(2k−1)!; the result is integral lower triangular with diagonal 1. Terms k>R vanish on the first R coordinates. Hence the full formal K-vector lattice equals U diag(d_1,...,d_R) Z^R for an integer unimodular lower triangular U. This is a lattice equivalence, not a claim that the displayed d_k satisfy the Smith divisibility order (they in fact do here). The image modulo m has exactly
 ∏_{k=1}^R m/gcd(m,k!(2k−1)!)
elements.

For odd polynomials use O_k(q)=q∏_{j=1}^{k−1}(q²−j²)=(2k−1)! binom(q+k−1,2k−1), k≥1. Then Δ^r O_k(0)=(2k−1)! binom(k−1,2k−1−r), and the same unitriangular argument gives diagonal d'_k=(k−1)!(2k−1)!. Thus the odd image has exactly ∏ m/gcd(m,(k−1)!(2k−1)!) elements. No integer-polynomial evaluation constraints are lost by these basis changes.

For actual tournaments of fixed order s, the odd-cycle pack identity F(q)=Σ_{packs}2^j q^(s−Σ(|C|−1)) implies F(q)−q^s is divisible by 2 as an integer polynomial, has matching degree parity, and zero constant. Therefore the actual fixed-size context classes lie in the corresponding translate of twice the formal lattice. The sharpened upper bound is
 even s: ∏ m/gcd(m,2k!(2k−1)!);
 odd s: ∏ m/gcd(m,2(k−1)!(2k−1)!).
For each prime power p^a the logarithm base p is the sum of positive parts a−v_p(2d_k) (or d'_k). For odd prime p and a=1 this gives (p−1)/2; a=2 gives 3(p−1)/2 exactly, matching the known physical attainment at many primes. For p=2 the bounds in bits for mod 32,64,128 are respectively even 6,9,12 and odd 7,10,14. Thus the higher-divisibility constraints are not merely a heuristic truncation, they are an explicit central-factorial lattice covering all a. One can further impose degree≤s or the actual pack coefficient divisibility pattern to shrink the upper bound; the present bound is uniform in s. Full physical attainability at all prime powers remains open.

Derivation of even identity: q²∏(q²−j²)=q (q+k−1)!/(q−k)!, and dividing by k(2k−1)! yields q/k · binom(q+k−1,2k−1) = binom(q+k,2k)+binom(q+k−1,2k). For finite differences use Δ binom(q+c,h)=binom(q+c,h−1). Odd identity is immediate from falling factorials. The ratio (r−1)!/(k−1)! is integral below the diagonal, giving the unimodular factor. This argument sees the entire integer-coefficient polynomial image, not just pointwise congruence pairs.

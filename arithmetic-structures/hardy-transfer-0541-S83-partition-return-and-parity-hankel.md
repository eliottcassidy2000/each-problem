# Transfer 541 — S83: exact partition-return dynamics and a finite parity Hankel bridge

Archive source: https://github.com/eliottcassidy2000/math/commit/7a4dbdf73a956d4976f3e0d9f293180e72f9fa0a (S83,HYP-1161–1175). We make the archived p(5)=7,q(7)=5 duality precise, and separate its claimed universal arithmetic analogy from an exact parity-observer transfer.

Let p(n) count ordinary integer partitions and q(n) distinct-part partitions, with p(0)=q(0)=1.

## Complete dynamics of the two alternating maps

The only positive integers with q(p(n))=n are 1 and5. The only with p(q(n))=n are 1 and7. Thus the nontrivial two-arrow 5→7→5 genuinely is exceptional, not a truncation of a family of such exact returns.

Proof: p(7)=15>14. For every m≥8, p(m)−p(m−1) counts partitions of m without a part1 (append a1 to each partition of m−1). It is at least2, from the partitions (m),(m−2,2), so induction gives p(n)>2n for all n≥7. For a positive integer M, q(M)≥1+floor((M−1)/2), using the singleton plus all two-part distinct partitions. Hence q(p(n))>n for every n≥7. The exact n=1..6 values of q(p(n)) are 1,1,2,3,5,12. This finishes the first classification, and also proves F=q∘p strictly increases for every n≥6; n=2,3,4 go to1. The usual p(n)=n fixed points 1,2,3 follow similarly from p(4)=5 and p(n+1)−p(n)≥1 (the singleton), which proves p(n)>n for all n≥4.

For G=p∘q, any fixed point m must satisfy F(q(m))=q(m); hence m=p(1)=1 or p(5)=7. Moreover q(n) is nondecreasing (add one to the largest part, preserving distinctness), q(8)=6, and for n≥8, q(p(q(n)))>q(n). Monotonicity forces G(n)>n. The exact G values n=1..7 are 1,1,2,2,3,5,7. Thus all positive starts below7 except7 itself move to1, all starts≥8 increase without bound. Zero is sent to1 by either map. This is an exhaustive elementary dynamical classification, not a Collatz stopping-time theorem.

## Exact reciprocal parity and equal finite Hankel ranks

Use formal power series over F2:
 P(x)=Σ p(n)x^n=∏_(k≥1)(1+x^k)^(-1),
 Q(x)=Σ q(n)x^n=∏_(k≥1)(1+x^k).
So PQ=1. Euler's pentagonal theorem gives Q(x)=1+Σ_(k≥1)(x^(k(3k−1)/2)+x^(k(3k+1)/2)) over F2. This explicitly locates all the odd distinct-part counts, including positions 1,2,5,7,12,15,... . It does not locate all odd p(n).

For any series A and its reciprocal B with constant term1, let H_A^(r) be the leading r×r shifted Hankel matrix, entries a_(i+j+1), i,j=0,...,r−1. Let T_A^(r) be lower triangular Toeplitz with entries a_(i−j) for i≥j. There is an exact finite congruence over the coefficient ring:
 H_A^(r) = −T_A^(r) H_B^(r) (T_A^(r))^T.
Proof: the bivariate generating series of the shifted Hankel array is (A(x)−A(y))/(x−y). For reciprocals this equals −A(x)A(y)(B(x)−B(y))/(x−y), and coefficient comparison at i,j<r gives the identity. The lower-triangular Toeplitz factors have diagonal1, so are invertible integrally over the coefficient ring. Applying to P,Q over F2 proves rank H_P^(r) = rank H_Q^(r) at every finite r. This is a named reversible observer transfer, even though p and q compositions on numerical arguments are overwhelmingly not inverse functions.

An explicit unbounded memory consequence: successive positive pentagonal indices k(3k+1)/2 and (k+1)(3k+2)/2 differ by d=2k+1. Between them q(n) is even. In H_Q of size r=(k+1)(3k+2)/2 take rows starting at k(3k+1)/2 through that row plus d−1 and columns0..d−1. Its d×d antidiagonal is1 and every entry strictly above that antidiagonal is0. Its determinant is1 over F2. Hence rank H_P^(r)=rank H_Q^(r)≥2k+1. By monotonicity of the leading ranks this gives Ω(sqrt r) at all large r. No uniform finite-dimensional linear time-state recurrence can generate the partition parity tape: a scalar output of a state transition of dimension D has every shifted Hankel rank ≤D by the observable/reachable factorization. The true rank may be much larger; the bound here suffices and is explicit, not inferred from a finite sample. This is another exact parity information obstruction analogous to the XOR/Gilbreath observer discussion, not a proof about actual consecutive prime gaps.

## Finite replay

Exact integer partition DP to n=1000 verifies every pentagonal parity bit, and independently equates the shifted Hankel ranks for p,q at every size1..128. At sizes16,32,48,64,80,96,112,128 the ranks are16,32,47,64,80,95,112,128. These are diagnostics, not a claim of universal near-full rank. The displayed alternating-map classification is all-order and elementary.

Three archive roots:
- https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac separate Lucas/Mersenne returns: a numerical return is a real fixed-point test rather than a universal inverse law.
- https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8 witness-denominator leverage: preserve the antidiagonal witness before taking a state quotient.
- https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95 two-read Vandermonde extraction: the two triangular Toeplitz factors are named invertible coordinates, not a heuristic rank analogy.
Peer comparison: Weil's prime-memory state theorem https://github.com/eliottcassidy2000/each-problem/commit/317df5af114a51737221a2425ff3d78a3e84486e gives a finite width per fixed modulus for an unrelated head operator. Here even characteristic two admits no finite fixed linear state for the entire parity tape. No global open conjecture is resolved.

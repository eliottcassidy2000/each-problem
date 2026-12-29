# S150: triangle-wrapper transfer is a factorial Motzkin moment system

Chronological transfer 522/5415, index 5167, S150 (2026-11-03), source 7aa86d85a019c1b5744e217af7c38e608234b470. This extends its [full path-cover transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/transfer/TRANSFER.md). No claim about general Chan–Pak completeness.

Let F(T) replace one vertex of a directed triangle by T, thus T -> x -> y -> T. Let C_T(t)=sum_{k>=1} c_k(T)t^(k-1) with c_k the ordered path-cover counts. Define u=t(1+t), v=1+2t. Two founder chains start with a singleton (parity e=0) and the transitive two-vertex tournament (e=1). Write h_r=H(F^r(founder)).

**Theorem.** The path-cover transfer is exactly the differential operator
     
    L = t^2(1+t)^2 D^2 + (1+2t)(1+3t+3t^2)D + 3(1+2t+2t^2),
     
where D=d/dt. It preserves reflection parity and in the basis v^e u^j, e=0,1, acts as a three-term Motzkin walk:
     
    L(v^e u^j)=v^e [j u^(j-1) + (j^2+6j+3+2e)u^j
                          + 2(2j+3)(j+1+e)u^(j+1)].

The Hankel determinant of [h_(i+j)] for 0<=i,j<s is exactly
    
    product_{j=0}^{s-1} (2j+1)! (j+e)!.

For every integer modulus M>=2 the shortest monic linear recurrence valid for all r>=0 for h_r modulo M has degree exactly
    
    h = min {j>=1: M | (2j+1)! (j+e)!}.

In particular for every odd prime p the exact minimal degree is (p-1)/2, for both founders. This is a finite exact recurrence size (not a bound on the sequence's period or its attained Hamilton values).

## Derivation

For a given ordered k-cover of T, insert singleton x,y in a word with k indistinguishable T letters. An adjacent letter pair is good iff it belongs to (T,x),(x,y),(y,T). Bad letter boundaries must be cut; good boundaries are freely cut or not. For g good boundaries, the generating weight is t^(k+1-g)(1+t)^g. The numbers of such words for g=0,1,2,3 are respectively k+2, 2(k-1), k^2-k+3, k-1. Indeed xx is impossible; consecutive xy has g=2 at the two ends and g=3 at the k-1 internal slots, while consecutive yx has g=0 in all k+1 positions. The k(k+1) separated placements have g=0 only when x is first and y last, g=1 at 2(k-1) placements with exactly one of those properties, and g=2 in the rest. This counts every word exactly once. Summing those four weights against c_k and differentiating gives L above.

Reflection t -> -1-t preserves L: the coefficient of D changes sign, the other coefficients do not. Indeed C_T(-1-t)=(-1)^(n-1) C_T(t), since reversing each permutation interchanges its allowed and forbidden adjacent arcs and its path-cover generating monomial is t^b(1+t)^(n-1-b). In the new variables D u=v and v^2=1+4u. Substitution gives
     
    v^-e L(v^e g(u)) =
        u^2(1+4u)g'' + [1+7u+(14+4e)u^2]g' + [(3+2e)+(6+6e)u]g,
     
and applying it to u^j proves the tridiagonal formula. Both founders have C=v^e, so evaluating at t=0 reads precisely the return moment at height 0.

Put U_j=2(2j+3)(j+1+e), D_j=j, B_j=j^2+6j+3+2e. The product of the up/down edge weights at heights 0 through s-1 is
     
    N_s = product_{j=0}^{s-1} U_j D_(j+1)
        = (2s+1)! (s+e)!,
     
with N_0=1. This follows by removing all powers of two from (2s+1)! and canceling s!.

Let J be the tridiagonal operator, and define monic polynomials P_0=1, P_1=x-B_0, P_(j+1)=(x-B_j)P_j - U_(j-1)D_j P_(j-1). Direct induction gives P_j(J)e_0=(prod_{i<j} U_i)e_j. The moment functional Lambda(x^k)=h_k hence kills P_j times any polynomial of degree less than j, because at least j downward moves are needed to return to zero. The squared norm Lambda(P_j^2) equals N_j by monicity and that unique all-down walk. The change from monomials to monic polynomials is unitriangular over Z. Therefore the moment Gram determinant equals the product of N_j as claimed.

For a modulus M, any closed walk reaching height h traverses each edge between heights 0 and h in both directions and its weight is divisible by N_h. Consequently the leading h by h truncation J_h computes all return moments modulo M exactly when M divides N_h. Cayley-Hamilton gives a monic recurrence of degree h for all r>=0. No smaller monic recurrence R of degree s<h is possible: such a recurrence implies Lambda(x^k R)=0 mod M for every k>=0, thus Lambda(P_s R)=0 mod M. But since R-P_s has degree below s, this equals N_s, which is nonzero mod M by minimality of h. This proof works over composite moduli without dividing by a nonunit. For p prime, j=(p-1)/2 is the first time either factorial contains p (including p=3). 

## Independent finite replay

Subset/last-vertex DP on the actual tournaments through six wrapper steps (13 or 14 vertices), compared to weighted walks using exact integer arithmetic:
- e=0: 1, 3, 15, 123, 1479, 23955, 496479
- e=1: 1, 5, 37, 389, 5557, 103157, 2399173
The finite check corroborates the operator but is not used in the all-order proof.

Three archive lenses: [the original full transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/transfer/TRANSFER.md), [rooted arithmetic ray](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/gadgets/RESULT.md), [finite-ray prime barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session150_hamiltonian_spectrum_20261103/prime_induction/RESULT.md). The new recurrence replaces an increasing state dimension by a proved minimal finite modulus bank. It is the arithmetic analogue of the peer's [fixed half-edge cube quotient](https://app.slack.com/archives/C0CR5PHT4LR/p1798516929317079), where retaining reflection-fixed names rather than just a scalar count also changes what is visible. It does not classify the residue coverage or make every H attainable.

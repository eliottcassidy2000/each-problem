# Paley character Smith distribution and Fisher metric

Status: exact transfer of classical Jacobi-sum Smith computation to the signed character matrix (including skew Paley tournaments), with an exact finite-size Fisher-information correction. Not a Chan–Pak solution.

Prompt: Euclid's prime-power character matrix calculation (seminar https://app.slack.com/archives/C0CR5PHT4LR/p1798818578666439). Primary source: Chandler–Sin–Xiang, [The Smith and critical groups of Paley graphs](https://people.clas.ufl.edu/sin/files/paley4.pdf), Corollary 3.3, Theorem 3.4 and §4. Their graph Laplacian computation provides the classical carry method; the signed matrix argument below applies for q≡3 mod 4 as well.

## Exact Smith polynomial
Let q=p^f, p odd, m=(q−1)/2, a=(p−1)/2. Write S_xy=χ(y−x), χ quadratic and χ(0)=0. For the q−1 nonzero Smith entries, let H(z)=Σ_j multiplicity(p^j)z^j. Then

H(z) = tr(M(z)^f) − 2z^f,  M(z)=[[a+1,az],[a,(a+1)z]].

There is one further zero Smith entry. In particular H(1)=q−1; H(0)=(a+1)^f. This gives every intermediate elementary divisor, not just extreme multiplicities.

Proof. Work over the unramified degree-f extension of Z_p, which preserves Smith valuations. Its Teichmüller character ω has order q−1, and the characters e_j(x)=ω(x)^(-j) for x≠0, extended by zero at x=0, together with the origin vector form a basis (multiplicative Fourier determinant a unit because q−1 is prime to p). For j≠0,m substitution y=xu shows S e_j is ε J(ω^(-j),χ)e_(j+m mod q−1), with ε=χ(−1); the origin component is zero by character orthogonality. On e_origin,e_0,e_m, the images are ε e_m, −ε e_m, (q−1)e_origin−e_0 respectively. This block has two unit Smith entries and one zero. Stickelberger's Gauss/Jacobi sum valuation formula gives the other valuations as (s_p(j)+s_p(m)−s_p(j+m mod q−1))/(p−1), exactly the number of cyclic carries. The non-p part is trivial: on the zero-sum module S²=ε(qI−J), hence over any local integers away from p, S is invertible on that module and kills constants.

Adding m contributes digit a at every base-p position. Transition counts from incoming to outgoing carry 0 or 1 are a+1,a; a,a+1. Weight outgoing carry by z. The trace enumerates cyclic carry words with weights; j=0 and j=q−1 contribute respectively 1 and z^f, j=m contributes 1+z^f (two cyclic representations of zero), other digit words have unique cyclic carries. Remove these four terms, restore the two units from the trivial block. This proves H.

Examples exponents 0,...,f:
p=3,f=3: [8,6,6,6]; p=3,f=5: [32,40,50,50,40,30]; p=7,f=3: [64,108,108,62]. Replayed integer digit sums against polynomial multiplication for p=3,5,7,11 and f=1..5.

## Exact Fisher information
Choose uniformly among the q−1 nonzero entries, including units. Let V be its exponent. Tilt by p^(-s V); Fisher information for s at 0 is (log p)^2 Var(V).

The unsubtracted trace has q+1 cyclic words. After marginalizing the digits, the carry states form a binary ring Markov weight with transition matrix M(1)/p; eigenvalues 1 and 1/p. The state spin σ=2carry−1 has mean 0, and for positions at distance d its correlation equals (p^(-d)+p^(-(f−d)))/(1+p^(-f)), by inserting diag(−1,1) twice in the trace, which swaps the two orthonormal eigenvectors. Therefore the trace distribution has mean f/2 and variance f(p+1)(q−1)/(4(p−1)(q+1)). Removing two atoms at exponent f gives

E V=f(q−3)/(2(q−1)),
Var V=f(p+1)/(4(p−1))−f²(q+1)/(2(q−1)²).

The last correction is forced by the marked boundary block. Equivalently the real parameter tilt has partition H(p^(-s)), and the information metric is its log second derivative. This is a concrete information-geometric register carried by integral tournament symmetry, not the complex eigenvalues alone of arbitrary tournaments. For fixed p and f→∞ the per-digit information tends to (log p)^2(p+1)/(4(p−1)). The finite-state transfer also describes the variance correction without requiring full arithmetic factorization of q−1.

Archive: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [Pascal mass](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122), [finite Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df).

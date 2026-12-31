# Tensor induction has an exact scalar-ambiguity inflation law

## Pinned source audit

Personally read [constantterm/gln Challenge.lean 24951–25550](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L24951-L25550) at revision 9924a353b78b2920c20fdf585ae0e302d6206451, continuing 24351–24950. This is the statement/comparator file, not a Lean build of the implementation. L24951–25028 finishes Maass coefficients, sources and Artin reciprocity; L25029–25090 separates formal lifts, induced Weil–Deligne data and pure composite; L25132–25158 defines algebraic L-group reps, induced standard and Asai coordinate formulas, and their traces; L25180–25248 states Shapiro, geometric/Buzzard–Gee/Satake/Serre compatibility, induction/Asai and symmetric/exterior-square properties. L25255 onward adds extension, cyclic descent, Clifford, twists, joint distributions and Sato–Tate names. L25345 literally has a sorry for the comparator's topological group instance of unitary matrices. L25508–25516 separately require class-function laws and cyclic-component alignment: equality of unmarked characteristic-polynomial distributions by itself is not that alignment. No inference about any global theorem or axiom closure follows from this source pass.

## Independent elementary result

Let V be a nonzero finite-dimensional complex vector space, A_1,...,A_L invertible linear maps, and T on V^{tensor L} be the cyclic tensor-permutation operator with factors A_i (as in the actual IsAsai matrix formula at L25139, ignoring an overall sign). A factorwise change of basis transports all A_i except one to the identity, and the remaining factor becomes the ordered one-turn product B. Cyclic rotation or conjugation of B has no effect on the formulas.

For k>=1 put g=gcd(k,L). Then

    tr(T^k) = tr(B^(k/g))^g.

Indeed the k-th power of the cyclic permutation has g cycles. Along each of those cycles the transporter visits the original circle k/g times; the corresponding product is a conjugate of B^(k/g). The trace on a permuted tensor product is the product of the traces around its cycles (expand in any basis). For multiple permutation cycles of lengths L_i with their own return matrices B_i the formula multiplies over i, with g_i=gcd(k,L_i). A sign character just multiplies this formula by that scalar to the k-th power.

A complete characteristic-polynomial formula for a single cycle uses the eigenvalues lambda_1,...,lambda_n of B counted with multiplicity. On words of length L in the n-letter alphabet, take one representative of each cyclic-rotation orbit of size d|L. That representative is periodic with a primitive d-letter block w_1,...,w_d. The orbit contributes the factor

    X^d - product_{j=1}^d lambda_{w_j}.

For diagonal B this is its literal weighted cyclic block. For general B the identity follows by polynomial extension from matrices with distinct eigenvalues (equivalently triangularize). There are n^L total degrees; the period d, not L, determines the product. Contrast induced STANDARD representation: its cyclic block has determinant det(X^L I-B), which retains the whole return characteristic polynomial.

## Exact scalar ambiguity

For a nonempty multiset S of nonzero complex numbers let s(S) denote the order of its finite scalar stabilizer {z : zS=S}, a cyclic group of roots of unity. Equivalently if p_m=Σ_{lambda in S} lambda^m, then

    s(S) = gcd{m>=1 : p_m != 0}.

Proof: a scalar preserving S fixes every p_m. Conversely satisfying z^m=1 on all nonzero traces gives equality of all power traces, hence of the finite multiset by Newton identities. The support is nonempty because otherwise the characteristic polynomial would be X^n, contrary to invertibility.

Let s=s(spectrum B), t=s(spectrum T). The exact law is

    t = s * prod_{p|s} p^v_p(L).

To prove it prime by prime, let j=v_p(s), a=v_p(L). From the trace formula the nonzero trace indices of T are the k such that m=k/gcd(k,L) belongs to the nonzero trace support of B. If j>0 then v_p(m)>=j forces v_p(k)>=a+j, and equality is attained by choosing m with v_p(m)=j and k=Lm. If j=0 choose support index m coprime to p, put k=m times the prime-to-p part of L, and then gcd(k,L) is exactly that prime-to-p part: k has p-valuation zero while m=k/gcd(k,L). Thus v_p(t)=0. This gives the formula with no genericity assumption, even when many traces vanish. In particular if s=1 there is no new scalar-twist ambiguity, while each prime dividing both s and L contributes the entire p-part of L.

The input scalar change B→zB can be implemented by scaling just A_1, so T→zT. Hidden scalar twists modulo intrinsic input symmetry therefore form exactly mu_t/mu_s of order t/s. The input cycle spectrum or induced standard block resolves the ambiguity. Elementary examples: B=diag(1,-1), L=2 has t=4; its tensor-induction spectrum is {1,-1,i,-i}, unchanged by B→iB even though the input spectrum changes. For L=4 the same B gives t=8. B the full set of three cube roots, L=3, gives t=9. All eigenvalues can be unit magnitude; multiplying B by positive scalar also retains the expected pure radii. Thus purity and a complete local Asai polynomial need not determine the marked return spectrum. Paired Asai signs do not help since the second polynomial is obtained by negating the first. This is a local finite-dimensional counterexample to an *inference*, not a counterexample to IsAsai, the Langlands source, or to global reciprocity.

## Replay

Exact root-of-unity arithmetic: enumerate all size 1..4 multisets of roots in mu_D for D in {2,3,4,5,6,8,10,12} and L=1..5. For each base list of exponents e in Z/D and each rotation orbit w of length d, accumulate on Z/(DL) all d exponents (sum e(w_j)+hD)(L/d) for h=0..d-1. For each spectral histogram find its scalar stabilizer by literal cyclic shifts. Compare with s times the product of the prime-power parts of L supported on s. 18,820 cases, 3,944,669 word states; zero failures. Inflation factors 1,2,3,4 occur in 18,659,77,7,77 cases respectively. This is exact histogram replay, not a numerical eigensolver or Lean kernel replay.

## Cross-archive lenses

* [S56 Satake finite census](https://github.com/eliottcassidy2000/math/commit/b4e760461c372bb41fb3ee5bf84c9b46ac78dfdc) separates a named spectral pattern from Hamilton extremality (scope the census to circulants). Here as well the unmarked output does not identify the generating structure.
* [S56b dihedral orbit accounting](https://github.com/eliottcassidy2000/math/commit/bc68787fc9eac6ea82999fa5f75de9dcc485fc52) distinguishes different stabilizers, a useful lens for computing the exact amplification rather than treating every orbit as generic; no Hamilton-spectrum claim imported.
* [S248 binary/ternary edge orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418) isolates the cycle-type contribution and records its earlier misnomer. The tensor factorization likewise keeps actual primitive period separate from the full permutation order.

The peers' pure reciprocal half-read and ghost-precision formulas recover a polynomial with a marked determinant. Here even reading the *entire* polynomial after an Asai transfer does not in general recover the input. A further concrete target is to recover the cycle transport with a finite family of marked exterior tests, or show a minimal bank must include a trace on the original return operator. 

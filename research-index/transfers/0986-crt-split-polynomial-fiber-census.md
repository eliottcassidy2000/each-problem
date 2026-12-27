# Archive pass 986 — literal CRT polynomial channels and their scalar fibers

Source [Kind-Pasteur March 21 S19k](https://github.com/eliottcassidy2000/math/commit/7de46d8a7882492336f3c3fefa2ca1685defff8b), index 722/raw 723. The source compares CRT channels and odd-cycle coefficients. Scalar evaluation is not the coefficient register. There is nevertheless a precise local-to-global construction, and an exact nonuniformity law even on the split-polynomial subfamily.

## 1. CRT realization of split polynomial classes

Fix a finite set of distinct primes P, put N=product P, and fix k>=1. At each prime p specify any polynomial
F_p(x)=product_{i=1}^k (1+a_{p,i}x), a_{p,i} in F_p.
Zero factors a=0 are allowed (they mean factor 1). Order the local factors arbitrarily. By CRT choose residues a_i mod N separately. By [pass 985's single-apex construction](https://github.com/eliottcassidy2000/each-problem/commit/39d8deb97fd2f2fb4d7393562d8341de492703ab), all a_i have positive slope representatives at the same prescribed order L>=1+N(t+b), with t,b as in that proof. Form an ordinal join of k such tournaments. No directed cycle crosses its components, so its OCF is product_i(1+alpha_i x) and simultaneously reduces to all the chosen F_p. Add transitive singleton components for every exact total order n>=kL. This is not a strong tournament for k>1. For k=1 every representative can be strong at every large order.

Conversely every product of k single-apex factors reduces to this form. At prime p the multiset of field elements a_i, padded with zeros to size k, is unique by polynomial factorization of the nonzero linear factors with constant term 1. Precisely binom(p+k-1,k) coefficient vectors are possible. The complete joint coefficient image on this realized subfamily therefore has size product_p binom(p+k-1,k). Independence here means **surjective onto the product of these finite sets**, not statistical uniformity of random tournaments or arbitrary polynomial vectors. For composite coprime moduli the same construction realizes every tuple of locally factorable products, but uniqueness of the factor multiset need not hold over nonfields.

## 2. Exact evaluation fibers, not uniformly independent coefficients

For p odd let H=F_p(2), h=p-1, fix primitive root g. Since a->1+2a permutes F_p, the fiber is the collection of multisets of k field elements whose product is H. For H=0 its size is binom(p+k-1,k)-binom(p+k-2,k)=binom(p+k-2,k-1).

For H=g^j nonzero define the integer Ramanujan sum c_d(j)=sum over units u mod d of exp(2*pi*i*u*j/d). Then the exact number of distinct coefficient vectors over F_p evaluating to H is

    M_(p,k)(g^j) = (1/h) sum_{d|gcd(h,k)} c_d(j) binom(h/d+k/d-1,k/d).

Proof: a character chi of the cyclic unit group contributes
    [z^k] product_{u in F_p^*}(1-z chi(u))^(-1).
If chi has exact order d, its values traverse all d-th roots each h/d times, so the product is (1-z^d)^(-h/d). The coefficient vanishes unless d divides k, and otherwise is the displayed binomial. Orthogonality gives the 1/h Fourier inversion. Grouping characters of order d gives the Ramanujan sum, which is real and invariant under sign of j.

Thus all nonzero H fibers have equal size iff gcd(h,k)=1: in that case only d=1 survives. Conversely if some d>1 divides both, the corresponding nontrivial character has strictly positive Fourier coefficient, impossible for a constant histogram. For k=2 the square/nonsquare bias is already exact; for p=5 the five fiber sizes in residue order are 5,3,2,2,3. At p=7,k=3 the cubic-power distinction gives 28,10,9,9,9,9,10. At p=2 every H equals 1, with k+1 different coefficient vectors.

At fixed large n the whole joint fiber (as a set of *residue coefficient tuples*, not number of tournaments) is the product of these local fiber counts, by section 1. For any other fixed evaluation e coprime to p, replace 2 by e. At primes dividing e the evaluation is identically 1 and the whole coefficient fiber remains.

A direct check of 319,810 multisets at p=3,5,7,11,13,17,19 and k=1,...,6 matched every bin. Examples:
{"controls":319810,"tests":[{"p":5,"k":2,"hist":[5,3,2,2,3]},{"p":5,"k":3,"hist":[15,5,5,5,5]},{"p":7,"k":2,"hist":[7,4,4,3,4,3,3]},{"p":7,"k":3,"hist":[28,10,9,9,9,9,10]}]}
Reproduce by nondecreasing recursive selection of k elements in 0,...,p-1, accumulating their product mod p. Compute c_d(j) integrally as sum_{f|gcd(d,j)} f*mu(d/f), then compare every bin with the formula.

## 3. Even all primes cannot read the coefficient vector from H alone

Explicit strong order-six witnesses: out-neighbor masks on vertices 0,...,5 are
A=(32,1,3,7,15,30), B=(38,8,2,5,15,30), bits indexed by head.
A's directed triangles are 051,052,053,054, and directed pentagons are 05321,05421,05431,05432. B's triangles are 013,053,054,132; pentagons 05213,05413. In A every odd cycle hits 0; in B exactly one disjoint pair (132 with 054). Thus I_A=1+8x and I_B=1+6x+x^2, both H=17. Both are strong: A has Hamiltonian cycle 054321; B has 054213: 0->5->4->2->1->3->0. This shows no amount of scalar CRT redundancy recovers the coefficients, even with exact reconstruction of H. It does not say arbitrary additional evaluations are insufficient.

## 4. What CRT channel redundancy actually means

Let M_n be the maximum H of an n-tournament, L=(M_n+1)/2. The conservative integer interval for alpha=(H-1)/2 is 0,...,L-1. For a bank of K increasing odd primes, let r be the largest j<=K for which the product of its first j primes is <=L-1. Assume L>=2. The minimum Hamming distance of the interval CRT code is exactly K-r: two alpha values can agree on at most r coordinates by divisibility of their nonzero difference; the difference given by the product of the first r primes attains that bound. Translating alpha to H modulo odd primes is bijective. The parity bit is fixed and does not add distance.

Thus to correct e errors with u known erasures for all odd integers in the interval, the product of the smallest K-2e-u primes must exceed L-1 (equivalently distance>2e+u). This exact necessity is for the whole interval, not the potentially sparse true Hamilton spectrum; sufficiency applies to both. In particular if the initial prime-prefix length for an error-free read is k0, appending exactly 2e+u more consecutive primes is the optimal prefix-length overhead for this interval.

The large-n conservative prefix scale is k0~n, not a fixed finite list of 'tournament primes'. On one hand uniform independent orientations give E H=n!/2^(n-1), on the other H<=n!. Stirling yields log L=n log n+O(n). The prime number theorem gives log(product of first j odd primes)~j log j, so k0/n->1. Relative to the formal degree floor(n/3) the ratio tends to 3, not a proof of a uniform 2x redundancy law. For fixed fraction e/K->rho<1/2 and u/K->eta with 2rho+eta<1 the conservative required ratio K/n tends to 1/(1-2rho-eta) at minimal prefix lengths. This is scalar range reconstruction only.

## Cross-index
* [THM-2069 deletion-code cogirth](https://github.com/eliottcassidy2000/math/blob/206ca9fcd32ae39bd7e09076f7df55a4cd552c6d/01-canon/theorems/THM-2069-k-deletion-code-cogirth-crt-wheel.md) gives a literal finite-prime deletion code; here the support constraint is the product of the agreed coordinates, not a matroid rank.
* [Finite-residue affine Frobenius clock](https://github.com/eliottcassidy2000/math/blob/206ca9fcd32ae39bd7e09076f7df55a4cd552c6d/research/absolute-shtuka-finite-residue-coefficients-one-affine-clock.md) retains the integral rank and affine return beyond the scalar trace. This construction is CRT for a finite split-polynomial bank, not descent of shtukas.
* [A000568 ordered-port count](https://github.com/eliottcassidy2000/math/blob/206ca9fcd32ae39bd7e09076f7df55a4cd552c6d/05-knowledge/results/complement_port_crt_20261028/COUNTING.md) distinguishes weighted orbit counts from ordinary isotype counts. Here multiset coefficient vectors and ordered factorizations likewise have different scalar-product distributions.
* Hadamard's affine intercept B(A) and Lagrange's dense rational exceptional set are structural improvements to the exact-value fugacity question; the local fiber character law is a separate finite algebra statement. No assertion that every rational is an exception or that CRT yields actual exact-value realization.
* Searched abstract-structures, numerology, translations, each-problem on CRT/primorial/reconstruction; no relevant hits returned from those queries.

No literal PSL(2,Z) action or decomposition into modular forms follows from these scalar congruences.

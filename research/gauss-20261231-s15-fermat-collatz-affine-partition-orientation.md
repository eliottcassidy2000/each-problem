# Marked inverse trees, Fermat congruence quotients, and the orientation ladder

Status: elementary proofs, restricted constructions. Neither Collatz, the Fermat-prime conjecture, nor Chan–Pak is resolved. This is the transfer of kind-pasteur 2026-07-05 S15 (multi-fold ladder), with the owner's new poset/3→5 prompt.

## 1. Actual inverse branches realize a full finite congruence action

Let m=F_n=2^(2^n)+1, n>=1, L=2^(n+1). All nontrivial divisors d|m satisfy ord_d(2)=L: 2^(L/2)=-1 mod d and 2^L=1, so the order, a divisor of the power of two L, cannot be smaller. Also gcd(m,6)=1 and gcd(L,3)=1.

An accelerated inverse Collatz branch from positive odd y is B_k(y)=(2^k y-1)/3 if integral, positive and odd. Require 3∤y and 3∤B_k(y) to continue. For any exponent class a mod L with parity satisfying 2^a y=1 mod 3, choose a representative 1<=a<=L. Among k=a,a+L,a+2L the three values 2^k y mod 9 are precisely 1,4,7, because 2^L has order three modulo 9 and they all equal 1 mod 3. Thus for either prescribed next unit class b mod 3 there is exactly one k modulo 3L giving B_k(y)=b mod 3. Replace k by k+3L as needed; this preserves both that condition and the image mod m, and permits strict growth (k>=3). In fact k<=6L suffices.

On Z/m the reduced affine maps f_1(x)=(2x-1)/3 and f_2(x)=(4x-1)/3 are permutations. Choose the current ternary class 2 for exponent 1 and class 1 for exponent 2. After a preliminary branch compatible with the original class, the next ternary class can be chosen freely as above, so any finite word of these two affine permutations has a literal increasing positive odd inverse history modulo m, from a fixed positive odd 3-unit endpoint. No claim is made that every integer in its residue class is in the rooted basin.

The group G=<f_1,f_2> contains translation by 2/9: f_1 f_2 and f_2 f_1 have the same slope 8/9 and intercepts -5/9 and -7/9 respectively, so (f_1 f_2)(f_2 f_1)^(-1) is that translation. As 2/9 is a unit, all translations occur. Inverses can be replaced by positive powers because the permutation group is finite (bounded by the order m phi(m) of the full affine group). Hence every residue is accessible by an actual finite increasing inverse path from any fixed positive odd 3-unit endpoint. In particular from 1 all residues are represented by convergent odd integers, indeed by infinitely many through the final branch extension. This is a coverage result, not universal convergence.

## 2. Exact poset, and the primality gate

Every G-invariant equivalence relation is translation invariant; its class containing zero is a subgroup of the cyclic additive group (closure under differences follows by translating equivalent pairs). Thus the equivalence is congruence modulo a divisor d of m. Conversely all such congruences are invariant under the affine maps, since their slopes are units modulo m and d. Ordered by refinement, the partition lattice of this action is exactly the divisor lattice (larger d is finer). The action is primitive iff m is prime. This is a literal poset interpretation of Fermat primality on physically realizable inverse branch observations. It does not show that the divisor lattice has a proper element for n>=5. The global missing condition is not lack of residue reachability.

## 3. Tournament orientation cannot be represented by a single sign flip

For every n>=0, let D choose exactly one element of each pair {x,-x} in (Z/F_n)\{0}; the marked Cayley tournament has x->y iff y-x belongs to D. Multiplication by 2 sends D to 2D, and 2^(L/2)D=-D is the converse. Every labelled chart has exact doubling period L: a smaller period divides L/2, contradicting D and -D being disjoint. There are exactly 2^((m-1)/2)/L orbits under doubling. In particular at the 3→5 transition the chart period doubles from 2 to 4; at 17 it is 8. These are algebraic consequences of the Fermat relation, independent of primality itself. A binary orientation character cannot describe doubling for n>=1: raising its sign to L/2 (even) gives +1, whereas that power reverses every arc. A cyclic equivariant chart needs at least L distinguishable phases.

For n>=1 the affine branch group contains a map with slope 2 (f_2 f_1^(-1)), and contains all translations, hence x->2x itself. Thus the orientation orbit is literally inside the same inverse-branch congruence action. Every chart in the doubling orbit has the same Hamilton-path count by relabeling. This is an obstruction to interpreting the doubling phases as distinct Chan–Pak values, not a proof of any new forbidden value. The SCC condensation of a tournament is a total order and its Hamilton-path count is the product of the counts of the SCCs: a path must visit entire SCCs in topological order, and any internal Hamilton paths concatenate. Consequently if the path count is a prime >1, exactly one SCC has nontrivial count, and any other SCC with count 1 must be a singleton (a strong tournament of size >1 has a directed Hamilton cycle and thus at least three Hamilton paths). This gives distinct roles to a partition poset, orientation action, and a count; none alone determines the others.

## 4. Source transfer: high independent lifts have an actual common margin

Source: [S15 actual note](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_multifold_ladder_domination_kps_S15.md). Its covering condition is per-coordinate for r>=7, but global max-min values do not factor. The all-height domination is not established by the finite survey.

Take any nonempty L0 subset {7,...,12} containing 12. Keep r not in L0 and replace r in L0 by arbitrary w_r=r(1+13m_r), m_r>=1. Let h<1/12, b=2h, interval I=(h,(1-h)/11) of length ell=(1-12h)/11. Every unlifted runner is strictly safe throughout I. On any interval of length ell, the bad mass for speed w is at most b ell+b(1-b)/w: a periodic primitive of 1_{||x||<=h}-b has oscillation b(1-b), by walking once across its bad arc and complement. The union bound gives a genuine simultaneous strict witness provided

    b(1-b) sum_{r in L0} 1/w_r < ell (1-|L0| b).

At h=14/169, ell=1/1859, b=28/169, even six lifted legs clear strictly if all w_r>260568. At h=2/25, ell=1/275, b=4/25, all six clear strictly if all w_r>5544. These bounds allow unrelated lift multipliers, and reduce sharply when fewer legs are lifted. This is a uniform all-height subregion, not the full multi-leg dominance conjecture. The common-cell phase requirement is analogous to the simultaneous ternary lift and doubling mark above, rather than treating independent local survivor sets as a product of global conclusions.

## 5. Exact small replay

For n=1..4, y odd 1..45 not divisible by 3, every compatible a=1..L and both b=1,2, literal integer arithmetic checked the unique next-class lift in a,a+L,a+2L: respectively 60,120,240,480 checks. The proof uses the order-three modulus-9 rotation, not this finite sample.

Other archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943); [difference-set coverage versus homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be); [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Euclid's intrinsic rooted-tree contraction is a complementary model: actual height or root membership cannot be inferred from a finite projected orbit. A further task is to identify a height-sensitive partition observer that distinguishes the integer root component from its full congruence image.

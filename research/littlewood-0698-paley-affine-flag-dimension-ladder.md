# Pass 698: the 42 → 6174 → 6353046 ladder is an exact marked Paley-flag group order

[Kind-Pasteur March 16 S116j7](https://github.com/eliottcassidy2000/math/commit/aeceda67edda23d2314ee6e32188760677abd1c5) proposes L_d=2·3^d·7^(d(d+1)/2). The formula is a chosen extrapolation from two numbers, not a dimension theorem of the Cayley–Dickson algebras. A quaternion has four real coordinates, and octonion multiplication is not associative, so it is not a formal group law. Also Q⁴=1 does not reset an increasing integer sequence. Here is a concrete tournament carrier that gives **exactly the entire proposed order ladder**, with a natural marked subgroup and genuine dimension transition.

## Model and theorem

Let T_d be the tournament on V_d=F7^d with x→y iff the highest-index nonzero coordinate of y−x lies in S={1,2,4}. This is the d-fold lexicographic power of Paley(7), with coordinate 1 the innermost and d outermost. Mark the regular subgroup V_d of translations. Let Aut± denote the group of permutations preserving all arcs or reversing all arcs, and let G_d=N_(Aut±(T_d))(V_d) (normalizer of the marked translations, not the full symmetry group).

Then

    G_d = { x↦Ax+b : A invertible upper triangular,
              diagonal entries either all squares or all nonsquares,
              b∈F7^d },
    |G_d|=2·3^d·7^(d(d+1)/2).

The ordinary arc-preserving part H_d has index two. G_d is not an ordinary tournament automorphism group: negation is an actual reversing involution. The group orders at d=1,2,3 are precisely 42,6174,6353046. There is a split natural projection G_d→G_(d−1) for d≥2 with kernel of order 3·7^d; this is exactly the archive's ascent multiplier from level d−1 to d. In contrast the entire signed automorphism group of T_d has order 2·21^((7^d−1)/6), already 2·21^8 at d=2. Thus the mark, not mere counting, is essential.

### Intrinsic physical flag

Write E_k for the subspace spanned by the first k coordinate vectors. For distinct vertices whose highest differing coordinate is k, their common out-neighbor count, and also their common in-neighbor count, is

    c_k=(7^d−4·7^(k−1)−1)/2.

Proof: at the higher levels the two vertices are contained in a common block of size 7^k and see identical external blocks. Regularity gives (7^d−7^k)/2 common out-neighbors there. Within their common 7^k block, their different kth-coordinate labels have precisely one common out-neighbor in Paley7, hence 7^(k−1) common out-neighbors in a third fiber. If x→y, precisely the (7^(k−1)−1)/2 internal out-neighbors of y in its own fiber are additional common out-neighbors; none from the x fiber can count. The same count works with direction reversed. That Paley7 has one common out-neighbor follows from the six nonzero ordered differences of {1,2,4} covering all six nonzero residues once. The in-neighbor statement follows by converse (or regularity). The c_k are pairwise distinct. Thus the common-neighbor counts recover the entire flag of equivalence classes modulo E_k without external coordinate labels. All permutations in Aut± preserve it.

A normalizer of the regular translation action is affine: if f normalizes V then f(x+t)−f(x) is independent of x and gives an additive group automorphism of V, which is F7-linear because 7 is prime. Subtracting f(0) yields the linear A. Preserving all intrinsic flags forces A(E_k)=E_k, exactly upper triangularity. In this order the highest nonzero coordinate of Av is A_kk v_k, so preserving arcs means each diagonal entry is a square; reversing all arcs means each is a nonsquare. Conversely all the specified maps work. There are 7^d translations, 7^binom(d,2) upper-off-diagonal coefficients, 3^d diagonal choices per sign, proving the count.

Dropping coordinate 1 (the innermost fiber) induces the quotient map G_d→G_(d−1). It is surjective and splits by placing 1 (positive sign) or −1 (negative sign) in the extra top diagonal position and zero in the rest of the extra affine row. The sign is a multiplicative character, so this section is a homomorphism. The kernel has arbitrary top-row translation and d−1 off-diagonal entries, three diagonal square choices, and identity elsewhere. Thus |ker|=3·7^d.

For the unmarked full group: the common-neighbor flag determines the 7 fibers at each level. Within each fiber arbitrary automorphisms of the smaller tower are possible, and the outer Paley7 action is independent. At the base, translations and square multipliers give 21 actions; an automorphism fixing 0 permutes its three out-neighbors in a directed triangle, hence at most three choices. Fixing those three vertices fixes the in-neighbors by their distinct incidence rows to {1,2,4}: for 3,5,6 the rows are (0,0,1),(0,1,0),(1,0,0) respectively. So the base order is exactly21. The recursion is W_d=21 W_(d−1)^7, W_1=21. Negation is a global reversing automorphism, so the signed count doubles once, not separately for each independent fiber.

## Pair interactions, not a formal-group dimension

The normal Sylow-7 subgroup U_d consists of translations and upper unitriangular matrices; embedding the affine map into a (d+1)×(d+1) matrix with last row (0,…,0,1) identifies U_d with UT_(d+1)(7). Its upper positions are exactly indexed by pairs 1≤i<j≤d+1, explaining T_d=binom(d+1,2) in the order exponent structurally. A new coordinate adds d new positions. The squares on the d diagonal choices provide the 3^d bit; the one global direction sign provides 2. There is no natural reset at d=4.

For completeness, the successive lower central quotients of U_d have ranks d+1−k over F7 for k=1,…,d (the kth superdiagonal). The elementary commutator [I+aE_ij,I+bE_jk]=I+abE_ik proves the distance-addition commutator rule; the filtration by superdiagonal distance and these commutators show equality at every rung. Likewise the first derived subgroup of G_d (and H_d) is U_d: the diagonal-square group acts nontrivially on every elementary superdiagonal generator (including the last-column translations), making it a commutator, and the quotient by U_d is abelian. The derived series of U_d doubles the minimum superdiagonal distance at every step: containment is the multiplication rule, and to obtain an elementary matrix at distance≥2r factor its commutator through two distances≥r. Thus the nilpotency class of U_d is d and the derived length of H_d and G_d is 1+ceil(log₂(d+1)); no fourfold return occurs in either measure.

A second exact read: the base size of G_d, and of H_d, in the affine action is d+1. An affine spanning set of d+1 vertices fixes a map completely. Conversely take any ≤d vertices, choose an initial vertex x₀ and a nonzero linear functional ℓ vanishing on their differences. The maps x↦x+c e₁ℓ(x−x₀) are upper triangular affine and fix all the named vertices. Choose c≠0 with 1+cℓ(e₁) a nonzero square (if ℓ(e₁)=0 any nonzero c works; otherwise choose the resulting diagonal 2 or 4). This gives a nonidentity member even of H_d. Thus the intrinsic coordinate mark has an exact anchor budget distinct from the full unmarked wreath hierarchy.

## Exact replay and relation to previous work

Direct common-neighbor checks for every nonzero difference x and all z at d=1,2,3 total 119,700 comparisons; by translation invariance these test every kind of pair. The values c_k were (1), (22,10), and (169,157,73) respectively; d=3 includes 169, 13², as an actual named neighborhood count. Reproduction:

```js
const Q=new Set([1,2,4]);
function arc(a,b,d){
 for(let k=d-1;k>=0;k--){
  let p=7**k,x=Math.floor(a/p)%7,y=Math.floor(b/p)%7;
  if(x!==y)return +Q.has((y-x+7)%7);
 }
 return 0;
}
for(let d=1;d<=3;d++){
 let n=7**d;
 for(let x=1;x<n;x++){
  let k=1;while(x>=7**k)k++;
  let co=0,ci=0;
  for(let z=0;z<n;z++){co+=arc(0,z,d)*arc(x,z,d);ci+=arc(z,0,d)*arc(z,x,d);}
  if(co!==(n-4*7**(k-1)-1)/2||ci!==co)throw Error([d,x]);
 }
}
```

Three archive lenses:
- [Lexicographic Paley anchor recursion](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/erdos-crypto-cycle-000178-paley-tournament-anchor-recursion.md): its full resolving bank is different from the d+1 anchors when the affine restriction is retained.
- [Converse-extended Gluck and C3 substitution](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/01-canon/theorems/THM-4743-converse-extended-gluck-for-tournaments-primitive-classification-paley-tournaments-and-c3-towers.md): global direction reversal is a single sign, not a free sign at each fiber.
- [Ternary pole-return charts](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/nim39_fraction_dynamics_20261210/TERNARY-POLE-RETURN.md): level-specific triangle extensions are physical pair statistics, unlike an arbitrary assigned rung numeral.

Peer [fixed-center modular selector](https://github.com/eliottcassidy2000/each-problem/commit/7300361d98bc08af47d9544388239832f3d42182) likewise keeps an actual symmetry mark and distinguishes the gated count from ordinary H. Here the number ladder is the order of a *normalizer* of marked translations, not H or the full automorphism group. The next question is whether the translations can be identified from a small number of intrinsic triangle or finite-difference observations inside the unmarked lexicographic tower, without freely adjoining an affine chart. No proof of Chan–Pak, Collatz, or a normed-division-algebra classification is implied.

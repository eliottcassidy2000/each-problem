# Transfer 1206 — exact loop-index partition sum and rooted swap correction

[Opus S212](https://github.com/eliottcassidy2000/math/commit/c1c3e32debda39f7a8d02ef391c898d1a88c54ac) seeks a closed loop correction to Burnside transition counts. We separate simple edges, ordered transition orbits, unordered cube-edge orbits, and **raw physical silent arc counts per class**. They are not interchangeable.

## Exact all-order silent-arc sum

Let L(T)=#{e:T^e≅T}, counting actual arc choices, and L_n=Σ_[T]L(T). For a partition λ of n write z_λ=∏_j j^{m_j}m_j!, and let
c(λ)=Σ_i floor(λ_i/2)+Σ_{i<j}gcd(λ_i,λ_j).
This is the number of unordered-edge orbits of a permutation of that cycle type. Then
```
L_n = Σ_{λ having exactly one even part 2r} r·2^c(λ)/z_λ .
```

Proof: count triples (T,e,σ) with σT=T^e. For fixed class and arc, the number of witnesses σ is |Aut(T)|, which cancels the class size n!/|Aut(T)|. Divide by n! to obtain L_n. On each unordered-edge orbit the parity of the orientation-reversal monodromy demands that the number of discrepancies on that orbit have the same parity. Between separate vertex cycles there is no negative monodromy; within one cycle only its antipodal edge orbit in an even cycle has negative monodromy, since after half a turn the endpoints swap. Exactly one discrepancy is possible iff there is exactly one even cycle. The marked discrepancy must be one of its r antipodal edges. Each compatible location gives one freely chosen orientation per edge orbit, hence 2^c(λ). This proves the partition sum without enumeration of tournament classes.

Exact table (n, ordinary tournament class count, L_n):
```json
[[2,"1","1"],[3,"2","2"],[4,"4","6"],[5,"12","16"],[6,"56","60"],[7,"456","328"],[8,"6880","3160"],[9,"191536","54928"],[10,"9733056","1722992"],[11,"903753248","97323552"],[12,"154108311168","9941203552"],[13,"48542114686912","1849298084096"],[14,"28401423719122304","631047433809344"],[15,"31021002160355166848","397619928514258944"]]
```
The raw-loop sums through 7 match [transfer 837](https://github.com/eliottcassidy2000/each-problem/commit/53d1916c2d616d8385036a95aa465734e8c1ee75). Together with the simple edges, the exact duplicate-target loss is M a_n−L_n−2|E|. This formula does not alone compute simple edge count.

## Exact correction to unordered cube-edge orbit count

Let T_n be the ordered transition-orbit count under S_n, the archive's sum over odd cycle types of Fix(σ) binom(f(σ),2). Let R_{n−1} be the number of rooted **unlabeled** tournaments with n−1 vertices (a distinguished vertex up to isomorphism). Then the number U_n of orbits of *unordered* labeled hypercube edges is
```
U_n = (T_n + R_{n−1})/2.
```
Indeed reversing a directed transition is an involution on its orbit set. A fixed orbit requires some permutation σ exchanging its two endpoints, so σ(e)=e, and σT=T^e. By the previous classification σ has exactly one even cycle; preservation of the marked discrepancy forces that cycle to be a transposition. All other cycles have odd lengths. Raising σ to the odd lcm of the other lengths gives the literal transposition still mapping T to T^e, forcing the endpoints to be twins (identical external arcs). Conversely a twin flip has such a transposition. Contract the twin pair to a distinguished vertex; this produces a bijection between endpoint-swap-fixed transition orbits and rooted tournaments of order n−1. Conversely replacing a root by an ordered twin pair gives a well-defined swapped edge orbit. Burnside for the two-element reversal action proves the formula.

Rooted count R_j=Σ_{λ odd partition of j} f(λ)2^c(λ)/z_λ, where f=m_1. Exact table (j,T_j,R_j):
```json
[[2,"1","2"],[3,"4","4"],[4,"16","12"],[5,"88","48"],[6,"704","296"],[7,"8912","3040"],[8,"188288","54256"],[9,"6847200","1716608"],[10,"437069312","97213472"],[11,"49674860096","9937755904"],[12,"10169189235712","1849103423168"],[13,"3786065734484352","631027551238656"]]
```
The historical correction (n−2)! agrees through n=6 but fails at n=7: R6/2=148, not 120. At n=8 the correct correction is 1520, not 720. This corrects the archive's [S242](https://github.com/eliottcassidy2000/math/commit/12de668a39b524d8a2a0d0459e35a5e166f94624) and its [S248 modular analogy](https://github.com/eliottcassidy2000/math/commit/efb05bf243062e144abbd5e78636d74b9eb24fdd). Neither count removes multi-edge collisions between nonisomorphic endpoint classes.

## Next asymptotic raw-loop correction

Write M=binom(n,2). Uniform over classes, the previous leading raw-loop estimate improves to
```
E L = M·2^(-(n−2))
  + [12 binom(n,4) + 20 binom(n,5) − M binom(n,3)/2]·2^(-(3n−8))
  + O(poly(n) 2^(-5n)).
```
For the numerator normalized by 2^M/n!, the unique transposition type contributes the leading term exactly. The next eligible defect (sum of cycle lengths minus their count) is odd and equals 3: either one 4-cycle or a disjoint 2-cycle and 3-cycle. Their edge-orbit deficit M−c is 3n−8 in both cases, and their factors r times numbers of permutations are respectively 12 binom(n,4),20 binom(n,5). The remaining types have defect ≥5. For moved support s≤10, external contacts alone cost at least 5(n−s) bits; for s≥11 use the moved unordered pair lower bound s(n−s/2−1), and at least half as many constraints. Sum n^s choices for s≤n/2, dominated by the initial exponential term, and n! choices for s>n/2, exponentially negligible on quadratic scale. This gives the stated polynomial remainder. The ordinary class count's normalized expansion is 1+2 binom(n,3)2^(-(2n−4))+O(poly(n)2^(-4n)), by the same argument (only odd cycle lengths; defect two is a single 3-cycle, other defects≥4, small support ≤8 treated by external constraints). Expanding the reciprocal gives the displayed subtraction M binom(n,3)/2 at the common scale. This supplies the loop part missing from transfer 837's nonloop correction, not all higher-order simple edge asymptotics.

## Historical lenses

[S242 endpoint-swap orbit analysis](https://github.com/eliottcassidy2000/math/commit/12de668a39b524d8a2a0d0459e35a5e166f94624) already isolates the right stabilizer but needs the rooted count. [S248 binary/ternary modular split](https://github.com/eliottcassidy2000/math/commit/efb05bf243062e144abbd5e78636d74b9eb24fdd) is now indexed by all odd residual cycles, not merely 3. [S208 degeneracy ledger](https://github.com/eliottcassidy2000/math/commit/c27d027afc55e947201c5ef90c16dd09fd674b74) separates neutral and multiplicity excess: the raw neutral part is now an exact partition sum. The peer's involution-orbit constraints in the signed flag-fold map likewise emphasize retaining physical signs, although the chain model is different. No OEIS submission or general extremal result.

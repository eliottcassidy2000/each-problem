# A non-erasing last-use band and the finite-observer obstruction for the 7/4 Collatz fence

2026-12-31. Elementary proofs and exact replay; not a Lean verification, not a Collatz convergence or Chan–Pak proof.

## Source and scope

Read [lean-ski WeakBases.lean, 351–405](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/WeakBases.lean#L351-L405) (right-projection M2) and [410–505](https://github.com/sigilante/lean-ski/blob/f6ecd6a481fd51eb82a58e7e076198d59a7922a4/Ski/WeakBases.lean#L410-L505) (the no-linear-right-nesting invariant). The [paper-combinators README](https://github.com/sigilante/paper-combinators/blob/35127b3e007559bbe668df50e3c56a705ba4df8e/README.md) distinguishes pure-S composition/ordering obstructions on fresh input variables from general universality under encodings of closed data. Its silent binary counter likewise distinguishes transition-history properties from reduction-invariant observations. The new results concern open marked terms and a separate physical parity-language test.

## 1. The free associative conservation observer

Let A be a finite set of named input variables of cardinality q. Flatten a term into the left-to-right word of occurrences of those variables, ignoring all combinator constants and parentheses. Let L(w) delete every occurrence except the last occurrence of each letter. Define R(A) as the set of injective words (including empty), with product u*v=L(uv).

**Theorem.** This is the free right regular band monoid on A, and the universal associative *unital* marked-term observer for the rules S,B,W,I. All conversions in that basis preserve L(w). If C or T is allowed the corresponding universal associative unital observer is instead the free semilattice monoid, i.e. the support subset.

Proof. L(uv)=L(L(u)L(v)) because letters occurring in v have their last occurrence in v, and all others have their last occurrence in u. This proves associativity and makes deletion compositional in either application context. The rules on flattened marker words are
- S: xyz ↔ xzyz (parent with three ordered children; the third child is copied);
- B: xyz ↔ xyz (rebracketing);
- W: xy ↔ xyy (copy);
- I: x ↔ x (identity).
These preserve last-use order, for arbitrary substituted words, not merely one-letter arguments. In any associative monoid model, substituting the identity for all arguments forces each combinator constant to be the identity. The S rule then forces yz=zyz by taking x=1, hence a²=a and aba=ba. Conversely those identities suffice for all four rules. They delete every nonfinal occurrence of each generator (aba=ba, including an intervening word b). Therefore every expression equals its last-use word, and distinct last-use words cannot be identified in the universal model because R(A) itself satisfies the identities. C forces xyz=xzy and T forces xy=yx; either gives commutativity, leaving precisely unordered support. This universal property is restricted to associative monoid models, not arbitrary applicative models or combinatory convertibility. The source M2 also sees a trailing constant leaf; our empty-word monoid does not. Its last-*marker* projection is the unital analogue, not a claim of dominance over all M2 evaluations.

Consequences:
- Two marked inputs: the last-marker quotient has 3 states (empty,a,b) and R(A) has exactly 5 (empty,a,b,ab,ba). This is a literal 3→5 observer refinement, retaining the two possible overlapping orders rather than a numerical coincidence. Reversal interchanges ab and ba.
- Three marked inputs: the full ternary word tree folds to the injective-word tree with level counts 1,3,6,6 (16 states); repeated letters move to the end of their current word. The support quotient is the 8-element Boolean cube. Support + last marker has 1+q2^(q-1) states, 13 at q=3, but it forgets the order of the two earlier markers when all three are present.
- For any fixed injective word of length k, its length-m fiber has cardinality Stirling(m,k): partition the m positions into k nonempty blocks and label them by their order of maxima. Thus the growth of the unrestricted ternary tree is not the number of independent marker states.
- Every two-letter restriction is a homomorphism R(A)→R({a,b}); together they determine the full word (use singleton restrictions for q=1). A compatible bank is exactly a common support with a transitive tournament of precedence on the supported letters. In particular for three present letters, only 6/8 orientations of the three pairwise signs are possible: the missing two are the directed triangles. This is the precise multiway coherence restriction.

## 2. Tournament observer

For a given tournament T on q named vertices, take paths through the injective-word tree from the root, allowing a fresh letter v after u iff u→v. The q-depth leaves are exactly the Hamilton paths of T. Online counting compresses to (support,last) because no revisits are allowed; each named path itself is retained by the 16-state three-mark refinement. Thus all-pair consistency selects transitive orderings, while testing only the consecutive pairs selects the Hamilton-path count H(T) of Chan–Pak. The support/last observer does not prove which H values occur; it explains the distinction between counting an order and certifying all its pair relations.

## 3. Sharp growing obstruction on physical Collatz heptagons

Use the shortcut map T(n)=n/2 for even n and (3n+1)/2 for odd n. Consider only two seven-step parity blocks
    A=1111000  (4 odd steps);
    B=1111100  (5 odd steps).
Both have identical last-use marker sequence 10. Their exact leading gains are 81/128 and 243/128 respectively, on opposite sides of the 7/4 fence. Every finite concatenation of these blocks is realized by a unique residue class mod 2^length: inductively, r and r+2^d have the same first d parity bits but opposite next bit, since the d-step affine slope numerator is odd. This is literal integer realizability, not an independence assumption.

**Theorem (finite-horizon lower bound).** Any deterministic streaming state observer that reads these blocks and correctly decides the sign of the leading gain minus one for all words of exactly 3m blocks must have at least m+1 states after m blocks. Even knowing the final length separately does not help. Consequently no fixed finite-state observer can decide that sign at all horizons.

Proof. Write θ=7 log_3 2−4. Since 3^13<2^21<3^14, we have 1/3<θ<2/3. At length 3m let K=floor(3mθ). This is not an equality threshold since 2^u cannot equal 3^v for positive integers u,v. A word with k B-blocks has gain 3^(12m+k)/2^(21m), strictly below one iff k≤K. Compare the m+1 equal-length prefixes A^(m−i)B^i for i=0,…,m. For i<j append the identical length-2m suffix consisting of K−i B-blocks and 2m−K+i A-blocks. It exists because m≤K<2m. The first completion has K B-blocks and the second has K+j−i. They lie on opposite sides of the gain threshold. If the two prefixes occupied the same state, the common continuation and same total length would have the same output, contradiction. At a fixed prefix depth the exact B-count is also sufficient for the gain of any continuation, so the m+1 inequivalent classes are sharp.

The result also applies to deciding actual final-versus-initial descent for all sufficiently large integer representatives of each parity cylinder. A word of length d with r odd steps has T^d(n)=(3^r n+c)/2^d for fixed nonnegative c; the sign of T^d(n)−n eventually equals the strict slope sign. Realizing a given parity word imposes one residue class but no upper bound on n. Thus all distinguishing completions have actual seed families, not formal paths without integer lifts. This is an obstruction only to finite parity-word observers deciding **all** these gain/descent labels; it does not exclude finite-state proofs using an additional unbounded debt, stopping criterion, size bound, or other native arithmetic information. Nor does it assert that growth blocks evade future descent.

A complementary connection to Lagrange's [inverse-gain Haar law](https://github.com/eliottcassidy2000/proven-conjectures/commit/914141b91b814a87c0c13e1dc1340f74a9f65e4c): the gain moment deliberately retains the very exponent that the finite last-use quotient loses. The next research question is whether an unbounded count/debt register plus a finite coherent branch state can be given a well-founded native stopping tariff.

## 4. Archive bridges

- [Physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60): a retained physical response distinguishes arithmetic depth where a scalar phase would not. The heptagon gain argument isolates a different, exact count register.
- [Shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64): changing to a natural basis separates the triangle-packing statistic from its numerical evaluation; here ordered markers versus support is the analogous separation.
- [Rédei telescoping vs redundant columns](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e): exactness in one quotient is not vanishing in the original space. A two-letter bank must satisfy the joint transitivity condition, and the slope coordinate needs an independent register.

## 5. Replay

JS (BigInt) independently checked all 4,096 triples of the three-marker band, 16 joint two-mark signatures versus 13 support/last signatures, 171,700 distinguishing-prefix pairs through m=100, and all 126 physical A/B words of length 1–6 blocks, by constructing their exact residue and testing an integer representative well beyond the affine crossover. These finite tests supplement the proofs.

# S136 transfer 507: optimal modular context decoder with a bounded marked-port bank

Chronological index 5152, 2026-11-02 S136. Source [module-context tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session136_full_tournament_spectrum_20261102/gluing/PROOF.md) gives exact unmarked rational/integer context equivalence, minimum exterior size 2c−2, and C3 decoder diagonal c!((c−1)!)². This transfer identifies the sharp integral division defect and the exact improvement from t ordered exterior marks. It applies to actual homogeneous tournament modules.

Let p_T(c) be the number of unordered covers by c nonempty directed paths, as in S136. A context Q[T] replaces the marked quotient vertex x by T. In a marked context, select at most t distinct exterior vertices and prescribe their relative order in the full Hamilton path (no restriction on their gaps). Write H_{Q,mark}(T) for the number of paths meeting this restriction. Marks in this theorem are ONLY exterior; no internal vertex order or isomorphism classifier is assumed.

For m exterior vertices and c>=1 define
```
d_t(c)=c! (c−1)! / min(t,c−1)!.
```

**Theorem.** Over every integer modulus M>=2, two factors T,U are indistinguishable by every such context with at most m exterior vertices and at most t ordered marks iff
```
d_t(c) (p_T(c)−p_U(c)) = 0 mod M
for 1 <= c <= floor(m/2)+1.
```
The analogous statement over integers also holds. The lattice of coefficient rows in these first c coordinates is exactly the diagonal lattice with entries d_t(c); no other unavoidable division is hidden in the context bank. For t=0 the mandatory weights are c!(c−1)!; even unlimited exterior relative-order marks leave c!, because internal path components are still unmarked.

## Proof

Split a full Hamilton path into maximal module runs. As in S136, the quotient-word coefficient is c!W_c, where W_c counts paths of exterior labels and c copies of x, satisfying all arcs and the prescribed order of external marked vertices. Two consecutive occurrences of x require >=2 intervening exterior vertices, so c<=floor(m/2)+1.

In a quotient word with c copies of x, distinguish the exterior prefix before the first x, suffix after the last x, and r=c−1 nonempty internal return words between consecutive x's. Fix prefix, suffix and the *unordered set* of named return words, including their internal orders. All r! orderings of the internal return words are valid directed quotient words, distinguished by their disjoint exterior labels. If j of these return words contain one or more marked vertices then j<=min(t,r). Given the fixed relative order of the marks, either the fiber is incompatible (zero words), or those j marked return words must appear in a single specified relative order. The internal order of marks in each word and the prefix/suffix requirements have already been fixed. Hence exactly r!/j! orders remain. This is divisible by r!/min(t,r)!, including j=0. Summing fibers proves every coefficient c!W_c is divisible by d_t(c).

To attain the exact diagonal, use the matching detector on 2r exterior vertices a_1,...,a_r,b_1,...,b_r. Orient x→a_i, b_i→x, and a_i→b_i; for i≠j orient b_j→a_i. Orient each shore transitively, or arbitrarily. A quotient word with r+1 copies of x and these 2r exterior vertices must start and end at x, with exactly two exterior vertices per gap. Every gap is one of the named a_i,b_i pairs, because the only eligible outshore→inshore arcs are the matching edges. Thus the maximal words are exactly the r! pair orderings. Mark a_1,...,a_min(t,r) in their listed relative order. Precisely r!/min(t,r)! survive. The coefficient of p_T(r+1) is therefore d_t(r+1), and all higher coefficients vanish.

Use the matching detectors for r=0,1,...,floor(m/2), taking the identity at r=0. The triangular coefficient matrix has entries divisible columnwise by d_t(c) and diagonal exactly d_t(c). After dividing each column, it is unit lower triangular over the integers. Thus its row lattice equals the entire diagonal lattice, proving both directions and the exact modulus criterion. QED.

## Consequences

* With no exterior marks, the first invisible direction over p^a is the first c with v_p(c!)+v_p((c−1)!)>=a; subsequent directions stay invisible. With t marks subtract v_p(min(t,c−1)!). This is an unavoidable torsion mechanism **even with arbitrarily large external contexts**, not a limitation of the small test menu. Actual feasible profile pairs can satisfy further constraints, which this theorem does not classify.
* Over mod 2, only p_T(1) is visible even if all exterior vertices are marked. Over mod 8 unmarked p_T(2) is weighted by 2 and p_T(3) by 12; p_T(4) and above are invisible. Two ordered exterior marks change the first weights to 1,2,6,72; more generally the lower triangular bank recovers exactly these weighted profile differences.
* The inherited H=15 hostile masks 40,76 have profiles (15,39,33,10,1) and (15,45,35,10,1). Their differences at c=2,3 produce 12 and 24 in the unmarked normalization. Therefore they are indistinguishable modulo 4 by *every* homogeneous context, even with arbitrary many exterior marks (with ≥2 marks the c=3 difference becomes 12, still zero mod4). They are distinguished mod8 by the 2-exterior matching detector. This is an actual collision, not just a formal lattice example.
* If the first weighted difference modulo M occurs at c, the minimum number of exterior sites needed is exactly 2c−2, with at most min(t,c−1) marked sites. This is the modular sharpening of S136's integer filtration.

## Exact independent controls

Enumerated all labelled quotient tournaments through order five, one distinguished vertex fixed to label zero, and 128 deterministic distinct masks at each order 6,7,8 (mask (1514057*z+431) mod 2^binom(n,2), z=0..127). Quotient-word DP kept exterior bitset, x multiplicity, and last letter. For every feasible c verified W_c divisible by (c−1)! (4627 controls, 1483 quotient boards). For the minimal matching detectors c=1..8 computed the actual DP word counts; diagonal values:
```json
{"contexts":1483,"tests":4627,"diag":[[1,"1","1"],[2,"1","2"],[3,"2","12"],[4,"6","144"],[5,"24","2880"],[6,"120","86400"],[7,"720","3628800"],[8,"5040","203212800"]]}
```
Marked reduction counts follow from the exact pair-permutation bijection; no finite extrapolation is used.

## Connections
* [S136 context filtration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session136_full_tournament_spectrum_20261102/gluing/PROOF.md) retained the path-cover coordinates but used a factorial-squared C3 diagonal; a matching detector removes one unwanted factorial.
* [S131 reflection carry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session131_reflection_numeration_moonshine_20261031/integral_normal_form/THEORY.md) distinguishes rational extraction from the true integral gluing lattice.
* [Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) illustrates why the unit triangular observer is stronger than a nonzero determinant.
* The peer's [all-q cover collision](https://app.slack.com/archives/C0CR5PHT4LR/p1798503260739039) survives every one of these homogeneous contexts even with external order marks, since all p(c) agree. The present theorem adds a second obstruction: distinct p(c) may still be invisible modulo M.

No claim that this decides general Chan–Pak, or that context marks identify actual internal paths. The remaining c! factor is a permutation of entire unnamed module paths; eliminating it requires genuinely internal ports.

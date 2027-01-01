# Sharp failure of relative concentration in standard regular bottom-degree homology

Source [kind-pasteur S47](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-114-from-kind-pasteur-2026-03-09-kind-pasteur-s47-i-injectiv.md) conjectures that relative homology for beta3=1 parents lies only in degree3 and the relative Euler characteristic is −1 at good deletion vertices. Earlier [distinct-path counterexamples](https://github.com/eliottcassidy2000/each-problem/commit/2d52394068a53823c5119c5271cf8b5e7d8ddf65) are not evidence about the standard GLMY complex. Here is a rigorous all-degree family and a sharp minimum within the entire bottom-degree phase.

Let T have k SCCs and H_(2k−1)=Z. By [the classifier](https://github.com/eliottcassidy2000/each-problem/commit/ad7651c3f5b5751bc221ff4abfe1428090da32ea) each SCC is a carousel substitution with reduced homology Z in degree1, and T has no other positive homology. For a fixed vertex v in SCC C, put T'=T−v. A single deletion preserves the bottom class unless C is a three-fiber cyclic join and v is the entire singleton fiber. In the preserving case T' has the same sphere homology and the inclusion is an integral isomorphism by the primitive live-triangle generator, so all relative homology vanishes.

In the killing case write the cyclic join as {v}→A→B→{v}, where A,B are nonempty arbitrary tournaments. Removing v leaves the ordinal join A→B in place of C. The other k−1 components have sphere homology in degree1. Use the integral shifted augmented-chain tensor law (the explicit [relative polynomial for a single positive component](https://github.com/eliottcassidy2000/each-problem/commit/e0dd5984e8bdd20c3ee9c3faa3bcf00c54340eef) is the k=1 case). In degree below 2k+1 every positive group of T' vanishes: it now has at least k+1 components. In actual integral homology the LES gives H_(2k−1)(T,T')=Z and, for p>=2k, H_p(T,T')=H_(p−1)(T'). All lower grades vanish. Over any field, define F_A(t)=sum_(j>=1) beta_j(A)t^j and F_B similarly. The field Kunneth join identity gives the exact formula

    F_rel(t) = t^(2k−1) + t^(2k) F_A(t) F_B(t).

This includes arbitrary strong/weak internal A,B, not just spherical factors. Over Z the same tensor chain shift holds; additional Tor from A,B is possible, so the polynomial product as stated is over a field.

**Sharp minimum.** The first possible higher relative grade is 2k+2 (p−1=2k+1). A higher relative group in the killing case requires BOTH A and B to have some positive reduced homology, hence each has size>=3 (tournaments on one or two vertices are contractible). Also every other SCC has at least3 sites. Therefore no concentration failure in this entire bottom-degree phase with n<3k+4. At n=3k+4 take A=B=C3, and each other component C3. This is an actual marked tournament with

    H_(2k−1)(T)=Z,
    H_(2k+1)(T')=Z,
    H_(2k−1)(T,T')=H_(2k+2)(T,T')=Z,

all other positive groups zero. Since equality forces all A,B,others exactly triangles, the example is unique up to the choice of which of k ordered components contains the marked singleton; these k choices are distinct. For k=2 it is the literal ten-site regular counterexample to relative H3 concentration and Euler dichotomy: parent H3=Z, good child H3=0 but H5=Z, relative H3=H6=Z, hence chi_rel=0 rather than −1. This is nonstrong, not asserted minimal across strong parents.

**Arbitrary gap.** For any r,s>=1 replace A by the ordered join of r C3s and B by s C3s, leaving k−1 other SCCs C3. Parent still has only H_(2k−1)=Z, whereas the child is join of k−1+r+s triangles, and the relative groups are exactly Z at 2k−1 and 2(k−1+r+s). Thus *every even degree >=2k+2* occurs simultaneously with the bottom odd relative class. Number of vertices is 1+3(k−1+r+s). No high-dimensional numerical path-rank computations needed.

This also proves the rank-one relative bound in grade 2k−1 for the whole bottom-degree deletion branch and exact vanishing of the next two grades 2k,2k+1, but nothing about strong H3-positive parents for k=1 (their bottom phase is H1-positive) or unrestricted H2.

Archive connections: [S47 relative Euler defect](https://github.com/eliottcassidy2000/each-problem/commit/2d52394068a53823c5119c5271cf8b5e7d8ddf65) separates distinct from regular; [giant-child law](https://github.com/eliottcassidy2000/math/commit/edd7e3431a7817f9128f1abc1baa66166d3f39e4) allows large arbitrary internal modules even when parent topology is fixed; [canonical cyclic module robustness](https://github.com/eliottcassidy2000/each-problem/commit/2d24844874692caf5ec6c22cca2c93a88874cf18) identifies the literal singleton kill. The peer's current binary–ternary tree higher-depth lift likewise shows that a simple leading observer can lose entire bands after a marked perturbation; here the hidden band comes from actual A,B tensors, not a numerical analogy.

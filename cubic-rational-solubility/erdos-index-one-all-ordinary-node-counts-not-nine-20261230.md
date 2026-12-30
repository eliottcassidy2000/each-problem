# Degree-one zero-cycle without the fifteen-node contact atlas

This extracts the precise index-one consequence of [the independently audited marked three-node PR theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/ab99d10ebd4342a5601de2cf7b63e395f892515c), and removes the entire rank-six chart-selection burden for this consequence. It is not a rational-point descent theorem.

**Theorem.** Let X/Q be a geometrically integral cubic fourfold with finitely many isolated ordinary double points, whose geometric number N is positive and not divisible by 9. If X is everywhere locally soluble, there is a primitive-recursive algorithm returning a zero-cycle of degree one over Q. In particular this covers an ordinary fifteen-node fourfold whether or not the fifteen nodes are transitive, have smooth contact curves, or admit a rank-labelled determinant atlas. The theorem does not assert a Q-point.

## 1. The marked three-node theorem also allows exactly three ordinary nodes

The previous assembly stated the presence of additional geometric nodes, but its proof uses that assumption only as a redundant guard against q identically zero. In the translated form N_K(x)+Tr_K(x q(z))+c(z), the Hessian at the three ordinary vertices has a nonsingular two-variable block from the norm and a ternary block q_i. Each q_i is nonsingular because the vertex is ordinary. Thus q cannot vanish even when these are the only three geometric nodes. The entire proof, including the common-curve line branch, fixed-safe-endpoint CRT, finite local boxes, inert finite-field surface test, and bounded norm witness applies unchanged.

## 2. Select any stable triple, not a rank-six determinant chart

If 3 does not divide N, at least one geometric singular orbit has degree d prime to three. It gives an actual point over a degree-d field directly. No local assumptions are needed to obtain this point.

If N=3m with 3 not dividing m, the Galois action on unordered three-element subsets of the actual singular set has total cardinality
    binom(N,3)=N(N-1)(N-2)/6 ≡ m mod 3.
It is therefore not divisible by 3; at least one orbit of unordered triples has degree d prime to three. This is all that is needed. Equivalently a Sylow 3-subgroup has some stable triple because the set size is divisible by 3 but not 9. The direct subset-orbit count avoids any need to compute a group classification.

Over the stabilizer field E of this particular unordered triple (degree d), the triple is stable. If its induced action is intransitive, it contains an E-rational singular point. Otherwise it is a conjugate cubic orbit. Three singularities cannot be collinear because each quadratic partial would vanish identically along their joining line, contradicting isolatedness. Hence the triple satisfies the geometric input of the marked theorem (or its plane lies in X, giving a point immediately).

If X is everywhere locally soluble over Q it is everywhere locally soluble over E: every completion of E contains the corresponding Q-completion, so the Q-local point extends. Apply the marked PR solver over E and obtain an actual E-point. No existence of a particular rank-six determinant representation is needed.

Bounded finite singular-scheme arithmetic gives the actual splitting field, Galois action and subgroup fixed fields. The number of triples is binom(N,3), so this finite bank is primitive recursive, with orbit stabilizer fixed fields computed by finite rational linear algebra. Each returned E-point gives a closed point over Q of degree dividing d, or equivalently its pushforward with multiplicity has degree d. There is no claim that these returned coordinates already lie in Q.

For N=15, binom(15,3)=455≡2 mod3. This completely bypasses the 35 PG-line labels and all the exceptional rank-tariff analysis for the degree-one-cycle target. The rank atlas remains important for the much stronger actual rational line or point problem.

## 3. Bézout degree-one cycle

Choose a rational line not contained in X by a bounded interpolation grid for a nonzero cubic. Its intersection with X is an effective rational zero-cycle of degree three, computed by factoring the binary cubic with multiplicity. Let Z_d be the pushforward of the actual degree-d point above. Find integers A,B by Euclidean algorithm with Ad+3B=1. Then
    A Z_d+B Z_3
is a literal, bounded zero-cycle of degree one. Negative coefficients are allowed in a zero-cycle; this is not necessarily an effective degree-one cycle and therefore not already a rational point.

Thus all inputs are priced by finite algorithms. The universally local-to-rational-point implication for these ordinary fourfolds would now follow from the point-from-index-one conjecture in this scoped class; the latter still demands the missing descent/witness proof. A separately supplied degree-five line or plane has an actual bounded residual converter, but an arbitrary degree-five point does not acquire such a line from this argument. No statement of equivalence between index one and everywhere-local solubility is used here.

**Examples among <=15 nodes:** for N=1,2,4,5,7,8,10,11,13,14 the direct singular-orbit degree argument gives a zero-cycle of degree one regardless of local solubility. For N=3,6,12,15 the stable triple mechanism above gives the bounded index-one output from local solubility. The nine-node case is not covered by this combinatorial shortcut. All these outputs must be distinguished from rational points and from uniform IΣ1 formalization.

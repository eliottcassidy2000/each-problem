# GLn sections 60–62: localization and the exact monodromy slope bottleneck

Pinned source 9924a353b78b2920c20fdf585ae0e302d6206451. Read comparator Challenge.lean sections 60–62 (lines 3663–3786), and complete actual modules:
- Reciprocity/FontaineMazur/Local/Periods/HodgeTateRange/Action.lean (chi, cocycle, polynomial action, uniform log bound and Kummer periods)
- Reciprocity/FontaineMazur/Local/Periods/Invariants.lean (frX, derivative relation, non-splitting, invariant constants)
- Reciprocity/FontaineMazur/Local/Parameters/AtEll/PeriodRing.lean (Bcris, Bst, localization, tensor extension)
- Reciprocity/FontaineMazur/Local/Parameters/AtEll/Operators.lean (denominator clearing, commutation, coordinates, Weil).
Partially read FrobeniusBound.lean. No independent Lean kernel replay.

In the actual source write t=tt, F=frob, D=der. It proves D F=p F D, gD=Dg, Fg=gF, F(t)=pt, D(t)=0, g(t)=chi(g)t. The polynomial coordinate X transforms F(X)=pX and g(X)=X+tau_g. Localization is critical: in Bst, Z=X/t exists, F(Z)=Z, g(Z)=chi(g)^(-1)(Z+tau_g/t). The normalized derivation E=tD satisfies EF=FE, E g=chi(g)^(-1) g E and E Z=1, directly by Leibniz and the source identities. This is an exact localized chart, not a claim that an invariant finite period subspace is closed under multiplication by t.

New theorem for any finite-dimensional F,D stable subspace W over the algebraically closed scalar field, with F invertible on W. Partition the eigenvalues of F into multiplication-by-p orbits. For each orbit choose lambda and let W_j be the generalized p^j lambda eigenspace, m_j=dim W_j, with missing indices zero. From F D=p^(-1) D F it follows that D(W_j)⊂W_{j-1}, including generalized eigenspaces since (F-p^(j-1)lambda)^a D=p^(-a)D(F-p^j lambda)^a. Hence
  rank D^k <= sum over orbits and j of min(m_j,m_{j-1},...,m_{j-k}).
In particular D is nilpotent, the longest contiguous occupied slope block bounds the nilpotency length, and a single eigenvalue or a gap can kill the whole monodromy even when the total dimension is large. The bound is simultaneously sharp for every k in the abstract semisimple F class: take basis e_{j,i}, 1<=i<=m_j, F(e_{j,i})=lambda p^j e_{j,i}; let D(e_{j,i})=e_{j-1,i} when i<=m_{j-1}, else zero. Each k-fold image basis counts exactly the minimum across that window. If a commuting group action is present, the same bound applies separately to invariant isotypic summands whenever such a direct decomposition exists. This precise spectral-layer tariff is analogous to peer fixed-sheet subgroup rigidity; raw aggregate multiplicity loses the actual consecutive paths. It does not identify arbitrary sharp models with actual GLn arithmetic period spaces.

The source's coordinate lemma mem_span_coord also keeps literal scalar-field functionals before combining tensor terms; this contrasts with scalar traces, as in the tournament endpoint theta correction.

# Session S120 recovery: exact quadratic B2 boundaries and rank-width budget

Hadamard chronological step 7 (S120, 2026-10-30). [Original source](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030). The forest cone result is an upper bound in original coordinates, exact for star forests, and exact optimum after freely changing affine coordinates in the owned-input model. Recover stronger fixed-coordinate classification; no unrestricted circuit record claim.

Let
 f(x)=c+sum_i ell_i x_i+sum_{ij in E(G)} x_i x_j
over F2, all n>=2 variables essential, in the full B2 model with free fanout but not free arbitrary affine reparametrization. Every retained binary gate costs one; output complementation can be absorbed at the terminal gate.

## 1. Exact minimal possible size (n-1 gates)

The optimum C(f)=n-1 iff every connected component of the quadratic graph is an isolated vertex or a complete bipartite graph, and the linear coefficients are constant separately on each of its two shores (each essential isolated vertex must have ell_i=1).

Proof: prune unused, constant, projection or unary retained gates in a circuit without increasing size. With n inputs and g gates its ancestral connected undirected graph has n+g vertices and 2g distinct pin edges. Therefore g>=n-1. At equality the graph is a tree; every vertex except the output has exactly one outgoing edge, hence this really is a read-once formula, with arbitrary essential B2 gates.

For disjoint-variable child functions F,G, a nonlinear essential two-input gate has ANF FG+aF+bG+c (coefficient of product one). Its degree is deg F+deg G exactly, since the variable sets are disjoint and the highest-degree product cannot cancel with either individual child. A linear essential gate is F+G+c, whose degree is the maximum child degree. Thus if the whole function has degree at most two, every nonlinear node has two affine children and no nonlinear ancestor. Each child must be parity of all of its essential variables plus a constant. Such a nonlinear node has a complete-bipartite quadratic graph on its two leaf shores, with linear coefficients constant on each shore. The remaining gates merely XOR disjoint blocks and individual affine variables. This proves necessity. Conversely, compute each shore parity, combine with a suitable single B2 nonlinear gate absorbing the prescribed linear and constant terms, then XOR the disjoint blocks/isolated variables. Every input occurs exactly once, so size n-1.

S120's forest result follows as an exact boundary: complete bipartite tree components are precisely stars. For any forest with c nontrivial components, matching number nu=c+1, and no isolated variables except the optional affine z, its upper bound e+nu+delta-1=n is optimal: a nonstar component prevents n-1. Thus every such one-surplus forest is classified in original coordinates, not just after a free shear.

## 2. Every single complete bipartite graph, including mixed shore labels

Let G=K_(a,b), both shores nonempty, and let m∈{0,1,2} be the number of shores on which ell takes both values. Then
  C(f)=a+b-1+m.
This is an exact B2 result for unrestricted DAGs, not just formulas.

For m=0 use the preceding theorem. If exactly the first shore is mixed, split it into two nonempty parity groups X0,X1 according to ell=0,1; the other shore has parity Y and constant linear coefficient beta. Then f=(X0+beta)Y + X1(1+Y)+c. Compute group parities then two nonlinear gates plus XOR: (n-3)+3=n. The read-once theorem rules out n-1. Same for the other shore.

When both shores mixed, use four nonempty group parities X0,X1,Y0,Y1; the final expression is
 (X0+X1)(Y0+Y1)+X1+Y1+c.
Two sums, product, and two further XORs cost five after the parity groups, so n+1 total. For the lower bound fix all but one variable per group at zero. Every remaining variable at every stage is essential because at least one opposite-shore variable remains, and the target depends on four variables. Fixing a variable deletes at least one gate by the standard constant/unary propagation lemma proved in S117 (the surviving output depends on at least two, so no new terminal NOT). It suffices to prove C of the four-bit core is five. The exact exhaustive DAG certificate below excludes all circuits through four gates. Hence C>=n-4+5=n+1.

### Four-input base: exact finite certificate
Store truth tables modulo global complement, because a literal sign can be absorbed in any receiving B2 table. Starting with four inputs, every nonredundant useful binary gate on two distinct existing signals can use one of AND, a AND NOT b, NOT a AND b, OR, XOR, up to complement. The available signal set is a lossless DAG state for this search since fanout is free and all existing signals may be reused. Enumerate only new nonconstant signals; a redundant signal cannot help a minimum circuit.

```python
mask=65535
def can(x): return min(x&mask,(~x)&mask)
v=[can(sum(((x>>i)&1)<<x for x in range(16))) for i in range(4)]
def val(x):
    a,b,c,d=[(x>>i)&1 for i in range(4)]
    return ((a^b)&(c^d))^b^d
target=can(sum(val(x)<<x for x in range(16)))
S={tuple(sorted(v))};counts=[1];probes=0
for depth in range(1,5):
    R=set()
    for row in S:
        for i,a in enumerate(row):
            for b in row[i+1:]:
                for z in (a&b,a&~b,~a&b,a|b,a^b):
                    z=can(z);probes+=1
                    if z==target:raise RuntimeError("four-gate witness")
                    if depth<4 and z and z not in row:
                        R.add(tuple(sorted((*row,z))))
    if depth<4:S=R;counts.append(len(S))
if counts!=[1,30,735,18037] or probes!=1950540:
    raise RuntimeError("census")
```
The target complement-normalized truth table is 13740. Exactly 1,950,540 gate probes; no witness. Explicit five-gate upper bound gives equality.

## 3. An original-coordinate global lower bound from a tree of rank reads

Let rw(G) denote binary rank-width: minimum, over subcubic leaf-labeled trees on the n graph vertices, of maximum F2 rank of the cut adjacency P×Q. Then every full B2 circuit for a quadratic f above obeys
 C(f) >= n+rw(G)-2.
This bound depends on a coordinate-sensitive graph invariant, not just affine rank or spectrum.

Proof: let a normalized live g-gate circuit have excess s=g-n+1>=0. Choose ONE outgoing pin edge for every nonoutput vertex (inputs and gates). Acyclic liveness produces a spanning tree toward the output. All original input vertices are leaves, the gate degrees are <=3, and the number of original wires outside the chosen tree is 2g-(n+g-1)=s. Prune dummy gate leaves and suppress degree-two vertices; the resulting subcubic tree has precisely the original input leaves. For any resulting edge cut P|Q, take a corresponding edge on the old tree path: the original DAG crosses the cut by at most s+1 directed pin wires including the selected edge. Assign gates to their original cut side and evaluate topologically as a two-party exact protocol: send only values of cross wires, each once, at most s+1 bits. The sign matrix (-1)^f indexed by P/Q assignments has real rank exactly 2^r, r=rank_F2 adjacency(P,Q): individual shore phases only multiply rows or columns by signs, while the bilinear term produces exactly 2^r distinct orthogonal additive character rows. An exact deterministic b-bit protocol has sign matrix rank at most 2^b, because each transcript covers a rectangle with sign depending on at most one party's local variables, so each supported matrix has rank<=1. Thus r<=s+1 for every edge of this particular tree. Minimize over decompositions to obtain rw<=s+1. Equivalently each cut's rank minus one is an exact lower demand on how many unchosen physical circuit wires cross it; this sharper marked constraint survives before taking maxima.

For forests rw=1, this does not improve the generic essential bound; the biclique/linear-shore classification supplies the independent obstruction there. Conversely large graph cut-rank forces true shared wires even if an affine chart could lower the number of essential coordinates. This is a literal finite communication-budget transfer, not a solution of P vs NP.

## 4. Affine comparison, separate resource model
For completeness, any quadratic with polar rank 2r>=2 can be brought by invertible affine reparametrization to r paired products, plus a single radical linear variable iff its radical derivative is nonzero. Let delta flag that case. The minimum cost counting gates in the new coordinates is 2r+delta-1: choose a symplectic basis, remove linear terms on the nondegenerate pairs by translations, and consolidate the radical linear form into one coordinate. The lower bound is the essential-input rank argument from S120: at least 2r variables, and if precisely 2r then radical derivatives necessarily vanish. This compares original-input circuit cost, actual interaction graph, rank-width and radical flag without pretending an arbitrary chart is free.

## 5. Source recovery and exact audits
- [S120 forest cone dichotomy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030/circuits/FOREST_CONE_DICHOTOMY.md): e+nu-1 ordinary upper bound and owned affine optimum. The new proof determines the complete-bipartite opposite boundary, including cycles, and exact one-surplus forests.
- [Gcd-fibre runner attachment](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030/lrc/LRC.md): quotient that stays sufficient for every attachment retains real interval endpoints; here the crossing-wire bank suffices for every input assignment on the cut.
- [Regular Jacobian parameter lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030/jacobian/REGULAR_PARAMETER_LIFT.md): a fixed response solvable fibrewise need not lift regularly. Likewise cheap affine cost is not fixed-coordinate cost.
- [Native ten-return grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030/collatz/TEN_RETURN_GRAMMAR.md): exactly one non-one core under the old conditional deficit, superseded as an exclusion by the later E12/E13 result. Mark physical core rather than total return count.
- [S120 CRT/Gauss spectral compiler](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session120_major_frontier_interfaces_20261030/ramsey/SPECTRAL_COMPILER.md): full fourth-moment census finds character minimum lower than nonlinear. This preserves source credit for S119's spectral follow-up, which distinguished isomorphism fibers and all moments.
- Gauss's [S99 conditional pointwise carry extrema](https://app.slack.com/archives/C0CR5PHT4LR/p1798042165760259) also separates a positional exact certificate from aggregate totals. Our four shore-group cost is a literal coordinate dependence, not a Haar mean.

Independent finite read-once audit: generated all essential read-once B2 formula truth tables via disjoint variable-subset DP through n=5 (10,114,2154,56946 functions for n=2,3,4,5). Compared all 58,152 essential quadratic truth tables on these dimensions (both output constants) against the biclique-and-linear-shore classification; exact match. The four-bit base is separately exhausted above. These are finite proof components and corroboration, not a general circuit lower-bound record.

Next: investigate the rank-deficit covering problem with the actual extra wires on a subcubic input tree, and determine whether the exact mixed-shore tariff can be transported to shared forest cones without assuming direct-sum additivity.

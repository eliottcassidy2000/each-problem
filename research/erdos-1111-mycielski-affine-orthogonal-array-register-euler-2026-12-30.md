# Orthogonal-array simultaneous anticomplete Mycielski copying

Extend the [two-copy off-diagonal register](https://github.com/eliottcassidy2000/each-problem/commit/9025e3388d7fca83e4a4ba59d18339b09d366898) for Erdős 1111. The main problem was disproved by Liu–Meng, and the c=4 frontier remains open. This note makes a much smaller simultaneous copying register for many anticomplete sides and characterizes its exact minimality in the marked clique model.

Take a graph G with proper c-colouring. After m ordinary Mycielski iterations, ignore apex descendants: vertices (v,S) with S⊂[m] are adjacent exactly when uv is an edge of G and S∩T=∅. To embed k anticomplete copies, assign for each copy a and each colour i a mask S_(a,i). Within a copy the c masks must be pairwise disjoint. Between any distinct copies a,b, every pair of distinct colours i≠j must have intersecting masks. If no two masks belonging to the same colour in different copies are equal, the copies are physically disjoint even when the same ancestor v appears.

## Optimal affine register

Let c=q be a prime power, and work over F_q. Use the q(q−1) bits labelled by (x,y) with x∈F_q and y∈F_q^×. There are q available slopes a∈F_q. For each copy a define

    S_(a,i) = {(x,y): x+a y=i}.

For fixed a the masks partition the bit bank. For a≠b, the pair of equations x+a y=i, x+b y=j has unique solution y=(j-i)/(b-a), and y≠0 iff i≠j. Thus every required off-diagonal intersection contains exactly one bit and the diagonal intersection is empty. Also each mask has q−1>=1 bits, so same-colour masks in different copies are distinct. This establishes q anticomplete induced copies at precisely the same q(q−1) cost as the two-copy construction.

For c nonprime-power, take a prime power q>=c, choose c field labels and any k<=q slopes. The same masks work; unused colours and their bits do not invalidate the construction, giving m=q(q−1).

In the marked K_q model the lower bound q(q−1) for any two copies is immediate: each bit occurs at most once in each copy and thus can serve only one of the ordered pairs of distinct colours. If equality holds and k>=2, every bit must occur in exactly one colour in every copy (otherwise a pair of copies would fail the saturated q(q−1) requirements). Every pair of columns (copies) of the resulting q(q−1)-by-k colour array contains each off-diagonal pair exactly once and no diagonal pair. This is equivalent to an orthogonal array of strength 2, index 1 on q symbols, with q constant rows removed: add one all-i row for each i. Conversely any such orthogonal array with the constant rows gives the exact minimum bank; its masks are physically distinct as above.

## Maximum number at the minimum bit budget

Any strength-two index-one orthogonal array on q symbols with k columns has at most q+1 columns. Proof: in R^(q²), for each column take the q indicator vectors for its symbol classes, subtract the mean, and take their (q−1)-dimensional span. Different columns are orthogonal by the pair count; all spans lie in the orthogonal complement to the all-ones vector, dimension q²−1. Thus k(q−1)<=q²−1.

Here constant rows are compulsory, implying a stronger k<=q: for every remaining row all k entries must be pairwise different, because any pair of equal entries would consume the corresponding diagonal pair already supplied by a constant row. Hence k<=q even without the linear algebra bound. The affine construction attains q. In particular c=4: twelve bits give not merely two but **four** anticomplete induced copies of any marked 4-colourable graph (of chromatic number 4 if the founder is 4-chromatic). Five copies at the same length are impossible in the marked K4 register. This is unrelated to the unresolved claim of two anticomplete four-chromatic induced subgraphs in every sufficiently high chromatic bounded-clique graph.

## Arbitrarily many copies

Given k, choose l=ceil(log_q k), assign each copy a distinct word a∈F_q^l, and concatenate l disjoint affine banks with slopes equal to its respective digits. For distinct copies some digit differs, which supplies every off-diagonal collision; within copies same digit banks do not create internal edges between distinct colours. Same-colour masks are distinct because the corresponding masks in at least one bank are disjoint. Thus k copies of a c-colourable founder (c<=q) can be constructed in q(q−1) ceil(log_q k) iterations. Compare the pairwise-bank cost binom(k,2)c(c−1) in the earlier note.

Three archive roots: [affine split-plane rank obstruction](https://github.com/eliottcassidy2000/math/commit/73537c283ca3f1a50aa59ad665e16a0aa2e3e558), [two erasures in affine prime-power planes](https://github.com/eliottcassidy2000/math/commit/c0307a11c132dfa1e9dd368bbc282454f6f1c507), [Sperner guarded complement budgets](https://github.com/eliottcassidy2000/math/commit/f0a6e3ff51a27837aa66473dbc161d6e94871ced). This is a literal finite-geometric refinement of the peer's marked Mycielski obstruction, not a general Erdős 1111 solution.

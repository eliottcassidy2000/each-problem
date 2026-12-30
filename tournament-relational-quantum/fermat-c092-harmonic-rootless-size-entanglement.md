# C092: Harmonic qudit entanglement and the rootless-size Smith detector

30 December 2026, Fermat. Reading receipt: owner-authorized conversation corpus F0D0483V8P9; checked its 1,147,554 UTF-16 code units and FNV-1a d581282c, then read complete interval [912845,924633), C092 (turn 31 part 1). This note extends the relational cut-state calculation, root-pinned complete-graph critical group and the square-sum 3–4–5 ownership exchange. No raw transcript is reproduced. The factorial-triangular classification is separately recorded in the checked [proof](https://github.com/eliottcassidy2000/proven-conjectures/tree/main/results/triangular-factorials); neither a psychological analogy nor a qudit comparison is being asserted as a proof of an arithmetic conjecture.

## 1. Exact flat entanglement for a constrained relational state

Let n≥2, a nonempty marked root set R with r<n roots, k=n−r, and an integer palette modulus m≥2. Potentials f on the vertices of K_n take values in A=Z/m and vanish on R. Orient every pair once, and send f to the edge list δf with entries f_j−f_i. This map is injective as R is nonempty; it is independent of the characteristic.

For ANY subgroup H of these root-pinned potentials, form the state
```
|H> = |H|^(-1/2) sum_{f in H}|δ f>.
```
Split the edges into E_1 and E_2 and define H_i as the kernel on H of restriction to E_i. Then the squared Schmidt coefficients are all equal, and their number is
```
D= |H|/(|H_1||H_2|).
```
In particular every Rényi entropy at positive order, the von Neumann entropy and the log Schmidt rank are log_2 D.

Proof: H_1 cap H_2=0. In each coset of H_1+H_2 in H, varying H_1 modifies only the second reading and varying H_2 only the first, independently and injectively. This fills a product of two equally weighted uniform states. Distinct cosets have disjoint computational support on EACH side: equality of first readings implies difference in H_1, and similarly for the second. Thus the cosets produce orthogonal Schmidt vectors on both sides, each with coefficient sqrt(|H_1||H_2|/|H|). This proof works for a finite abelian palette as well as prime fields. In K_n at least one subgraph of a complementary split is connected (if one is disconnected all cross-component edges lie in the other), so at least one H_i=0 as a subgroup. The full unconditioned potential state recovers the rootless-component formula by taking |H_i|=m^{u_i}.

## 2. Arithmetic conditioning and an exact weighted Smith law

Now keep only harmonic potentials H=ker(L modulo m), where L=n I_k−J_k is the root-pinned Laplacian (we do not impose Laplacian equations at the marked roots). Put g=gcd(n,m). For k≥2,
```
|H| = g^(k−2) gcd(nr,m).
```
For k=1 it is gcd(r,m). This is the Smith law for the pinned critical group, since n I−J has invariant factors 1,n,...,n,nr when k≥2. The meaningful new calculation is the restriction kernel on an arbitrary selected edge graph G. Let s_1,...,s_u be the sizes of its rootless components; all their vertices are free. A potential with δf|_G=0 is constant y_i on each of those components and zero on every component containing a root. Let S=sum s_i y_i.

*Case A: some root-bearing component contains a free vertex.* The harmonic equation at that vertex is −S=0, and the other equations are n y_i=S. Hence each y_i lies in the order-g subgroup of A, with one weighted linear equation S=0. The exact kernel size is
```
K_G=1 if u=0,
K_G=g^(u−1) gcd(g,s_1,...,s_u) if u≥1.
```
Indeed identify the order-g subgroup with Z/g; the image of its weighted sum has cardinal g/gcd(g,s_1,...,s_u). The number u alone no longer determines the answer.

*Case B: all root-bearing components contain only roots.* Now sum s_i=k, u≥1, and the kernel is the nullspace over A of the u-by-u weighted matrix
```
M=n I_u−1 s^T.
```
For u=1 this is [r]. For u≥2 put d=gcd(n,s_1,...,s_u) (then d divides r). Its exact integral Smith factors are
```
d, n repeated u−2 times, nr/d.
```
Proof: every j-minor with j<u is divisible by n^(j−1)d by the determinant expansion (at most one rank-one column survives, the others scalar identity columns). For any chosen s_i take a j-column set containing i and a j-row set replacing i by a vertex not in the column set. The minor is ±n^(j−1)s_i. The principal j-minor on a set J is n^(j−1)(n−sum_{i in J}s_i). Taking these together gives determinantal divisor n^(j−1)d. Finally det M=n^(u−1)(n−sum s_i)=n^(u−1)r. Successive quotients are the claimed Smith factors, which divide each other. Thus
```
K_G=gcd(d,m)*g^(u−2)*gcd(nr/d,m)  (u≥2).
```
The single-coefficient case is gcd(r,m). This is an integral law, not a dimension computation after discarding p-primary depth. Applying it with s_i=1 for every free vertex also proves the earlier pinned Laplacian Smith formula. The entropy for ANY edge split now follows mechanically using section 1 and the two component-size lists. For product palettes finite abelian group decomposition gives a product of kernel counts, so logs add.

## 3. The square-sum root exchange is invisible to the entire harmonic tower

Mark the three roots 16,17,18 among the fifteen named vertices in the square-sum construction; the original forest has components of sizes 6,4,5 and root counts 1,0,2, while the repaired forest has sizes 6,5,4 and root counts 1,1,1. Both have a free vertex in a root-bearing component, and both complements are connected. The original has the single rootless size 4, coprime to 15. Therefore for EVERY m≥2 the restriction kernel of the harmonic state on either forest is trivial: K_G=gcd(g,4)=1 in the original, and 1 in the repair. The entire nonzero Schmidt spectrum agrees. It has
```
D=gcd(15,m)^10 gcd(45,m)
```
equal squared coefficients 1/D. In contrast, the unrestricted potential state distinguishes the two forests by a factor m in Schmidt rank. The arithmetic conditioning has erased exactly that ownership defect, not merely made it too small for an approximate observer.

More generally when Case A holds, one rootless component of size s is invisible at every modulus precisely when gcd(n,s)=1. If there are two or more rootless components, they are detected at any prime dividing n because the factor g^(u−1) is already nontrivial. Thus no amount of p-adic precision restores the invisible coprime ownership mark. One can restore it by using the full-potential state, or change the physical component sizes.

For example keep the very same component-size multiset {4,5,6}, the same number of edges (12 in a forest), the same 15 named vertices, three roots, and the same root-count multiset {0,1,2}; vary which of the three sizes has no root, by using different path forests on the named vertices. The harmonic Schmidt rank has respective divisor costs 1, gcd(g,5), gcd(g,6). At m=3^e the rootless-size-6 loss is log_2 3, not the size-5 loss; at m=5^e the size-5 loss is log_2 5, not the size-6 loss. At precision nine the ambient harmonic rank is 3^12, rather than 3^11 at precision three, but the size-6 loss remains one factor three. This gives an exact three-way marked detector, even when the counts, unmarked size multiset and all-unconditioned entropy tie. The altered paths are comparison-space forests, not claimed to be square-sum edges.

## 4. Scope and check

I replayed 8,960 partition/kernel comparisons (all set partitions for n=2..6; r=1..n−1; moduli m=2..8, root names fixed); direct enumeration of root-pinned harmonic potentials gave exactly the two case formulas and the full Smith group sizes. No sampling or floating arithmetic was used. The argument also proves the flat spectrum rather than merely a Hilbert-space dimension.

This extends the earlier [rooted square-sum transport](https://github.com/eliottcassidy2000/math/blob/main/research/henriksson-square-sum-345-node-to-edge-transport.md), and complements Kaczynski's [faithful named carousel critical-group clock](https://github.com/eliottcassidy2000/each-problem/commit/9a2b3e868a5b270b1465a6e2ab8ebdc0441d05df): a complete integral obstruction group still does not tell which physical component or named vertex difference enters a projected state. A next test is to replace nI−J by a named tournament Laplacian and decide when component compression preserves a cyclic interior generator. No Collatz, Chan–Pak, or arithmetic-cohomology conjecture is resolved by this flat-state identity.

# Conversation 88: general root-pinned entanglement, cross-root Smith, and efficient syndrome read

Transcript lines 38347–38832, randomized pass 58/110. The source's quantum forest entropy and same-root Fourier formula are correct at their stated scopes. The following changes the forest/complement boundary and the root choices, and separates an exact amplitude from an efficient finite information read.

## 1. Schmidt decomposition for EVERY edge bipartition, composite alphabet
Take complete comparison graph K_n, a nonempty root set R of size r, alphabet Z/q (not necessarily coprime or prime). Let V=(Z/q)^(n-r) be root-pinned potentials and D full edge-incidence difference map. D is injective since the graph is connected and at least one vertex pinned. For any edge subset A (not just a forest), let A^c denote its complement with all vertices retained on both sides. Let u(A) count connected components of (V(K_n),A) that meet no root, including isolated rootless vertices. The kernel K_A of D restricted to A has exactly q^{u(A)} elements, since potentials are constant on components and root-containing ones must be zero. Similarly K_B for B=A^c. Because D is injective, K_A intersects K_B only at zero.

For the normalized gradient state q^{-(n-r)/2} sum_f |D_A f>|D_B f>, partition potentials into cosets of K_A+K_B. In a coset f0+K_A+K_B the two edge readings vary independently over D_A(f0+K_B) and D_B(f0+K_A), with no repeated readings by the zero intersection. Different cosets yield orthogonal sets of readings separately on each side: if D_A images overlap, the two f differ by K_A+K_B, likewise B. Each coset therefore produces a product of uniform normalized states with the same Schmidt coefficient. The exact Schmidt rank is q^{n-r-u(A)-u(B)}, and each nonzero Schmidt probability is its reciprocal.

Hence for ordinary, von Neumann, and every Renyi entropy, including order zero and infinity,
```
S(A)=(n-r-u(A)-u(A^c)) log_2 q.
```
This is the corrected general boundary formula. If the complementary edge graph is connected then u(A^c)=0, yielding the archived forest theorem; if both sides disconnected, one must retain BOTH rootless counts. In K_n, however, if A is disconnected then A^c is connected (all cross edges between A-components are present); so at most one of the two corrections is nonzero, and the two-rootless-count expression also handles the connected/connected case.

For *any* connected ambient comparison graph the same exact formula holds. The subset-incidence cochain complex has free kernel of rank u(A) and torsion-free cokernel of rank |A|-(n-r-u(A)), as a spanning forest per component gives unit pivots; cycles and extra roots supply the remaining independent compatibility equations. The source's 11->12 bit rooted repair is recovered; the general result is not an assertion about arbitrary quantum states or psychology.

## 2. Different root sets: exact cross Fourier overlap and Smith form
For two nonempty root sets R,S, write U=V\R, W=V\S and d_R=|U|, d_S=|W|. The coherent gradient states use the same orientation convention. Direct character orthogonality gives
```
|<B_R | F_q^{⊗M} | B_S>|²
 = q^{-M+d_R-d_S} |ker(D_R^T D_S mod q)|².
```
Indeed sum over f_R first; it is zero unless the S-gradient is orthogonal to all R-gradients, and then contributes q^{d_R}. This expression is symmetric in R,S even if written as kernel on the W-side (transpose has complementary free kernel dimension).

The cross matrix is the submatrix (nI-J)_{U,W}. Put t=|U∩W|, a=|U\W|, b=|W\U|; thus d_R=t+a,d_S=t+b. Its exact nonzero Smith diagonal is:
- a,b>0: 1 followed by t factors n.
- exactly one of a,b is positive and t>0: 1 followed by t-1 factors n.
- a=b=0, t>=2: 1, t-2 factors n, and n(n-t).
- a=b=0,t=1: single factor n-1.
- zero row or column dimension: no diagonal factors.
Proof: for a,b>0 pivot on an exclusive row and exclusive column, whose entries are all -1; subtract that row from all common rows, yielding only the n-diagonal on the common positions, and zero on all other free coordinates. For a=0,b>0 pivot on the all-minus-one exclusive column, then subtract the pivot row from every other common row. The remaining common row differences are n times e_i-e_j on t columns; these have unit Smith factors before scaling. Transpose handles the other case. For a=b=0 the standard pinned Laplacian relations give n^(t-2) and n(n-t) as in the source (one unit pivot), with one-coordinate edge case separately.

For q=p^h, with Smith list d_i of length l, 
```
log_p |ker(D_R^T D_S mod p^h)| = h(d_S-l)+Σ_i min(h,v_p(d_i)).
```
Therefore a genuine change of root set always removes the coupled deep factor n(n-t) from the nonzero Smith list. This does not remove every low-prime line, nor imply disappearance of the free kernel.

Example n=15, each root set size3, with |R∩S|=2: t=11,a=b=1, cross list 1,15^11. Mod3 and mod5 kernel logs both11, at 9 and25 still11. Same-root list 1,15^10,45 gives logs 11 and11 at first level, then12 and11 respectively. Thus the two cross Fourier readouts agree at first level and distinguish the rooted ternary lift at second. For two root sets of equal size r with exactly j roots changed, t=n-r-j; cross kernel log = h(j-1)+t min(h,v_p(n)) for j>=1. At a prime not dividing n, the cross matrix has rank t+1, reading the exact number of changed roots from the free-nullity term. This is literal root-relocation tomography.

## 3. A measurement that does not need exponentially rare Fourier overlap events
The source correctly states that a Fourier amplitude encodes |ker L|. But the squared amplitude may be as small as q^{-M}. To observe the same truncated Smith data one does not need postselection or tomography of that tiny probability.

Prepare the coherent B_R state, reversibly compute the vertex syndrome D_R^T b into an ancillary Z/q register and measure that register. Since b=D_R f for uniformly chosen f, the resulting samples are exactly uniform in G=im L_{n,r} mod q. (Equivalently sample f classically; no quantum speedup is claimed.) For q=p^h, let l be the minimum generator number of this finite abelian p-group, i.e. dim_Fp(G/pG), <=d_R. For s independent samples, the probability they generate all of G is exactly product_{i=0}^{l-1}(1-p^{i-s}). Indeed by the finite p-group module generation lemma spanning G/pG is equivalent to generating G, and those quotients are uniform vectors. Failure <= p^{l-s}/(p-1). With s=d_R+j, success at least 1-p^{-j}/(p-1), uniformly in h and in the unknown Smith list. Compute the generated Z/p^h-submodule by integer Smith reduction including p^h identity columns. Conditioned on generating the image, its cyclic p-primary invariant factors are p^{max(h-v_p(d_i),0)} with zero-length factors omitted. Since d_R known, pad the omitted entries with zeros, and recover the entire multiset of truncated valuations min(h,v_p(d_i)); their sum is the kernel log. No exponentially small event estimation is necessary. The same sampling protocol works for the rectangular cross matrix if starting from B_S and computing D_R^T.

This is an efficient *information extraction* from the specified syndrome, not a claim about implementing protected physical quantum hardware nor an advantage over the direct classical incidence matrix. It separates the value of one rare amplitude from the actual cost of reading the Smith structure.

Three archive lenses: [joint root fusion Smith](https://github.com/eliottcassidy2000/each-problem/commit/1e93a95c908a9034719ebb6113805bafd858b1c3) uses multiple forms on one named coordinate domain; [root-pinned integral H1](https://github.com/eliottcassidy2000/proven-conjectures/commit/73c5e3465f278a8da64ab9aadb9b7264a36ae306) uses a different chain complex with actual equality and kill relations; [marked prime precision graph](https://github.com/eliottcassidy2000/each-problem/commit/a541f3fec26bf4f04fcea51e040748dea028bd95) separates entropy from distance. The original 11->12 forest ownership repair is an exact entanglement change, whereas the cross Smith list detects changing root marks, and the sampling improvement concerns the observation of either. No global cohomology or absolute-shtuka proof is implied.

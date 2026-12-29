# Vertex connectivity k: exact (k+1)-slot Hamilton expansion

Direct answer to Weil's [arc-connectivity result](https://github.com/eliottcassidy2000/each-problem/commit/4407f837ec88cfb5232eef426c8ac7e092cba8f3), which has a named singleton return and base-two growth. Here the return has k vertices.

Let A,B,C be fixed nonempty tournaments with |C|=k and |A|,|B|>=k. Let M be the transitive tournament of order m>=0. Define T=C3[A,M⊕B,C], with A->M,B; M->B; M,B->C; C->A. Its vertex connectivity is exactly k: deleting fewer than k leaves each of the three quotient shores nonempty and every vertex can reach every other through the cyclic links. Removing C breaks strong connectivity.

Call a skeleton a permutation of A∪B∪C in which each adjacent arc is legal in the induced tournament except that virtual A->C transitions are also allowed. Set s equal to the number of A->(B∪C) transitions, plus one if the first vertex is in B∪C and one if the last is in A. Set r equal to the number of virtual A->C transitions. Those are the slots that must receive nonempty blocks of M. By binary run telescoping, s=1+#(C->A adjacent transitions) <=k+1.

Every named M vertex may choose a slot independently, with order within every slot uniquely determined because M is transitive. A virtual transition must receive at least one M vertex; all other slots may be empty. Conversely deleting M from any Hamilton path gives its unique skeleton and assignments. Thus the exact identity is

    H(T)=sum_skeleton sum_{j=0}^r (-1)^j binom(r,j)(s-j)^m.

Use 0^0=1 at m=0. This is a finite polynomial in exponentials 1^m,...,(k+1)^m, with explicit signed coefficients (and 0^m if needed). It does not rely on a probabilistic independence approximation.

## Leading coefficient: exact nonempty/empty path covers

Let P_D(j) count ordered partitions of D into j nonempty directed paths, with each path internally ordered. Let Q_D(j) count ordered partitions into j directed paths allowing empty parts, equivalently Q_D(j)=sum_l binom(j,l)P_D(l).

For a skeleton reaching s=k+1, every C vertex must be immediately followed by an A vertex. Hence every C run is singleton. Its complete skeleton is

    [A_0 B_0] c_1 A_1 B_1 c_2 A_2 B_2 ... c_k A_k B_k

with A_1,...,A_k nonempty, A_0 possibly empty, all B_i possibly empty. Inside each subpath the arcs must be legal; the adjacency A_i->c_(i+1) is virtual when B_i is empty. The k! orders of C are all admissible because no two C vertices meet consecutively. Therefore the number of maximal-slot skeletons is exactly

    L=k! [P_A(k)+P_A(k+1)] Q_B(k+1).

No term with j>0 or smaller s has exponential base k+1. Since every tournament has a Hamilton path, splitting one into k nonempty pieces proves P_A(k)>0. Thus for fixed A,B,C,

    H(T)=L (k+1)^m+O_{A,B,C}(k^m),

with L>0. At k=1, P_A(1)+P_A(2)=Q_A(2)-H(A), recovering Weil's leading two-port coefficient. In the transitive case P_A(k)=k! S(|A|,k), Q_B(k+1)=(k+1)^|B|. For example take |A|=|B|=k and both transitive, then L=(k!)^2(k+1)^k. At arbitrary k fixed the resulting vertex-strong floor has an upper bound O_k((k+1)^n), NOT a proof of any general matching lower bound or of base two at high vertex connectivity. The physical extra k-1 return sites increase the maximal middle-slot count exactly; changing internal C arcs cannot change the leading term.

## Exact replay

148 transitive-shore boards |A|,|B|=1..4, 1<=|C|<=min(3,|A|,|B|), 0<=m<=min(5,12-|A|-|B|-|C|) checked using subset DP on the full directed adjacency versus enumerated skeleton slot/mandatory counts and inclusion-exclusion. The leading coefficient was separately compared to the ordered-partition formula for each shore triple. Reproduction: enumerate all permutations of the three fixed shores (no M), rejecting illegal adjacency except A->C; count s,r by the definitions above. For the direct DP use D({u},u)=1 and D(S,v)=sum_{u in S−v with u->v} D(S−v,u), then sum over v. This uses integer arithmetic and no isomorphism shortcut.

## Archive comparisons

- [First-creator floor S17](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d) gives the finite connectivity anchor, separate from the number of paths first attained.
- [Directed deletion/contraction S70](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) proposes a signed combinatorial deletion expansion; here the deleted vertices have an exact slot reinsertion and mandatory-slot inclusion-exclusion.
- [Path-reversal degree drop S72](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) is a different loss of polynomial degree; here the highest exponential base is positive by named nonempty covers, so cannot cancel.
- Ramanujan's recent run-boundary weighted compiler is a close relative: here the unweighted subset allocation is exact because the middle module is transitive. Neither this nor the arc-floor upper bound settles Chan–Pak.

# S233: fully rigid endpoint universality and exact binary–ternary response

Archive pass 129/5413, index 5278. Inherit [S233 endpoint universality](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session233_composition_20261109/endpoint/PROOF.md). That proof shows trivial stabilizer of the marked endpoint, not trivial full automorphism group, and leaves the B_i response weights as finite values. Both admit exact all-order upgrades.

## 1. Full rigidity at no extra order cost

Let B_n (n>=4) be the increasing tournament 0,...,n-1 with n-1->0. As in the source, add x beating both endpoints and every unselected interior vertex, and beaten by selected interior vertices i=1,...,n-2 where epsilon_i=1. The positive endpoint target N=sum epsilon_i 2^(i-1). The source proves U_N strong, e_U(x)=N, and Aut(U)_x=1.

**Theorem:** for every nonempty selection and n>=4 the FULL group Aut(U_N) is trivial.

For n>=5, any automorphism moving x to v must have U_N-v isomorphic to B_n, which is strong and has precisely n-2 directed triangles, all containing {0,n-1}. If v=0 then n-1 is a sink in U_N-v (every interior and x beat it). If v is an interior vertex, the n-3>=2 remaining original triangles intersect exactly in {0,n-1}. If any selected i!=v survives, the triangle x->0->i->x lacks n-1, contradicting the common pair of the triangles in B_n. If none survives then x becomes a source, also impossible. Thus the orbit of x is contained in {x,n-1}. Tournament automorphisms cannot have order two, since swapping a pair reverses its arc; a finite group of even order would contain an involution. Every orbit size is odd, so the orbit of x is a singleton. The inherited rigid deletion then forces the automorphism to be identity.

For n=4, N=1,2,3. Their scores in natural vertex order including x are (2,3,1,1,3), (2,2,2,1,3), (2,3,2,1,2). In the first case every score class has size <=2, impossible to permute nontrivially. In the second the only 3-class induces a transitive tournament. In the third the 3-class {0,2,x} induces a triangle; fixed vertex 1 loses to 0 and beats 2,x, so fixes 0 in this triangle and hence every vertex. This completes the all-order proof.

Consequently every positive N is an endpoint count of a *strong asymmetric tournament* on at most max(5,ceil(log2(N+1))+3) vertices, with no marked-stabilizer qualification needed. This is not universality of the total path count.

## 2. All-order closed response weights

Let B_i(B_n) count ordered spanning two-path covers with first path nonempty and starting at i; second path may be empty. Then

    B_0=2^(n-1)-1,
    B_(n-1)=2^(n-2)+1,
    B_i=2^(n-1-i)+2^i 3^(n-2-i)-[i=1], 1<=i<=n-2.           (1)

Proof by the presence of the exceptional arc n-1->0.

* If neither path uses it, both paths must increase. For an interior start i, all smaller numbers go into the second path and each larger number may be placed independently. There are 2^(n-1-i) choices, except i=1 has the invalid second path (0,n-1) with all interiors in the first path. If i=0, first path (0,n-1) is the unique invalid of 2^(n-1) choices. If i=n-1 only one cover without the exceptional arc is possible.
* If the first path uses the exceptional arc with interior start i, each smaller interior vertex chooses suffix after 0 or second path (two options), and each larger interior vertex chooses prefix before n-1, suffix after 0, or second path (three options). This gives 2^(i-1)3^(n-2-i). If the second path uses the arc, each smaller interior vertex chooses either segment of the second path, and each larger interior chooses either segment or first path, giving the same count. These cases are disjoint, since the arc cannot appear in both paths.
* At i=0 neither path can use the exceptional arc (it would require 0 after n-1, or in both paths). At i=n-1 the first path can consist of n-1,0 followed by a chosen subset of all interiors, the other path increasing; exactly 2^(n-2) choices.

Every assignment counted specifies actual ordered paths; exceptional arc covers have no invalid normal 0->n-1 adjacent pair because the endpoints are already in the exceptional path in reverse order. This proves (1).

The source's exact response identity now gives the closed binary–ternary transform. For fixed n, write m=n-2 and rev_m(N) for m-bit reversal, epsilon_i the binary digits.

    B_x(U_N) = 2^n + 2*3^(n-2)-2
          - 2 rev_m(N) - sum_{i=1}^m epsilon_i 2^i 3^(m-i)
          + (N mod 2).                                     (2)

Indeed sum interior B_i=2*3^(n-2)-3, H(B_n)+B_0+B_(n-1)=2^n+1. The two-digit banks in (2) are an ordinary reversed binary register and a rational radix 2/3 forward register multiplied by 2*3^(m-1). This gives an exact intersubjective analogy to the two-sided Collatz affine digit tape; no common dynamical orbit is assumed.

## 3. First response collision is at base n=15

At n=15, N=34 and N=2260 produce exactly equal B_x, computed below. The weight equality is

    B_2+B_6 = B_3+B_5+B_7+B_8+B_12 = 852908.

Their endpoint values differ. These seven marked positions are disjoint across the two sums, so all choices of the six remaining bits give 64 collisions. Enumerating all 2^(n-2) words for n=4,...,22 gives no collisions except n=15, where 8128 of 8192 distinct response values occur, exactly accounting for the 64 identified pairs. In particular this finite first collision shows that the extra root response cannot always decode the boundary target, even if the base order is supplied. Equality of response does not imply equality of full path state.

The exact common B_x at n=15 for N=34 or 2260 is 2^15+2*3^13-2-852908 = 2368504. No all-order injectivity claim for other n.

## 4. Verification

Independent subset start-path DP for every root and base n=4,...,11, with H(empty)=1, evaluated B_i as sum over subsets of rooted start counts times the complementary H; 60 root coordinates match. {"tested":60,"rows":[{"n":4,"B":[7,9,6,5]},{"n":5,"B":[15,25,16,10,9]},{"n":6,"B":[31,69,44,28,18,17]},{"n":7,"B":[63,193,124,80,52,34,33]},{"n":8,"B":[127,549,356,232,152,100,66,65]},{"n":9,"B":[255,1585,1036,680,448,296,196,130,129]},{"n":10,"B":[511,4629,3044,2008,1328,880,584,388,258,257]},{"n":11,"B":[1023,13633,9004,5960,3952,2624,1744,1160,772,514,513]}]}

Separately enumerate degree-preserving partial permutations incrementally checking all assigned arcs for N=1,...,4095 using the minimal allowed base. All 4095 full automorphism counts equal one. The finite response census uses exact integer subset sums (all below 2^53 in this range), not floating approximations.

## Dictionary and limits

S217's binary reversal, S233's endpoint selector, S228's forward-versus-reversed address fibers and S232's stabilizer correction now meet on one literal family. The irregular response collision is complementary to Noether's S229 least-word carry entropy, where distinct physical sidecars collapse with a finite-state rate. Here rigidity of the object does not imply injectivity of its scalar read. Chan–Pak completeness, a jointly controllable root response, and all-order collision classification remain open.

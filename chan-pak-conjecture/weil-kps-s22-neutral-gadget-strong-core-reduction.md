# KPS S22 transfer: sign-flip gadgets reduce to one strong core or two adjacent marked cores

[Source gadget law and sign flip criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5130-sign-flip-towers-gadget-transfer-law-and-seeds-of-both-signs.md) (THM-5130). Its 4x4 transfer has offset r+=r_X r+kappa_X M, where r_X=H(X)-w, kappa_X=Pi_2(X)-2(w+w3). A universal sign flip is precisely (r_X,kappa_X)=(-1,0). The archived finite census of neutral gadgets through seven is not assumed to be an all-order classification.

We establish an exact reduction for reducible gadgets, including the previously untracked w3 term.

## 1. Both marked ends in one strong component

Write X as ordered sum C1=>...=>Cs of strong components. Suppose all selected vertices P lie in C_a. Then

    r_X = r_(C_a) product_{i != a} H(C_i),
    kappa_X = kappa_(C_a) product_{i != a} Pi_2(C_i).

The first is the source's known offset law. For the second, interpret w+w3 literally as the number of ordered triples D1,D2,D3 covering X, where D1 ends at e in P and D2 starts at f in P, with e!=f, and D3 may be empty. Every earlier component can occupy only D1 or D3 (D2 starts at f); every later component only D2 or D3. Its contribution is exactly Pi_2(C_i), ordered covers by two possibly empty paths. Within C_a the count is w_a+w3_a. Concatenate the chosen components in their forced order on each path. This is a bijection, including the possibility of empty D3 in the entire graph. The same factorization holds for Pi_2(X). Subtracting gives the equation.

Because H(C)>1 for every nontrivial strong component, a sign flip in this case is exactly a sign-flip strong core with arbitrary singleton prefix and suffix. Padding cannot create a neutral sign flip from an obstructed core.

## 2. Marks across components

Suppose r_X=-1 and H(X)=h>=3. From the archived cross-component W_ef>=h, every pair of marks in different SCCs contributes at least h to w=h+1. Two such pairs are impossible. Consequently P consists of exactly two marks, one in a component A and one in a later component B. If an intermediate component is present, its Pi_2/H>=2 makes the single cross pair's contribution at least 2h, using the archived F2 formula, again impossible. Hence A and B are adjacent. All outside components are singletons: the integer factor of their H products divides r_X=-1, as follows from the literal ordered two-cover and one-cover factorization for marks confined to the consecutive two-core interval. If h=1, X is transitive and THM-5130 already gives exactly distance 1 or 2.

Let the adjacent selected cores be A=>B, e in A, f in B. Write U_A(e),V_A(e),End_A(e),Start_A(e) as in THM-5130.

The exact cross offset condition is

    w = U_A(e) V_B(f) + End_A(e) Start_B(f).

The first term has D1 ending at f, D2 starting at e. The other term has D1 ending at e and D2 starting at f, so they must cover their own shores entirely. Since every strongly connected tournament has a Hamiltonian cycle (singleton interpreted separately), End_A and Start_B are at least one. Also U_A>=H(A),V_B>=H(B). Therefore w=H(A)H(B)+1 holds **if and only if**

    U_A(e)=H(A), V_B(f)=H(B), End_A(e)=Start_B(f)=1.

The nonnegative integer surplus cannot be hidden in a product when the endpoint product is already at least one.

## 3. The remaining exact neutral equation

Define U3_C(o) as the number of ordered covers of C by three paths, first starting at o, the other two possibly empty. Similarly V3_C(o) requires the first path to end at o. These are not the source's lower-case u3 (which requires all three paths nonempty). In its notation U3=2u−sigma+u3.

Then, with marks exactly {e,f} in A=>B,

    w+w3 = V_A(e) U_B(f) + U3_A(e) V3_B(f).

Proof: allow the third path to be empty in the whole graph. For the oriented pair e,f, in A only D1 and D3 can occur, in B only D2 and D3 can occur; the local choices are the first product. For the oriented pair f,e, all three paths may occur on both shores, with D2 starting at e and D1 ending at f respectively. Count independently, concatenate any nonempty segments on corresponding named paths; all cross arcs point forward. This is bijective. No equality assumptions are used for this formula.

Thus the cross-core sign-flip condition is precisely the four equalities of section 2 and

    Pi_2(A) Pi_2(B)
      = 2 [V_A(e) U_B(f) + U3_A(e) V3_B(f)].

For the outside singleton components kappa is again multiplied by their Pi_2 product, using the two-path choices before and after the marked consecutive interval. This gives an all-order test on at most two adjacent strong cores and no other data. It does not assert that no such nontrivial pair satisfies it, nor that all sign flips are transitive. The all-strong-core and reduced adjacent-core classifications remain open.

## Literal verification

For labelled A,B with 1<=|A|,|B|<=3, enumerate all permutations and all placements of one or two cuts (allow empty segments), independently count W, W3, Pi2, U3, V3, E,S. For the join A=>B test each cross mark pair against both formulas and each nonempty P⊂A against r and kappa factorization. 1,534 labelled cases passed. The algebraic facts above give all-order validity.

This splits the old neutral-gadget problem into real strong carriers rather than repeated tests on singleton padding. It also parallels the prior conjugacy and endpoint bookkeeping: scalar residue compatibility is not a sufficient substitute for an explicitly retained marked cover tensor.

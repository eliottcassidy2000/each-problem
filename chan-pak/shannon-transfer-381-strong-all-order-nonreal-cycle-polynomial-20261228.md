# Strong nonreal odd-cycle and triangle-packing polynomials at every order >=9

Source S18, [pinned archive](https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d). Its order-nine counterexample is correct, but two explanations require repair: 10 of the 12 triangles contain vertex 3, not 11, and the cubic Newton inequalities are a1^2>=3a2 and a2^2>=3a1 a3. The earlier Turan argument miscalls a K4-free compatibility graph triangle-free. The proper clique number d bound gives Newton's first inequality for all degrees d>=2, as in the preceding transfer.

## Explicit family
Take an ordinal sum A->B->C->D (all forward arcs), where A,B are directed triangles, C is a transitive c-vertex tournament (c>=1), and D is a singleton. Add root v. Inside A, v beats exactly two vertices; all vertices of B beat v; v beats every vertex of C; D beats v. This tournament has n=c+8 vertices, is strong (v reaches A, each block reaches D, D reaches v), and deleting v leaves exactly two directed odd cycles. At c=1 it is the archived order-nine example up to relabeling: A={2,5,8}, B={0,4,6}, C={7}, D={1}, v=3.

Let P3(z) count vertex-disjoint directed triangle packs and P(z) count all vertex-disjoint directed odd-cycle packs, empty pack included.

Then
    P3(z) = 1+(c+11)z+(2c+4)z²+c z³.
    P(z) = 1+(33+61t)z+(2+8t)z²+t z³,  t=2^(c-1).
    H = P(2) = 75+162t.

Both polynomials have nonreal roots for every integer c>=1, in particular for *every* tournament order n>=9 there is a strong counterexample. These are actual Hamilton counts, not an unrestricted Chan–Pak construction.

## Triangle proof
There is one v-triangle inside A, six from A to B (two possible starts, three endpoints), two from A to D, and c from C to D. Together with two old triangles this gives a1=c+11. A v-triangle avoiding A must use C,D (c choices); one avoiding B has 1+2+c choices. Thus a2=1+c+(3+c), a3=c. The cubic discriminant is
    1680-2628c-351c²-24c³ < 0.
The second Newton difference is (c−1)(c−16): it fails at c=2,...,15 and holds again for c>=16, though the roots remain nonreal. This is a sharp illustration of why the discriminant is stronger than Newton.

## Full odd-cycle proof
Every cycle outside A,B contains v, so packs use at most one such new cycle. Let F be the number of odd cycles containing v and F_X denote those avoiding a named old block X.

The odd cycles entirely on v+A: exactly 1. Directed A paths beginning at a vertex beaten by v have two choices at each length 1,2,3 (length counts vertices); write a(u)=2u+2u²+2u³. B permits three paths of each positive length 1,2,3: b(u)=3u+3u²+3u³.

The cycles ending in B before returning to v must start in A, and have an even total number of vertices besides v. Their number is the even-coefficient sum of a(u)b(u), equal to (54+6)/2=30.

A cycle ending in D can start in A or C. If it starts in A it may traverse any one B path or none and any chosen increasing subset of C. If it starts in C it cannot visit A,B. Select an odd number of vertices before D, giving the odd-coefficient sum of
    [1+a(u)(1+b(u))](1+u)^c.
As c>=1 this is half the value at 1, i.e. 61*2^(c-1). The empty selection never contributes to the odd sum. Hence F=31+61t. Avoiding A leaves only C->D cycles, so F_A=t. Avoiding B preserves the one internal A cycle and the D-ending count with polynomial (1+a(u))(1+u)^c, so F_B=1+7t. Avoiding both also gives t. Consequently P=(1+z)^2 + z(F+(F_A+F_B)z+t z²). The correct cubic Newton inequality at k=2 fails since
    3(33+61t)t-(2+8t)^2 =119t²+67t-4>0.
The odd-cycle formula now gives actual H; the strong family by itself cannot settle the missing odd counts.

## Replay
Construct the adjacency for c=1,...,7, enumerate every directed odd cycle with least vertex first, form disjoint mask packs or equivalently use vertex-subset dynamic programming. Compare H by Hamilton path subset DP. Exact replay passed for c=1,...,7: H=237,399,723,1371,2667,5259,10443. For c=1 the triangle and full polynomials reproduce exactly (1,12,6,1) and (1,94,10,1), even though the claimed rooted degree 11 in the archive is incorrect. The coefficient identities above establish all c.

Related ideas: the [two-port apex operator](https://github.com/eliottcassidy2000/each-problem/commit/4e3a95334390d44bb1d2e6c870e605b9251b0a0b) preserves physical cycle-packing deficits; here a single old seam sustains a spectral root obstruction. The old [first-creator generation census](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d) similarly requires keeping literal ports. Neither a count identity nor a root location transfers without those ports.

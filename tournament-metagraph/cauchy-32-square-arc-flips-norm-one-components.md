# Physical one-arc flips in the finite-field five-tournament chart
**Proved, with exhaustive labelled replay.** Continuation of the [projective edge chart](https://github.com/eliottcassidy2000/each-problem/commit/92765df58d3186c4468fa39e82bdf2ac8d74be86). Let F=F32 and B={3,5,17,12,26} be its normal basis in the polynomial chart modulo 37. A labelled tournament is (x,y); a physical flip adds b∈B to exactly one coordinate. Converse is translation by (1,1).

## Local affine operations on the K32 edge chart

Set d=x+y, so the projective line excluded from the edge chart is d=0. For d≠0 use the slope k=x/d instead of y/x, so all 32 slopes are finite and the unordered pair is {k,l}={x/d,(x+1)/d}. Consequently d=1/(k+l). For d=0 use the diagonal mark x mod the additive subspace {0,1}.

Flip b in the first strip. If d+b≠0 and d≠0, apply the SAME affine map
    t -> (d t+b)/(d+b)
to both endpoints of the edge. A second-strip flip instead applies t -> d t/(d+b). Thus each physical edge move is an affine operation fixing 1 or 0 respectively, with slope determined by the pair's difference. If d=b the target collapses to the diagonal mark d k+b (first strip) or d k (second strip), modulo {0,1}. The expression is independent of the chosen endpoint. For a diagonal mark x the inverse moves give edges { (x+b)/b,(x+b+1)/b } or {x/b,(x+1)/b}. All are literal involutions on the 512 converse classes. The 5,120 directed moves split as 4,800 off-diagonal-to-off-diagonal, 160 in each direction between diagonal and off-diagonal. The exact replay is a loop across the 512 representatives and ten flips.

## The norm-one group has a sharply sparse physical subgraph

Use the quadratic extension E=F(omega), omega²+omega+1=0. N(x+omega y)=x²+xy+y². The first-coordinate change by b changes N by b²+b y, and the second by b²+b x. A physical flip preserves N iff the *other* coordinate is exactly the flipped basis element b. Thus the degree at (x,y) in the norm-preserving labelled flip graph is 1[x∈B]+1[y∈B].

There are 25 degree-two vertices and 270 degree-one vertices, with 729 isolated vertices. No two degree-two vertices are adjacent: if x,y are basis vectors, x+y is never a basis vector (even x=y gives 0). Therefore each degree-two vertex is the middle of a 3-vertex path, with distinct degree-one endpoints. Remaining degree-one vertices form single edges. The entire norm-preserving physical graph is exactly
    729 K1 + 110 K2 + 25 P3.
It has 160 undirected edges and no cycles.

Nevertheless every nonidentity multiplier u in the cyclic norm-one group of order 33 occurs as a literal directed one-arc flip at exactly TEN labelled sources. For a first-coordinate flip take y=b and x=b a, a∈F. As a varies,
    (a+1+omega)/(a+omega)
is an injective map into the norm-one group minus the identity, whose cardinality is 32. Thus for each b there is exactly one first-strip source for u; in the second strip the same argument follows by swapping x,y (conjugating/scaling by a field unit permutes the norm-one group). There are five choices of b in each strip and no duplicated source for fixed u since the nonzero change (u−1)v determines the unique strip and basis step. This gives a precise realization theorem for norm-one moves, but ONLY one-step existence on suitable marked sources: the whole multiplicative orbit cannot be followed by physical norm-preserving flips. The component census proves the obstruction even before Hamilton counts.

## Hamilton count census of the 160 physical norm-preserving flips

Decode each strip into its normal-basis coefficient bits. For bit i on strip j, j=1,2, orient i→i+j if bit=1 and reverse if bit=0. Count directed Hamilton paths by subset-endpoint DP: D[{i},i]=1; D[S∪{j},j]+=D[S,i] for allowed i→j, j∉S. Sum D[all,i]. Count each undirected norm-preserving flip once. The unordered endpoint count pairs, with multiplicities, are:
    (1,3):5 (1,5):5 (3,5):15 (3,9):10
    (5,5):15 (5,9):25 (5,11):15 (5,13):10
    (9,9):10 (9,11):15 (9,13):10
    (11,11):10 (11,13):5 (11,15):5 (13,15):5.
Hence only 35 edges are Hamilton-neutral; 125 change H. The field norm does not classify physical Hamilton insertions. The 33-order cycle of multipliers is not the physical flip graph even on a single norm fiber.

Three distinct archive lenses: [algebraic scalene norm-preserving collisions](https://github.com/eliottcassidy2000/math/commit/fe342270a28ac0acc0067ee8e4fb3d5a28646ac2) distinguishes low-rank norm data from full recovery; [free signed cube folded paths](https://github.com/eliottcassidy2000/math/commit/b2560513e33e1d121e7ff07f81781b185cf46aa1) preserves physical edge slots after antipodal quotient; [Gram-neutral Hamilton-sensitive cycle flips](https://github.com/eliottcassidy2000/math/commit/2090a2a578ea3123a3348463298751a8122bc867) shows how a different norm-like invariant misses a named Hamilton change. No Chan–Pak completeness claim.

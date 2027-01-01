# Transfer 2303 — exact relation charts for the two source third-pocket examples

## Source and status
The [S11 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1153-from-kind-pasteur-2026-06-19-kps-s11-lrc14-hyp-2607-fron.md) and [HYP-2635](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/hypotheses/HYP-2635-lrc14-hyp2607-frontier-and-p6-lemma.md) isolate the wide high-additive-energy third pocket and give two actual eight-site examples. The archive explicitly says the p0/L_y extremality remains open; the claimed p6 near-zero argument does not itself bound the other wrapping components. Here we retain the pair-sum relation matrix rather than assuming that a common doubling count determines the geometry. We compute two exact higher-dimensional Haar reference charts and certify infinite physical subfamilies. No unrestricted p6, p0 or L_y extremality claim follows.

## 1. Same doubling, different relation rank

Write sorted E=(0,e1,...,e7). Take every equality of two unordered pair sums (including repeated sites and the zero anchor) as an integer homogeneous linear equation in the seven positives. Equations with a shared term cancel to a trivial equality, since sites are distinct. The two examples in the source both have |E+E|=31, but their exact relation ranks are different.

For E=(0,3,5,16,28,30,33,35), all collisions of unordered pair sums are:
- sum33: e6=e1+e5=e2+e4;
- sum35: e7=e2+e5;
- sum38: e1+e7=e2+e6;
- sum63: e4+e7=e5+e6.

The last two are consequences of the first three independent equations, and their integral kernel has the explicit four-parameter form

    E_A=(0,x,y,t,z+x-y,z,z+x,z+y).

The source example is x=3,y=5,t=16,z=30. This is rank3, kernel dimension4; in particular t is free for the *pair-sum equations*, regardless of whether some other higher-coefficient relation covers the site in the source's dissociation test.

For E=(0,4,12,15,20,21,25,31), all collisions of unordered pair sums give five equations:
- e1+e4=2e2 (sum24),
- e6=e1+e5 (sum25),
- e1+e7=e3+e4 (sum35),
- e3+e6=2e4 (sum40),
- e3+e7=e5+e6 (sum46).

The last three and the second imply 4e3=3e4, so e3=3a, e4=4a, e6=5a for an integer a. The first forces e1 even, say 2c. Consequently the exact integer kernel is

    E_B=(0,2c,2a+c,3a,4a,5a-2c,5a,7a-2c).

The source example is a=5,c=2. This is rank5, kernel dimension2. In both examples there are 36 unordered pairs with repetition and exactly five lost distinct sums; the different ranks arise because the first bank has redundant equations and the second does not. Thus even the literal doubling count cannot identify the dimension of this exact pair-sum chart. This is not a general Freiman dimension theorem; we use the actual named relations.

### Full-rank finite spread certificate
For r positive speeds, every nontrivial row of the pair-sum relation matrix has Euclidean norm <=sqrt(6): disjoint distinct pairs give vector (1,1,-1,-1) of norm2, a repeated site on one side gives (2,-1,-1) up to sign, and repeated sites on both sides cannot be equal sums unless the sites coincide. Dropping the zero anchor coordinate can only lower the norm. If this matrix has rank r-1, choose r-1 independent rows. Their signed maximal minors give a nonzero integer kernel vector; the primitive positive speed vector divides these cofactors by their gcd, so each speed is <=(sqrt(6))^(r-1) by Hadamard's inequality. For r=7 the explicit bound is 216. Thus the full-rank pair-sum subfamily is genuinely finite up to dilation, without an unproved small-doubling implication. We do not claim that this finite bank through 216 has been exhaustively checked.

## 2. Exact Haar charts, with literal named sectors

Give the free parameters independent uniform circle phases instead of restricting them to multiples of one x. All positive-row marginals are uniform. Let p_j be the mass on which exactly j of the six inner sectors are missed; L_y=p0+p3/10+p6 as in the source's k8 dual.

For E_A, t is independent of the remaining six phases x,y,z,z+x,z+y,z+x-y. The three-dimensional core has exact distribution

    (17/1029,60/343,491/1372,629/2058,41/343,17/686,1/1372).

The seventh independent t updates this via p'_j=((7-j)p_j+(j+1)p_{j+1})/7. The full chart distribution is

    (299/7203,173/686,3713/9604,250/1029,331/4802,37/4802,1/9604),

and L_y(A)=633/9604.

For E_B use a,c independent uniform. The complete exact seven-positive-phase distribution is

    (1765381/54331200,4821233/18110400,226949/517440,
     3739669/18110400,12277/271656,15249/1509200,31/34300),

and L_y(B)=29363857/543312000. Both reference expectations are well below cap_8=2243/5880. They are actual torus-chart probabilities, not the empirical masses of the two original one-dimensional source sets.

### Exact arrangement method for B (2D)
The seven forms have integer coefficient pairs (0,2),(2,1),(3,0),(4,0),(5,-2),(5,0),(7,-2); include the zero anchor. Partition the first coordinate into D=97020 equal strips. This grid contains every x-projection of a wall crossing or crossing with the square boundary: denominators divide 7 times a nonzero x coefficient or absolute determinant |ab'-a'b|; for two y-dependent rows the nonzero determinant values are 4,9,10,11,14; together with x coefficients, their lcm times7 divides 97020. The half-strip midpoint widths between sorted y walls are exact, since the y widths are affine in x on each strip. At each strip midpoint X/(2D), X odd, take all y walls (k/7-a*x)/b, b nonzero, inside [0,1], with y grid 4D. Read the complete sector word at each y midpoint. Integer area denominator 4D²=37,651,521,600. The 4,753,980 open strip pieces sum exactly to that denominator. Negative b uses ordinary nonnegative fractional residues mod1.

### Exact arrangement method for A (3D plus an independent row)
For fixed x,y the z walls are z=k/7-a*x-b*y with (a,b) in {(0,0),(1,0),(0,1),(1,-1)}; include z=0,1 among walls. Their crossings give y walls
y=(k_diff/7-a_diff*x)/b_diff when b_diff!=0. Add y=k/7,0,1. Here |a_diff|<=1, |b_diff|<=2. Crossings of y walls have x denominators dividing 7d with 1<=d<=4, and the other boundaries (including b_diff=0) similarly divide 84. Thus on each interval x in (i/84,(i+1)/84) the y ordering and the subsequent z-wall ordering within each y strip are fixed. For each such piece the z interval length is affine in x,y; integrate exactly in y by midpoint width times y strip length. The resulting area in y,z is a polynomial of degree at most two in x within this x interval (product of two affine functions). Integrate it exactly using the interior quarter, midpoint, three-quarter samples of the x interval with weights 2/3,-1/3,2/3. These sum to one and match the first and second moments of uniform x in the interval; the negative quadrature weight is harmless because the integrand is exactly quadratic there. Interior samples avoid ambiguity on walls.

Integer scales Xden=4*84, Yden=8*84, Zden=16*84 suffice. At each x sample X/Xden, integer y-wall tick is (Yden*k/7-2aX)/b; retain values in (0,Yden). On consecutive y ticks a_y,b_y, use y midpoint V/Zden, V=a_y+b_y. The z walls have tick k*Zden/7-4aX-bV. At consecutive z ticks read all six phases at their literal midpoint; accumulate weighted y*z interval numerators. The common area denominator 3*84*Yden*Zden=227,598,336; 197,568 strip pieces (including quadrature samples) sum exactly to it. These rules produce the listed core distribution, then the independent t recurrence gives the full chart. No assumption of independence among x,y,z shared forms is made.

## 3. Exact infinite physical subfamilies certified by the visible relation cube
[Transfer 2301](https://github.com/eliottcassidy2000/each-problem/commit/d2f1a6fc694ab3f3bacdbae6a682d392f96fcfdf) proves that matching visible relation membership up to |n_i|<=2N-2 with a reference torus chart controls every [0,1]-valued sector test by 147/(2N) for seven phases. For A take N=233 (cube464): bound 633/9604+147/466=853383/2237732, below cap8 by 6841/67131960. For B take N=225 (cube448): bound 29363857/543312000+147/450=206845777/543312000, below cap8 by 407423/543312000. Thus any positive sorted physical member of the corresponding chart with no additional visible relation in this cube satisfies L_y<cap8. The pair-sum rank fixes a candidate reference, not automatic agreement of additional relation patterns.

For example, take A with x=1,y=M,t=M²,z=M³. For any n in cube464, the relation n·E becomes a degree-at-most-three integer polynomial in M whose coefficients have absolute value <=4*464=1856 (the largest column sum in the chart). If M>=1858, any nonzero such polynomial has nonzero value at M, since its highest nonzero term dominates the lower terms by the geometric sum and M-1>1856. Hence the full finite relation set agrees with the chart, not merely the visible portion. These speeds are positive increasing and primitive; L_y<cap8 for every such M.

For B take a=M,c=1. Then any n in cube448 produces a linear polynomial in M with constant term bounded by (2+1+2+2)*448=3136. For M>=3137, the polynomial can vanish only when both coefficients vanish, so again there is exact full cube agreement. The speeds are positive sorted and primitive (2 and 2M+1 already have gcd1). Hence every M>=3137 is certified. The two families retain the source pair-sum equations, not necessarily every other short relation in the original reference speed vector. They illustrate how generic integer directions in a named relation subspace can be certified at unbounded spread without assuming a scalar doubling threshold or approximating the source's actual finite speed set by independent phases.

These chart bounds and the full-rank finite reduction are not a classification of every third-pocket family. The full p0/L_y extremal problem and unrestricted LRC(14) remain open.

Independent finer-grid two-dimensional integration and separate nested three-dimensional quadrature agree with the exact Haar distributions, rank calculations, relation-cube margins, determinant bound, and explicit infinite integer subfamilies.

# A literal modular action on Paley switching charts
Archive pass 954; [Kind-Pasteur 2026-03-21 S18e](https://github.com/eliottcassidy2000/math/commit/87d166bd93a10f6adbfba58acb7ae3cff6671a19). Source proposes complement, triangle rotation and vertex addition as PSL(2,Z) generators; these operations do not form a group on finite tournaments (addition is not invertible and changes the order). Instead the following fixed-size construction gives an actual projective action. It gives a precise 5/7 distinction and a closed Burnside count. No numerical identity involving 1729 or j=1728 is assumed to imply a tournament theorem.

## 1. The signed projective line
Let r be an odd prime power of characteristic p, X=P^1(F_r), |X|=r+1. Choose r_x=(x,1)^t for finite x and r_infinity=(1,0)^t. Let chi be the quadratic character on F_r^*, and set C_xy=chi(det(r_x,r_y)) for x != y, C_xx=0. A chart is a sign vector eps in {+1,-1}^X modulo simultaneous negation, with matrix C^eps_xy=eps_x eps_y C_xy. There are 2^r distinct charts. If r=3 mod4 this is a skew tournament matrix; if r=1 mod4 it is symmetric, not a tournament.

For M in GL(2,F_r) write M r_x = a_x r_{Mx}. Set (M.eps)_{Mx}=chi(a_x)eps_x. Rescaling M multiplies all output signs by the same character, so this defines an action of PGL(2,F_r) on charts. Multipliers compose under matrix multiplication. The determinant identity gives
C^{M.eps}_{Mx,My}=chi(det M) C^eps_xy.
Thus PSL(2,F_r) acts by relabeling oriented tournaments when r=3 mod4, with the other projective coset implementing converse followed by relabeling. For r=1 mod4 this is a symmetric sign-graph action instead.

The action is faithful: on differences of charts the linear part permutes the coordinate classes in F_2^X/<1>. The singleton classes are distinct for |X|>=4, so a permutation acting trivially on all chart differences fixes X pointwise. For prime r, reduction of the ordinary modular generators S=[[0,-1],[1,0]], T=[[1,1],[0,1]] generates PSL(2,F_r) (elementary row operations). Consequently the chart actions satisfy S^2=(ST)^3=T^r=1; T is now a finite-order parabolic, not vertex addition. At r=5 and 7 these are the genuine finite quotients of orders 60 and 168. The hyperbolic triangle group (2,3,7) itself is infinite.

## 2. Fixed charts and odd-order stabilizers
Suppose r=3 mod4. No projective involution fixes a chart, even up to the global sign. A nonscalar representative M of an involution has M^2=aI. If a is nonsquare, its signed lift squares to global -1; a fixed chart would lift to an eigen-sign +/-1, impossible. If a is square, the two eigenlines have multipliers +/-sqrt(a), with opposite characters because chi(-1)=-1. A single global sign cannot agree with both. This proves the statement for all of PGL, not just PSL.

In particular every chart stabilizer has odd order (Cauchy's theorem, or pair nonidentity elements with their inverses). Conversely every odd-order subgroup H has fixed charts: the action is affine on the F_2 vector space of chart differences; averaging an orbit by addition over the odd group gives a fixed point. The fixed-point affine space then has dimension b(H)-1, where b(H) is the number of H-orbits on X. Indeed an invariant difference class lifts to a vector invariant up to a constant sign; the constants give a homomorphism H->F_2, which vanishes since H has odd order. Therefore exactly 2^{b(H)-1} charts are fixed by H.

No chart is fixed by a determinant-nonsquare projectivity: its image in PGL/PSL has order two, hence it has even order. In fact a stronger converse separation holds even under *arbitrary* tournament isomorphisms: the reference chart has all outdegrees odd (r on infinity and (r-1)/2 on finite points), and switching one site toggles every outdegree parity, as r is odd. All charts have uniformly odd or uniformly even scores; converse interchanges these two strata. Thus **no tournament in this switching family is self-converse**. This statement does not assert that PSL is the full switching automorphism group, or that different PSL chart orbits are always different tournament isomorphism classes.

Exactly 2(r+1) charts have a universal source or sink. At a prescribed site there is exactly one chart making all its incident signs positive, and one making them negative, since fixing its sign determines every other sign. The rest is a regular Paley tournament (move the site to infinity using a projectivity); hence these charts have no second universal vertex. PSL acts transitively on X and preserves source/sink distinction, giving two orbits of size r+1. Each stabilizer is its Borel subgroup, of order r(r-1)/2.

## 3. Exact Burnside formula, including the symmetric 5-shadow
Let G=PSL(2,F_r), |G|=r(r^2-1)/2, and let b(r) be the number of chart orbits. Define
D_-= {d>1: d divides (r-1)/2}, D_+= {d>1: d divides (r+1)/2}.
When r=3 mod4 restrict both sets to odd d. When r=1 mod4 keep them as written (then D_+ contains only odd d).
Then
|G| b(r) = 2^r +(r^2-1)2^{r/p}
 + [r(r+1)/2] sum_{d in D_-} phi(d) 2^{1+(r-1)/d}
 + [r(r-1)/2] sum_{d in D_+} phi(d) 2^{(r+1)/d-1}.

Proof by projective element types:
* Identity fixes all 2^r charts. A nonidentity unipotent fixes one point and has r/p cycles of length p, so fixes 2^{r/p} charts. For each choice of fixed point there are r-1 nonidentity unipotents, giving r^2-1.
* A split semisimple projectivity of order d fixes its two eigenlines, and on the other r-1 points has cycles of length d. For each unordered pair of eigenlines the pointwise stabilizing torus in PSL is cyclic of order (r-1)/2. Each of its phi(d) elements of order d determines that same unique pair. There are r(r+1)/2 pairs.
* A nonsplit semisimple element has two conjugate eigenlines over F_{r^2} but no rational eigenline. Every nontrivial power below its projective order has the same two eigenlines, so all rational point cycles have length d. The projective torus is the cyclic F_{r^2}^*/F_r^* of order r+1, and its determinant-square subgroup has order (r+1)/2 (determinant is the field norm). There are (r^2-r)/2 conjugate eigenline pairs; the same uniqueness counts each element once.
* In the skew case only odd-order elements can fix charts, and their fixed count is supplied by Section 2. In the symmetric case the only additional elements are even-order split ones. Conjugate one to diag(a,a^-1) in SL. The two fixed lines have the same sign multiplier lambda=chi(a), since chi(-1)=+1. Along any other orbit of length d the product of signs is chi(a^d)=chi(+/-1)=1, and lambda^d=1 (automatic for even d). Thus the necessary global sign lambda is compatible with every orbit, and each orbit has two free starting signs; quotient by the global sign gives the claimed exponent. The count for odd-order elements is valid in both cases by the affine average argument.

This is an exact finite-field formula; it uses multiplicative Euler phi, not the golden ratio. In the skew case the nontrivial fixed counts are at most 2^{(r+2)/3} (for unipotents at most 2^{r/3}), so b(r)=2^r/|G| * [1+O(r^3 2^{-(2r-2)/3})]. The same union bound proves that a uniformly chosen chart has trivial stabilizer with probability tending to one. The full PGL has exactly b(r)/2 orbits: the extra coset pairs distinct PSL orbits by converse, with no exceptions (also follows from score parity).

Numerical formula values r=3,5,7,9,11,13,17,19,23,25,27,31:
2,4,4,10,8,26,96,172,1396,4704,13700,144476. Values at r=43,47,59,67 are 221387192,2712333476,5615242101228,981549156808860. The prime-power entries use characteristic p, not r, in the unipotent exponent.

## 4. Exact finite replay and Hamilton contrast
For prime r, chart mask m records negative signs on the r finite sites, with infinity sign +. Sweep all masks, BFS the two modular generators. Each update uses matrix-vector multiplication and the character formula from Section 1, then normalize infinity back to +. Explicit orbit-size histograms (size : multiplicity):
[[3,{"4":2}],[7,{"8":2,"56":2}],[11,{"12":2,"132":2,"220":2,"660":2}],[19,{"20":2,"380":2,"684":2,"1140":20,"3420":146}]]
The r=5 symmetric case independently gives {6:2,10:2}; r=13 gives {14:2,78:2,182:10,364:2,546:10}; r=17 gives {18:2,102:4,136:2,306:6,408:2,612:6,816:2,1224:44,2448:28}. Thus 5 and 7 both yield *four* chart orbits although their orbit sizes and stabilizer parity laws differ. For r=7 the theorem and the two Borel orbits alone force the remaining sizes 56,56.

For skew charts at r=7,11, the following tables give [representative mask,orbit size,Hamilton-path count,sorted outdegrees]. Actual path DP counts each named Hamilton path. No spectral surrogate is used:
[[7,[{"m":0,"orb":8,"H":189,"s":[3,3,3,3,3,3,3,7]},{"m":1,"orb":56,"H":333,"s":[2,2,2,4,4,4,4,6]},{"m":3,"orb":56,"H":333,"s":[1,3,3,3,3,5,5,5]},{"m":13,"orb":8,"H":189,"s":[0,4,4,4,4,4,4,4]}]],[11,[{"m":0,"orb":12,"H":95095,"s":[5,5,5,5,5,5,5,5,5,5,5,11]},{"m":1,"orb":132,"H":196815,"s":[4,4,4,4,4,6,6,6,6,6,6,10]},{"m":3,"orb":660,"H":236447,"s":[3,3,5,5,5,5,5,5,7,7,7,9]},{"m":7,"orb":660,"H":236447,"s":[2,4,4,4,6,6,6,6,6,6,8,8]},{"m":13,"orb":220,"H":256023,"s":[4,4,4,4,4,4,6,6,6,8,8,8]},{"m":15,"orb":220,"H":256023,"s":[3,3,3,5,5,5,7,7,7,7,7,7]},{"m":23,"orb":132,"H":196815,"s":[1,5,5,5,5,5,5,7,7,7,7,7]},{"m":151,"orb":12,"H":95095,"s":[0,6,6,6,6,6,6,6,6,6,6,6]}]]]
All these skew matrices have the same square -rI: reference row dot products off the diagonal vanish by sum_x chi((x-a)(x-b))=-1 for distinct finite a,b, with the infinity column contributing +1; rows involving infinity are orthogonal by sum chi=0. To see the quadratic sum, complete the square and count (u-v)(u+v)=nonzero constant, which has r-1 solutions. Each row norm squared is r; switching by diagonal signs preserves the identity. It follows that every chart has the same complete signed spectrum and identical squared centered-score sum r(r+1), despite the Hamilton values splitting (189/333 at r=7, four values at r=11). The mean over masks is (r+1)!/2^r: each prescribed Hamilton ordering fixes signs along a spanning path, with exactly one chart satisfying the r relative-sign constraints. The orbit-weighted lists verify this exact mean.

Replay pseudocode:
```
for mask in 0 .. 2^r-1:
    if unseen: BFS(mask, generators S,T)
    for M in [S,T]:
        for x in P1:
            (X,Y) = M * representative(x) mod r
            if Y != 0: target = X/Y; a = Y
            else: target = infinity; a = X
            new_sign[target] = old_sign[x] * chi(a)
        new_sign *= new_sign[infinity]
```
For each representative use C^eps and ordinary path DP over (used set,last vertex). Replaying the mask census and formula gives the same orbit counts for all tested prime r<=19 above.

## 5. Guardrails and archive integration
The source's triangular angles have exact geometric meanings, but an order-7 hyperbolic triangle group is not its finite quotient and the 5-case sign matrix above is symmetric. The source's Pfaffian converse sign is (-1)^{n/2} in even order, not universally negative. Likewise the scalar (H-1)/2 contains binary *carries*, not a unique coefficient expansion; [pass 953](https://github.com/eliottcassidy2000/each-problem/commit/be9b9147e07352a2c4c4f0b1056f342c15a9f7d1) exhibits literal polynomial collisions. There is no proved j-invariant classification of tournaments here. The construction is a finite projective action with a lift obstruction, not a theory over Spec Z.

Archive lenses: [Paley chirality](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2726-from-boxeph-2026-07-21-boxeph-s215-each-prime-is-its.md), [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa), [A5 shell pilot](https://github.com/eliottcassidy2000/math/blob/ddd5c65872ef95149302a85c6805da1f1677743f/05-knowledge/results/a5_monodromy_pilot_opus_S319.out). The first is made precise by converse-paired projective orbits; the second distinguishes the scalar spectrum from the chart's physical score/H data; the third distinguishes the symmetric order-5 action from skew order-7 using an actual stabilizer obstruction. Gauss's graph/digraph Burnside weight identities concern a different palette; here a fixed projector transports the signs, and character obstructions kill the even stabilizers in precisely one parity of the field. Searches of each-problem, abstract-structures, numerology and translations for Paley switching PSL/projective determinant/signed conference located no indexed matching result. Math remains source only.

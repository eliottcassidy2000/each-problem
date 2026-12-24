# S181 extension: sharp multiport clock collisions and a structural port-capacity wall

Status: proved all-order arithmetic and marked graph restrictions, finite exact first collision census. No unrestricted spectrum completeness or new native-compiled return claimed.

Source [S181 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/synthesis/NOTE.md), [defect transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/transport/PROOF.md) gives multiport H=c+2^s F, c=h−J_W, F=sum E_w, J_W=sum ordered J(u,v), and root defect J_W. For the previous single-port extension see [S180](https://github.com/eliottcassidy2000/each-problem/commit/ce433708e836318e613b1663a755027d16ecdb9e). Here c may be negative: its own comparison field cannot be treated as the single-port positive intercept.

## 1. Exact maximum two isolated intersections; three prove homogeneity

Set A=oddpart(F'), B=3 oddpart(F), u=t+v2(F'), v=s+v2(F), C=3c+d−c'. We solve
    A 2^u−B 2^v=C
with t,s>=1 and d=2 or4. If C=0, solutions exist iff A=B, and then all allowed u=v are solutions (homogeneous clock transfer).

If C!=0 write C=2^nu C0, C0 signed odd. There are exactly three candidate cases:
- u=v=e: A−B!=0, oddpart(A−B) with sign = C0, e=nu−v2(A−B).
- u>v: v=nu and (B+C0)/A is an integral power of2 >=2, determining u.
- u<v: u=nu and (A−C0)/B is an integral power of2 >=2, determining v.

The last two cannot both occur: the former gives C0>=2A−B, the latter C0<=A−2B, with strictly separated bounds. Thus at most TWO isolated intersections, with an explicit all-height decision in a few integer operations. Three distinct coincidences automatically imply homogeneous relation. This bound is SHARP for actual multiport tournaments, unlike single-port S180's bound one.

### First actual double

Source suffix rows [16,1,3,7,14], W={3}, h=9,F=10,J=0,c=9.
Target suffix rows [24,1,3,6,14], W={0,2,3,4}, h=11,F=62,J=44,c=−33. Both strong.

    -33 + 62·2^t = 3(9+10·2^s)+4

has exactly (s,t)=(1,1),(6,5). Full literal endpoint DP verifies H/E_root respectively 29/29→91/135 and 649/649→1951/1995. The defect44 is carried into both coincidences. There is no homogeneous family underneath these two hits.

All labelled strong suffixes through n5 and all nonempty physical port sets give 147 distinct (c,F) pairs (cumulative counts 1,1,4,19,147). The all-height formula above on all 43,218 ordered pair/digit possibilities yields 41,890 empty, 1,304 exactly one, ONE exactly two, and 23 homogeneous infinite families. The unique double is displayed above; thus first maximum suffix order5. These are evaluator pairs, not counts of isomorphism classes or native programs.

## 2. Actual double hits have adjacent increment lengths

All physical multiport pairs satisfy −F<c<=F: F_W>=h because each marked two-slot count contains an injected Hamilton count, and J_W<=F_W (only certain covers retained). Moreover H_s=c+2^sF is between 2^(s−1)F+h and (3/2)2^sF for s>=1.

If (s,t) and (s+g,t+k) are two hits with C!=0, monotonicity gives g,k>=1, distinct. Subtract to get R=F'2^t/(3F2^s)=(2^g−1)/(2^k−1). Put X=F2^s>=2, Y=F'2^t, both positive even integers.

If g>=k+2, R>4, so Y>12X and H'>=Y/2+h'>=6X+2. But 3H+d<=4.5X+4, contradiction for X>=2. If k>=g+2, R<1/4, so Y<3X/4, H'<=1.5Y<1.125X while 3H+d>=1.5X+5. Therefore |g−k|=1. If g>k then Y>6X; nonnegative target intercept would give H'>6X versus 3H+d<=4.5X+4, impossible by the even integer Y and X>=2. If k>g then Y<1.5X; a nonnegative source intercept would give 3H+d>=3X+2 whereas H'<=1.5Y<2.25X. Thus every double hits a genuinely negative-intercept shore, target for g>k, source for k>g. The example has g=5,k=4.

## 3. Two depth/state bounds survive the multiport generalization

Adjacent clocks H_(s+1)=2H_s−c satisfy H_(s+1)>=5 H_s/3 since c<=H_s/3 (trivial if c<=0; otherwise F>=c). Hence the S180 exact **2^n distinct evaluator pairs required at generation n** remains valid, despite negative intercepts. 

For a fixed bank of k pairs, each ordered pair and digit has at most two isolated hits; at most 4k² across both digits, each usable once along a strictly increasing path. Homogeneous edges increase v3(F) by exactly one (dyadic resynchronization cannot change that). A homogeneous run has at most k−1 steps. Thus single-branch length is bounded by 4k³+k−1, even allowing arbitrary multiport defect and clock resynchronization. Full depth needs 2^n pairs as above.

## 4. Unique zero-defect mark on strong suffixes of order at least four

Use [S176 positive cut theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/circuits/PROOF.md): for distinct u,v in any tournament, J(u,v)+J(v,u) is an even positive integer >=2. (The proof inserts a freely oriented consecutive block into a Hamilton path on the remaining vertices and uses Rédei parity.)

At physical mark w in B, let I be its in-neighbors, U=B−w. Then S181 deleted-root formula gives
    b_w=F_w−h=[U](1+e_I)s_I
        = starts_I(U) + sum_{u!=v in I} J_U(u,v).
Consequently b_w >= starts_I(U)+d^-(w)(d^-(w)−1). In particular a zero-defect mark of strong B must have indegree1; if its unique in-neighbor is x, b_w is exactly the number of Hamilton paths of B−w starting at x. It vanishes iff x is not in the first SCC of B−w (every vertex of a strong SCC can start a spanning path).

Suppose two indegree-one marks u,v occur in a nontrivial strong tournament, orient u→v. The unique in-neighbor of v is u; the unique in-neighbor of u is a third vertex x, and v→x. All remaining vertices R are beaten by both u and v. For n>=4, R nonempty, and strongness forces some r∈R to beat x: otherwise {u,v,x} dominates all R. In B−v, u reaches x by u→r→x, and u directly reaches every R. Thus u belongs to the FIRST SCC of B−v, has at least one starting Hamilton path there, and b_v>0. So there is **at most one zero-defect mark** in every strong tournament of order>=4. C3 is the exceptional strong triangle: all three marks have zero defect.

Direct subset-DP controls on all labelled strong tournaments through6 verify every bound:
    order3: 2 boards, 3 zero marks each
    order4: 24 boards, 1 zero mark each
    order5: 264 with none, 280 with one
    order6: 16800 with none, 5520 with one.
136742 exact marked responses across orders3..6. This is a structural consequence, not mere equality of recorded field phases.

## 5. Strong port-count tariff and a concrete fourth-child obstruction

For |W|=k>=2 and strong B order>=4, at least k−1 of its marked defects are positive, so F_W>=k h+k−1. The positive pair theorem in B gives J_W>=k(k−1). Combine with c=h−J_W:
    F_W >= k c + (k−1)(k²+1).
This is a uniform necessary arithmetic bound. It explicitly prices shared named ports, unlike keeping only the aggregate F_W≥|W|h.

A stronger variable-degree version: sum b_w>=sum d_w(d_w−1) and at least k−1. If W is proper in a strong tournament, total indegrees of W at least binom(k,2)+1; each d_w>=1. The exact discrete convex minimum at total D is k a(a−1)+2ar where a=floor(D/k), r=D−ka, taking D=max(k,binom(k,2)+1). This improves k−1 for larger port sets; no attainment claim.

Apply to the separate small S180 prototype. The missing fourth common-clock target from C4:(19,21) is c61,F63; any k>=2 is impossible already from F>=k c. Even **dropping one dyadic clock** (t=s−1, F'=126) cannot rescue it with ANY multiport suffix: k2 requires F≥2·61+5=127, and k≥3 is larger. Equivalently h63,J2 would require two zero-defect marks, forbidden. The C3 exception cannot have c61. This is an all-order obstruction to that resynchronization, not a proof that the singleton target or two-clock downshift is impossible.

More generally along a homogeneous branch sequence with initial c0>0 and clock s0, X_i=2^s_i F_i=3^i X0, c_i/3^i=c0+sum d_j/3^j. Since c_i<=h_i<=F_i/k_i,
    k_i 2^s_i <= X0/(c0+sum d_j/3^j) <= X0/c0.
Thus positive-intercept homogeneous recursion has a fixed **port × clock capacity**, even as suffix grows without bound. For seed (5,7), s_i<=s0 and at s_i=s0 every suffix must be single-port. In fact at each common clock its c/F increases, so multiports cannot repair the missing branches without changing the actual dyadic scale. This retained capacity is independent of any Frobenius phase analogy.

## 6. Constructive boundary checks, source credit

The previous S180 extension found the three literal second-generation targets (53,63),(55,63),(59,63). This source already records C2→(53,63) and the exact two-birth census, so credit that prior result; previous S180's one-birth (59,63), and (55,63) after one old flip and re-mark are additional literal menus. Similarly the actual seventeen-name170807→512425 is already native-certified in S181; no claim of discovering that endpoint here.

Attempt a two-clock downshift target c61,F252 from C4. Exhaust both one/two births preserving old edges, any multiport set k≥2, requiring h between61 and125 (the port tariff). 64 and8192 boards, 38 and428 strong h-eligible, no hit. Also checked feedback-near-transitive suffixes of order7 and8 (zero through four additional flips, fixing initial closing arc): 6,196 and20,854 boards, 3,226 and3,516 strong h-eligible; 373 and359 actual k≥2 port sets with F252, none c61. This is a scoped census, not all-order exclusion. S181's defect-preserving birth formula applied to all strong marked seeds through6 yields other F63 branches (b4 and b10), but none b2. Therefore a genuinely different architecture or a further clock shift remains the useful next move.

Archive roots: S176 positive named cut coefficient; S180 two-hit rigidity; S181 deleted-root defect and squarefree ports; S168 shared named register. Peer Fermat S6116's quadratic-log multiple-contact barrier and Neményi S269's induced multiport read both retain actual joint contacts. Here that principle produces a discrete one-unit obstruction 126<127, while the negative-intercept physical example shows the two-hit rule must be replaced by a three-hit certificate once multiports are allowed.

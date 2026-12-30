# Erdős 1111: compress the 36th-power hierarchy to fifth powers, with a primitive-recursive construction

Source: [Liu–Meng](https://arxiv.org/abs/2611.24735) disprove the original problem; [McKenna's improvement to a 4-colourable shore](https://github.com/mysticflounder/erdos-1111/blob/main/proof.md) leaves c=4 open. I read the full latter proof. The following is a new quantitative refinement of its proof architecture, not a solution of c=4. It makes the nonconstructive-looking probabilistic existence into an explicit primitive-recursive bounded search. No Lean kernel recheck asserted.

## Four-exponent budget
Let r≥2, blocks of size n, pairs ordered as in source (increasing upper endpoint, decreasing lower endpoint). Choose
    a=19/20, b=13/4, c=7/10, theta=5/16, R=5,
    D_*=(100r)^128, D_e=D_*^(5^index(e)), starting at index 0.
Let s_e=n D_e^(−a), t_e=n D_e^(−b). Random edge probability D_e/n. Define (L),(S),(N) as in source but with these s,t and N threshold n E^(-c). The two deterministic inequalities still hold:
    s_f<t_e because R a>b;
    r n D_f^(-c)≤t_e because Rc−b=1/4 and D_e^(1/4)≥r.
The whole deterministic colour argument uses only those inequalities, order, and the three properties, so it gives min χ(A),χ(B)≤4.

## (L) use entropy rather than 4^n
For fixed pair D, choose u=ceil(s). n>Dmax gives s≥1, u≤2s. If a bad pair exists it has both sets of size u. Number≤(en/u)^(2u)≤exp(4s(1+log D)). Probability of no edge ≤exp(−n D^(1−2a)). Because log D≤40 D^(1/40) and D^(1/40)≥(100r)^(16/5)>328, D^(1−a)≥8(1+log D). Hence failure≤exp(−n D^(−9/10)/2)≤exp(−n/(2Dmax)) per pair. The sharper counting permits a approaching 1 instead of 1/2.

## (S) retain the total-density estimate
Write N=rn and m=|X|. For a weak pair u≤v, u/n≤D^-b and u≤m.
    D u/n≤D^(1−b theta)(m/n)^(1−theta)
            =D^(-1/64)(m/n)^(11/16).
Summing v over pairs ≤rm, so μ_X≤r^(27/16) D_*^-1/64 ·m(m/N)^(11/16)≤(m/(4e))(m/N)^(11/16). The factorial-moment inequality with q=ceil(3m/2) gives probability of a bad X of size m ≤(e/8)^m (m/N)^(m/32), summing over all choices. Split at sqrt N: the sum is at most 2 N^-1/64 + 2·2^-floor(sqrt N). Thus the source's 2-degenerate weak graph and 3-colouring remain exact.

## (N) use the new exponent slack
For i<x<y let E=D_iy, D=D_xy≤E^1/5. Choose u=floor(n E^-a); enough to check subsets of this size. Their number≤exp(n E^-a(1+a log E))≤exp(2n E^-a log E). Edge count from such a set has mean≤n E^(1/5−a)=n E^-3/4. With q=floor(n E^-c)+1 the factorial-moment bound is at most (e E^-1/20)^q≤E^-q/40, since E^(1/40)≥e. Because E^(a−c)=E^1/4≥160, union bound gives ≤exp(−n E^-c log E/80)≤exp(−n/(80Dmax)) per triple. This also controls distinct adjacent vertices.

The short-cycle bound and independent-set bound in the source are unchanged, since s_e≤n/r (here D_e^a≥r). For d≥1,g≥4 take r=2d+2, M=r(r−1)/2 and Dmax=D_*^(5^(M−1)). Set
    n = 2^512 (80 r³ Dmax)^2 (16 g (r Dmax)^g)^2.
This is a (huge) explicit integer. Then L-failure total≤r² exp(−n/(2Dmax))<1/8, N-failure total≤r³ exp(−n/(80Dmax))<1/8, S-failure total<1/8, short-cycle failure by Markov ≤g(rDmax)^g/sqrt(n)≤1/16. A good finite graph exists at exactly this n; delete one vertex per short cycle and the source's chromatic bound gives χ>d. In particular one may simply enumerate all graphs on ≤rn vertices and test the desired theorem's predicates, using bounded loops over vertex subsets, colourings and cycles, with no need to implement real-valued parameters. The size bound is primitive recursive in d,g, and so is this search and certificate extraction. It does not prove an efficient algorithm and does not decide the c=4 case.

## Parameter frontier
Within this exponent/union-bound architecture one needs a<1 to make the L-entropy gain, b>3 to choose theta>1/b and 1.5(1−theta)>1, a>c+1/R for N, and Rc>b for the deterministic move. Hence R a>b+1 and R>4. Conversely every rational R>4 permits choices of a∈(0,1), b>3, c with b/R<c<a−1/R and theta∈(1/b,1/3), and a sufficiently large base. For nonintegral R one can use integer parameters rounded upward. Fifth powers are the first integer hierarchy allowed by these strict sufficient inequalities; this is not an impossibility theorem for other proofs at R≤4.

## What remains
The actual residual c=4 obstruction is whether the independent upper shore can always reuse a colour of the 2-degenerate weak part, or whether the layered distribution intrinsically contains two anticomplete four-chromatic subgraphs. The new hierarchy does not resolve that. The primitive-recursive bridge is that here a local finite moment bound explicitly gives a search horizon, unlike unbounded rational-point enumeration on arbitrary smooth cubics.

Archive connections: [the branch-local association replay](https://github.com/eliottcassidy2000/each-problem/commit/84b9235de1b30322865c09ca15803e30d1779b21), [primitive Bonferroni failures](https://github.com/eliottcassidy2000/math/blob/04c3f085591d54c6fc6cb6ebd8751024757b02df/01-canon/theorems/THM-1060-primitive-failures-infinite.md), [spread-AP finitization](https://github.com/eliottcassidy2000/math/blob/6c0586d1a59a06021f6de69aad369024165a8848/07-reflections/the-spread-ap-residual-finitized-exactly-kps-S69.md). Compare Littlewood's [hard-ladder phase plateau](https://github.com/eliottcassidy2000/each-problem/commit/090ac46ad6121b97270d1a993be4ae08097027c7): a hierarchy can lose surplus scaling while preserving the exact qualitative state.

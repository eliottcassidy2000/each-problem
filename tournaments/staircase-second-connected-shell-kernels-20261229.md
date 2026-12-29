# Second connected staircase shell: one extra return or one cycle

This extends the connected support question after [the bounded library](https://github.com/eliottcassidy2000/each-problem/commit/86301ed8da58a9e49cfa0551101cb7a27cb814bf) and Heraclitus's largest-connected-shell tree integral. Use c for the number of actual odd cycles in a connected component, t for the number of returns, b for the number of shared indices with two spare endpoints used, u for the number of unused endpoints, and s for index support. Include loops if both spare endpoints of an index belong to the same cycle. The connected center multigraph has c nodes and b edges, so g=b-c+1>=0; write a=t-c>=0. Every index is either a return, fully used spare, or half used spare, hence s=t+b+u. Exactly

    d=c-2+2(a+g+u),     s=2d+3-3(a+g+u),     u ≡ d (mod 2).

The last identity also follows by summing the even extras of odd cycle lengths and the unused sites. The largest shell has u=e, a=g=0, where e=d mod 2. At the next possible connected support s=2d-3e, u=e still and exactly one of a,g equals one. Thus there are just two sectors: all single-return centers on a unicyclic multigraph, or a tree with one two-return center. These counts can be extracted from small formal kernels without enumerating oriented cycles.

## Kernel formulas

Assign independent coordinates in [0,1] to all indices; the probability of a strict ordering on s distinct symbols is 1/s!. After integrating a shared spare lying between its two center coordinates x,y, the kernel is K(x,y)=|x-y|. Each such spare supplies its high endpoint to the lower center and its low to the higher. A unique half-used index, if present, is marked by v; v²=0. At a single-return center x it has integrated weight 1: use high if higher than x, low otherwise.

With Kf(x)=∫ K(x,y)f(y)dy, let

    A=z[cosh(KA)+v sinh(KA)],
    B=z[sinh(KA)+v cosh(KA)].

A is the rooted branch attached to a parent, and B is the node on a cyclic core. Indeed the total degree including the parent or the two core incidences and the possible dangling spare must be odd. Children form an unordered set and the sorted high/low runs fix the internal cycle order.

For the unicyclic sector the generating function is

    U = sum_(l>=2) (1/(2l)) ∫ product_(i=1)^l [B(x_i) |x_i-x_(i+1)|] dx_1...dx_l,
    x_(l+1)=x_1.

Cycles of length >=3 have the usual dihedral divisor. Length two is a genuine pair of parallel edges, with the factor 1/4 from the two interchangeable centers and the two interchangeable spare indices. A loop is impossible at a single-return center: its high and low spare at the same index would have to be strictly above and strictly below the center simultaneously. Powers in this expression are formal; only finitely many core lengths enter any coefficient.

For the two-return tree sector the root has two coordinates x,y, with two runs linking H_x to L_y and H_y to L_x. A neighbor at w can use either eligible run, so the integrated link weight is |x-w|+|y-w|. Summing the placements of a dangling spare gives weight 2 because at each spare position each run accepts one of its two possible endpoint types across the two runs collectively: the number of eligible high placements is the number of starts below it, and the number of eligible low placements is the number of ends above it, adding to two. Since the graph is a tree, no pair of its leaf or branch links uses the same spare index. In particular no forbidden equal-index high-to-low seam occurs in either run. Write W=KA(x)+KA(y). The function is

    D = (z/2) ∫∫ [sinh(W)+2v cosh(W)] dx dy.

The divisor 2 forgets the ordering of the two return coordinates. All remaining centers have one return and contribute A as already defined.

The two separate counts are s! [z^c v^e] U and s! [z^c v^e] D, with c=(2s-d)/3. The formal integrals have rational coefficients, by partitioning the cyclic core integration into the finitely many order chambers; polynomial tree integrals require only the kernel K.

## Checks

At d=4, s=8, the two sectors give 224 and 1,936. At d=5, s=7, they give 154 and 1,736. For instance set f=K1=x²-x+1/2. The even unicyclic coefficient is (1/4)∫∫(x-y)²f(x)f(y)=1/180. The odd one is (1/2)∫ f(x)(x²-x+1/3)dx=11/360. Direct replay of the existing simple-cycle masks split by actual return count gives respectively (224,1072+864) and (154,1148+588). The smaller checks d=2,3 give (0,8) and (0,6).

Sources and comparisons: the [return-run compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/73ad81f01e5b9a94d339464a65489c26dc946036) fixes the runs before slot assignment; [closing force after row degrees](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0) distinguishes a literal closed core from a degree summary; [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) suggest trace weights for cyclic closures; [the two-state Toda transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) is an analogy for retaining the two parity states. The shell is for one **connected** component, not the leading support of an unrestricted union of components.

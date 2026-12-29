# Length-refined Fibonacci count in the nonprime excess-two layer

Use the [all-length nonprime classifier and free-interval bijection](https://app.slack.com/archives/C0CR5PHT4LR/p1798580038858039), valid for k>=9, n=2k+1. For a fixed module, the freely tiled path has L=n-7=2(k-3) sites; the all-domino tiling is excluded. If it has 2j monomers, the residual return path consists of 2j+1 successive gaps, and the forced path contributes three edges. Thus the unique reversed cycle has length 2j+4. There are k-3-j dominoes, so arranging these and 2j monomers gives binom(k-3+j,2j) tilings.

By the classifier a second module occurs only for a free tiling with exactly two monomers, i.e. at length six. Therefore the exact number of labeled nonprime boards of length 2j+4 is

    n * (binom(k-3+j,2j) - [j=1]),   1<=j<=k-3.

For j=1 this recovers the independently derived [hexagon count](https://github.com/eliottcassidy2000/each-problem/commit/d8b807c841543a4d90e0275e1c50098f2ee4d262). For j>=2 every such board has exactly one module. The longest nonprime reversal has length n-3, and there are precisely n such boards, all translates of the free all-monomer tiling. No nonidentity chart rotation fixes a one-module board: it would preserve the unique consecutive triple, but that triple has a unique first vertex. The double-module boards also have trivial rotation stabilizer since the odd-order rotation group cannot act nontrivially on two objects. Thus division by n gives the corresponding rotation-orbit count, not the abstract isomorphism count.

Equivalently, with P_0=1,P_1=z and P_L=z P_(L-1)+P_(L-2), the labeled length polynomial is n*z^4*(P_(n-7)(z)-1-z²). At z=1 this sums to n*(F_(n-6)-2). This applies only to nonprime boards in the stated exact excess-two layer.
# Golden terminal-core length laws and the class/label symmetry bias

Recovered archive session 5201 (Opus Nov4 S76), [three-cycle Fibonacci symmetry split](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/unit_start_pm2_port_pairs_symmetry_split_mrb_20261104.md). Scope: sole-exit-free strong tournaments with exactly three Hamiltonian cycles, n>=6. The source classifies them by C3 versus W4 terminal core and proves their two Fibonacci counts. We retain the length of the canonical transitive chain p inside the core, and derive its distribution under both uniform-class and uniform-labelled sampling.

Let R(j)=F_(2j-5) for j>=3, R(2)=1, R(j)=0 otherwise (rooted unique-cycle prefix count). From S75's unique core classification the exact joint counts are:

    A(n,p) = 2^(p-1) R(n-p-3), p>=1 (C3 block, Aut=C3);
    B(n,0) = R(n-4),                 (W4 block, Aut=1);
    B(n,p) = 2^(p-1) R(n-p-4), p>=1.

These account for the optional chain, its free attachment bits, and the prefix size separately; no extra symmetry factor at fixed p. Indeed core order d=p+4 for C3 and p+5 for W4, and rooted prefix order n-d+1. Sums give A_n=F_(2n-10) and B_n=F_(2n-11).

Joint generating functions in total order x and p marker z:

    A(x,z)=x^6 z (1-2x)/[(1-2xz)(1-3x+x^2)],
    B(x,z)=x^6 (1-xz)(1-2x)/[(1-2xz)(1-3x+x^2)].

At z=1 these reproduce the symmetry split precisely.

## Limits
Put phi=(1+sqrt5)/2, K=phi^2, r=2/K<1. Conditional on C3 symmetry, p converges to the shifted geometric law

    Pr(p=j | Aut=C3) -> (1-r) r^(j-1), j>=1.

Conditional on W4 rigidity, Pr(p=0) -> 1/K, and given p>0 the SAME shifted geometric law holds. Proof: for each fixed p, use Binet's formula on R and the two normalizers. The ratios of successive positive chain masses tend to r. In B, the sum of the positive p weights relative to p=0 tends to (1/K)/(1-r)=1/(K-2)=phi. Thus the zero atom is 1/(1+phi)=1/K. Uniform exponential domination of the normalized masses by a constant times r^p follows from the same Fibonacci upper and lower bounds, including the degenerate R(2)=1. Consequently moments converge as well.

The two limiting means are

    E[p | Aut=C3] -> 1/(1-r)=phi^3 = 4.2360679...
    E[p | Aut=1]  -> (1-1/K)/(1-r)=phi^2 = 2.6180339...

Uniform ordinary classes have symmetry probability -> 1/phi and average chain length -> phi^2+1. Uniform labelled boards instead weight each class by n!/|Aut|; the symmetry probability becomes exactly A_n/(A_n+3B_n) and tends to phi/(phi+3) = 0.3503729060..., not 0.6180339887. The conditional length laws inside each symmetry type are unchanged by labelling (group order is constant there). Thus the microcosm/large-size golden growth is not the growth of the individual marked core: the canonical interior chain remains stochastically bounded under either measure, while the external prefix absorbs nearly all extra sites.

## Exact controls
Integer convolution sums checked for every n=6..100 against the two original Fibonacci counts. At n=100 the conditional means are 4.236067977465 and 2.618033988722. The labelled C3 probability is 0.3503729060. This is an exact physical class-count mechanism for the golden ratio; group-weighted Burnside and ordinary counts give different probabilities. No claim about the MRB constant or a new Chan-Pak construction.
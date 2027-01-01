# The half-limit ladder is a marked topology and an exact isotropic intersection-rank model

This develops the common-core petal family in the [all-rates sign-cube expansion](https://github.com/eliottcassidy2000/each-problem/commit/653e078e25447296ac8c81758eed4c64b8cd0ee8) and relates it to the prior discrete-to-indiscrete topology and elliptic-curve rank program. All results below concern the specified models, except for the separately stated conditional arithmetic criterion; no proof of Goldfeld/Katz–Sarnak is asserted.

## 1. The petal observation produces a literal topology spectrum

Take independent fair bits x_1,x_2,x_3,... and f_i=x_i+x_1-x_2 for i>=3. Define Y_j=1 if f_(j+2) is not binary, and 0 otherwise. Write C={x_1=x_2}. If C holds all Y_j are zero. If C fails, each Y_j is a bijective function of the corresponding petal bit (Y_j=x_(j+2) or its complement). Thus the joint law of the observation stream is exactly

    (1/2) delta_(0,0,...) + (1/2) Bernoulli(1/2)^N.

For the first m petals its all-zero atom has mass 1/2+2^(-m-1), all other 2^m-1 atoms have mass 2^(-m-1). This is exactly the accumulating geometric ladder in the current sign-cube expansion. On a fixed m-petal fiber, conditional on the two core bits, the topology pulled back from the petal observation is indiscrete on either equal-core fiber and discrete on either unequal-core fiber. As one adds petals, use the topology pulled back by (Y_1,...,Y_j), j=0,...,m: the first is indiscrete, and on the unequal core fiber the last is discrete. The joint unconditioned topology is neither just a scalar interpolation nor necessarily discrete: the common all-zero atom merges equal-core states and exceptional unequal-core states.

The inverse-limit zero atom is the clopen equal-core sector plus two individual exceptional infinite sequences, one for each unequal-core assignment. In the original Cantor topology it is closed, and its boundary consists exactly of those two points. The mass 1/2 is carried by a clopen component; the persistent exceptional points have zero measure. Relative to that closed set the two exceptional points are isolated. This is different from the Collatz indiscrete quotient, where distinct components may be dense. The [literal Collatz quotient](https://github.com/eliottcassidy2000/math/blob/7991af8da6d7815fd97bbc839b5c96d3605a66f1/research/collatz-positive-indiscrete-orbit-quotient-and-dense-phases.md) and the [15-phase topology diamond](https://github.com/eliottcassidy2000/math/blob/feb9f874cb8f169a2e747e59ecec24b7e24fdcb2/research/euclid-riesel-mondrian-split-torus-knot-elliptic-tournament.md) teach the same caution: retaining each named observation is not equivalent to pooling reachability links.

A quantitative version: the probability of collision of two independent observation prefixes is 1/4+3/(4·2^m). The response entropy satisfies H(Y_1,...,Y_m)=1+m/2-a_m h_2(1/(2^m+1)), a_m=1/2+2^(-m-1), by conditioning on C. Hence the normalized information dimension is 1/2 bits per petal, through an actual mixture of zero and full information rates, not intermediate half-bit coordinates.

## 2. The SAME ladder is an average intersection rank in a marked finite quadric

Let q=2^(m+1). Work in the four-dimensional split quadratic space V=M_2(F_q) with Q(M)=det M (also valid in characteristic two). Each maximal totally singular plane consists either of matrices with image inside one fixed line of F_q^2, or matrices with kernel containing one fixed line. To see the classification, any two independent nonzero rank-one matrices must share their image or share their kernel, otherwise their generic sum has rank two. A two-dimensional totally singular plane therefore belongs to one of these two rulings. Each ruling has q+1 planes, parametrized by P^1(F_q).

Fix one plane L in the image ruling. The intersection dimension with L is:
- 0 for its q other image-ruling planes;
- 2 for L itself;
- 1 for each of the q+1 kernel-ruling planes.

Delete one marked image plane different from L and one marked kernel plane. Each ruling is now an affine q-point chart. Among the 2q remaining planes the distribution of R=dim(L intersect W) has counts (q-1,q,1) at ranks (0,1,2). Therefore

    E R = 1/2 + 1/q = 1/2 + 2^(-m-1).

This is exactly Heraclitus's petal acceptance rate, not just an asymptotic analogy. Without the two boundary deletions the unmarked quadric has E R=1/2+1/(q+1), so the extra marked boundary correction is 1/[q(q+1)]. Rank parity is exactly fair in either model.

There is even an explicit finite bit coupling. On the 2^(m+2)=2q bit inputs, associate C to the kernel-ruling q-point chart and C^c to the image-ruling q-point chart. On C^c label the chart by the (m+1)-bit word (x_1,Y_1,...,Y_m), using any F_2-linear identification F_2^(m+1)→F_q. Send the zero word to L, and all other words bijectively to the other image planes. On C use any bijective label, e.g. (x_1,x_3,...,x_(m+2)). Thus the intersection-rank random variable equals 1_C+2*1_{C^c,x_1=0,Y_1=...=Y_m=0}. Its expectation agrees with acceptance despite differing pointwise on the two exceptional unequal-core words. It is a **marked** rank model, and the choice of one of the two exceptional words cannot be forgotten. For increasing m construct this on the same infinite bit space; the exceptional rank-two cylinders shrink to one point, so the ranks converge almost surely and in mean to 1_C, and the finite parity law is unchanged. This is a compatible probabilistic model; no nested inclusions F_(2^k)→F_(2^(k+1)) are being assumed.

This is directly motivated by [Poonen–Rains, Random maximal isotropic subspaces and Selmer groups](https://arxiv.org/abs/1009.0287), which identifies p-Selmer groups with intersections of maximal isotropics in a locally compact quadratic space and proposes a random-intersection law. Their p-primary module refinement with Bhargava, Kane, Lenstra is [arXiv:1304.3971](https://arxiv.org/abs/1304.3971). Our q=2^(m+1) four-dimensional charts are an exact toy model of that mechanism, not actual Selmer groups of a sequence of curves. In particular varying extension field cardinality q is NOT varying an arithmetic prime p.

## 3. What would transfer to actual average Mordell–Weil rank?

Fix a height-ordered elliptic-curve family over Q and write r=rank E(Q), pi=r mod2. Then pointwise r=pi+2 floor(r/2). Thus

    E r = Pr(r odd)+2 E floor(r/2).

Goldfeld/Katz–Sarnak's expected half-rank law is not a topological conclusion. Under equidistribution of actual rank parity, the missing condition is vanishing mean excess rank. More precisely let epsilon=Pr(r>=2). If E 2^r<=C_0 uniformly, Jensen conditional on r>=2 yields

    2 epsilon <= E[r-pi] <= epsilon log_2(C_0/epsilon).

The lower bound is pointwise; the upper follows from E[2^r|r>=2]<=C_0/epsilon. The size of the 2-Selmer group is >=2^r, and the known average-size-three theorem for all elliptic curves ordered by naive height (Bhargava–Shankar, [binary quartics and average rank](https://arxiv.org/abs/1006.1002)) supplies uniform boundedness for this all-curve family. Parity equidistribution, together with a density-zero higher-rank exception bank, would therefore imply mean rank 1/2. Conversely average rank 1/2 together with parity equidistribution implies epsilon→0 by the lower bound. If one could attain a bound epsilon<=2^(-m-1) at a suitable arithmetic cutoff m, the mean excess is O(m·2^-m) (for large m, fixed C_0). This logarithmic tail factor is essential; mere density-zero exceptions without moment control would not suffice. For a different twist family the required uniform moment bound and parity law must be established separately. The sign of the functional equation is an analytic parity label, not automatically the parity of Mordell–Weil rank without the relevant parity hypothesis.

This gives a proof-level target: construct named arithmetic tests which isolate higher-rank obstructions into shrinking exceptional fibers, with actual parity transport, and use the 2-Selmer mean to pay for the surviving exceptions. The bit ladder itself establishes neither of the required arithmetic inputs.

## Archive ties

The [15-phase topology diamond](https://github.com/eliottcassidy2000/math/blob/feb9f874cb8f169a2e747e59ecec24b7e24fdcb2/research/euclid-riesel-mondrian-split-torus-knot-elliptic-tournament.md), [dense Collatz quotient and phases](https://github.com/eliottcassidy2000/math/blob/7991af8da6d7815fd97bbc839b5c96d3605a66f1/research/collatz-positive-indiscrete-orbit-quotient-and-dense-phases.md) and [reachability topology refinement lifts](https://github.com/eliottcassidy2000/math/blob/7c662182c1b3ce93f38e95b0dccca1367c8fe792/05-knowledge/results/tournament-reachability-topology-complement-star-and-refinement-lifts.md) all distinguish the actual observer from its topological quotient. Here the conditional topology determines the response rank, while the common zero atom preserves unresolved exceptions. Nothing in those quotient facts proves a limiting arithmetic density.


## 4. Distinguish the signed-squarefree twist mean from the all-curve mean

The pinned [October 6 OpenAI mean analytic-rank preprint, introduction](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-mean-analytic-rank-of-quadratic-twists-of-elliptic-curves-October-6-2026/build/sections/introduction.tex) explicitly states mean analytic rank 1/2 for signed squarefree quadratic twists of each fixed E/Q, by combining its companion's rank-0/1 density theorem with an analytic rank-weighted tail O_E(1/R) after the height limsup. Its separate algebraic-rank corollary states all fixed positive integer rank moments tend to 1/2 using density-one equality and Koymans–Smith exponential moment bounds. These are statements of the pinned preprint as read, not a fresh verification of the complete proofs. They address a different family from height-ordering all elliptic curves over Q.

In that precise twist-family setting, the topological model's separation of exceptional density from moment control is not just a proposed requirement: it matches the source's stated proof architecture. For an integer cutoff R, the mean contribution of ranks 2 through R is at most R times their density, while the residual tail is at most O_E(1/R) in the height limsup. Let height tend to infinity first, followed by R. In the model above the matching quantity is the weighted rank-two cylinder, which vanishes geometrically; the preprint does not claim the analogous geometric rate as a function of arithmetic height. Thus there is a literal analogy of the two limiting orders without mistaking it for a new proof or extending the preprint to the all-curve family.

# Returning the discarded Syracuse phase: an exact delayed law

Use the one-level $K_1$ of the [unit-supported prefix calculation](https://github.com/eliottcassidy2000/each-problem/commit/0ab11eaeb6c3fc3ff4bb473fc7c15635b2e02493). We iterate the **normalized stochastic operator** on a fixed residue cylinder of depth $h\ge1$. This iteration is an auxiliary process, not a claim that arbitrary concatenation reproduces the original inverse tree.

On phases $0,1,2$ its exact matrix is
$$K=\frac1{84}\begin{pmatrix}16&4&64\\64&16&4\\4&64&16\end{pmatrix}.$$
This follows from the phase masses of the [common inverse paths](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/two_largest_classes.tex#L194-L239): the slope is one modulo three for every depth-one gap. The phase process is therefore independent of the higher digits of the start.

Starting on the units, stop at the first **positive** time on the units again. For $U=\{1,2\}$ the generating matrix by elapsed steps is exactly

$$R(z)=z K_{UU}+\frac{z^2}{1-zK_{00}}K_{U0}K_{0U}.$$

The first term keeps only immediate unit returns. The second counts every possible number of zero-phase loops. Consequently
$$R(1)=\frac1{17}\begin{pmatrix}4&13\\13&4\end{pmatrix}.$$
The contrast eigenvalue is $-9/17$, but the mass eigenvalue is **one**. The mean elapsed times from phases 1 and 2 respectively are $1+64/68=33/17$ and $1+4/68=18/17$, averaging to $3/2$ at equilibrium. In contrast killing the zero phase gives the rank-one matrix $K_{UU}$ with spectral radius $8/21$.

More generally the normalized $K_r$ for fixed $r$ is a mixture of permutations on the three phases, hence doubly stochastic. Every entry is strictly positive by the three retained depth-one phases. Censoring phase zero by the same formula always gives a doubly stochastic two-state chain: its column sums follow from $\sum_{i\in U}K_{i0}=1-K_{00}$. Its equilibrium mean time is always $3/2$. This gives a mass obstruction to turning the killed contraction into a lossless return proof. One must change the observable or prove additional physical restrictions. No integer convergence follows.
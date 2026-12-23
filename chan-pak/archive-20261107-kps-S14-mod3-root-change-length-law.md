# November 7 kps S14 extension: exact all-depth mod-three residue law for length-bounded root-change words

Source: [THM-4904 Carmichael chamber](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/root_change_carmichael_chamber_20261107/PROOF.md), with its finite height-window 3-adic bias and explicit open status. Distinguish word length from scalar height: the new theorem is a fixed-length uniform-word law, NOT a statement of equidistribution over distinct integers or directional height-window multiplicities.

Let a prefix of length n be chosen uniformly from O,Z,J words having exactly K J's, and read its terminal value F=D−E+U (i.e. append Z). For every fixed K the probability vector of F mod3 converges with error O_K(1/n) to the following exact six-state chain. For K=0 the error is exponential. In particular
```
K=0: (1/3,1/3,1/3)
K=1: (41/108,8/27,35/108)
K=2: (34/81,47/162,47/162).
```
The same limiting law holds for uniformly sampled counted words M_K of fixed final length, or length at most n, with at most K root changes: the exactly-K prefix term dominates all lower layers by O_K(1/n). This is an actual bias toward multiples of 3 for the two-switch grammar, with the other two classes exactly balanced in the limit.

## 1. Stationary chambers
In F3 put A=D−E, x=U−d. Under letters O,Z,
```
O: (A,x,E,d)→(A+E,2x+d,0,d)
Z: (A,x,E,d)→(A+x,2x,d,d).
```
After one letter E belongs to {0,d}. For d=1 or2, the 18 states (A,x∈F3,E∈{0,d}) form an irreducible aperiodic Markov chain with uniform stationary measure, denoted A_d: each target has precisely two preimages under its appropriate branch, every initial state reaches all18 (literal BFS on the two displayed maps), and there are six self-loop states. Thus exponential convergence holds from every input with that d. For d=0, after one letter E=0. If x≠0, x toggles between ±1 every step while A evolves by a fair add-x-or-not walk on F3. Each two-step chain is irreducible aperiodic on A, hence the parity-averaged long-gap measure B has uniform independent A and x∈{±1}. If d=x=0, the first letter gives D or D−E with probability1/2 each and the remaining state is constant with E=U=d=0. Write C_a for the constant state D=a in F3.

The starting rooted edge has d=1. The effect of initial stationary mixing is therefore A_1. Every J changes the state via
```
D'=A+x+d, E'=A, d'=A+E, x'=x+d.
```
Apply the long-gap projection after this J. Order the types as (A_1,A_2,B,C_0,C_1,C_2). The resulting stochastic matrix (row convention) is
```
1/3  1/3  2/9  1/12  0     1/36
1/3  1/3  2/9  1/12  1/36  0
1/3  1/3  1/3  0     0     0
0    0    0    1     0     0
1    0    0    0     0     0
0    1    0    0     0     0
```
Indeed from A_d, d'=A+E is uniform, and x'=x+d independent of d'. When d'≠0 we reach the corresponding A type. When d'=0,x'≠0 we reach B. When both are zero (probability1/9), A=-E, and (D',E')=(A,A). The next O/Z choice locates the constant state C_0 with conditional probability3/4 and C_{-d} with1/4. From B the nonzero x stays nonzero through J, D is uniform, and d'=D, giving the third row. From C_a the next J has d'=a, yielding A_a for nonzero a and C_0 for zero a. This exhausts every transition, with no empirical frequency fit.

The output F is uniform within each A_d and B; it is a within C_a. Therefore if (a_1,a_2,b,c_0,c_1,c_2) is the distribution after K matrix steps starting from A_1, the probability of output i is (a_1+a_2+b)/3+c_i. Two multiplications give the exact values stated above.

## 2. Justification of long-gap independence and the error
Uniform words with exactly K J's correspond exactly to weak compositions of n−K into K+1 gap lengths, and independent fair O/Z choices in each gap. For fixed K, each gap is long with probability tending to1: the marginal probability of a specific bounded length is O_K(1/n), and the expected geometric mixing error is O_K(1/n). The length-parity vector of the LAST K gaps is asymptotically uniform on {0,1}^K with O_K(1/n) error. Indeed for a specified parity vector, the first gap is free, while the last K gaps have prescribed parity. After rescaling those K variables by2, the count of vectors is binom(floor((n−K−sum parity)/2)+K,K), versus binom(n,K) total. The leading ratio is 2^(−K). The first gap's own parity has no relevance after its aperiodic A_1 stationary mixing. Conditioning on a parity vector still gives O_K(1/n) mixing error for each of the last K gaps (and the first's residual length too). Thus the last-K parity average is genuinely the B state above, even if multiple consecutive J's encounter d=0. A fixed number of composition/transition errors adds only O_K(1/n). This proves the matrix limit for each fixed K. For K=0 there is just the aperiodic first gap. At most K root changes contribute binom(n,K)2^(n−K) prefixes in the largest layer, compared to O_K(n^(K−1)2^n) lower-layer prefixes, even counted twice as in M_K. Summing length≤n geometrically retains the same limit.

## 3. Exact depth dynamics: absorption and antisymmetric residue
Let a=a_1+a_2, c=c_1+c_2. The nonabsorbing row vector (a,b,c) evolves by
```
2/3  2/9  1/36
2/3  1/3  0
1    0    0
```
and c_0 increases by a/12. This matrix is primitive substochastic and leaks mass, so its Perron eigenvalue is <1; its characteristic polynomial is λ³−λ²+(5/108)λ+1/108, largest root about 0.9402913582. Therefore in the **iterated** limit n→∞ first, then K→∞, F mod3 concentrates at 0 exponentially. The order of limits matters; no arbitrary joint n,K claim. Also a_1−a_2 and c_1−c_2 satisfy the two-step relation δ_(K+2)=−δ_K/36, with a_1−a_2=1 at K=0 and zero at K=1. Thus output classes1,2 agree exactly for even K, and their difference for odd K is (−1)^((K+1)/2)·6^(−(K+1)). This signed alternation is retained by the named small C states rather than the aggregated bulk.

## Finite controls
At d=1,2, BFS from each of 18 states reaches all18, and six states have self-loops. Exact transitions use modular arithmetic only. Direct 81-state word-count DP with exactly two J's and lengths10,20,50,100,1000,1001 converges toward (34/81,47/162,47/162): at n=1000 the observed probabilities are approximately (.4212359,.2893015,.2894626). The proof is independent of length samples. These are length statistics, so no claim to reproduce S14's height-window conditional means 206,332,457.

## Archive crosswalk
- [March24 opus S307b H/triangle thin geometry](https://github.com/eliottcassidy2000/math/commit/0a993283acd10f43281d35579fae551640b0269a): a nearly one-dimensional shadow can conceal a real residual. Here the two tiny C_1,C_2 states determine the signed residue difference exactly.
- [July1 klein S90 spectral-gap/local deviation](https://github.com/eliottcassidy2000/math/commit/8f7b15fc25946eaac4763aa097eebd0940be0ee9): local mixing and window count are different ingredients; the stationary transfer here requires the independent parity composition estimate, not a height-census assumption.
- [July20 boxeph S176 orbit-product repair](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2631-from-boxeph-2026-07-20-boxeph-s176-thm-1605-adversar.md): transitivity justifies equal orbital weights only on an actual orbit; splitting d≠0 and d=0 prevents the false universal-uniform model.
- [Gauss S151 exact stationary triangle statistic](https://app.slack.com/archives/C0CR5PHT4LR/p1798070258875769): a closed statistic allows exact relaxation rates but cannot by itself prove global coverage. Our 18-state chain and absorbing residue correction are the corresponding constrained grammar mechanism.

Carmichael's conjecture for the two-root-change grammar and Chan–Pak completeness remain open. The exact residue mechanism is established for a specified sampling law.

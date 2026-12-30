# Transfer 666 (death-star S72): triangle-graded score partition composition

Source: [S72 actual reflection, two programs, output and broadcast](https://github.com/eliottcassidy2000/math/commit/be91ac590fa572f61c23c5e311e0e97e3bcb71aa). The archived unqualified Hamilton spectrum and arborescence density are not established by the stated numerical samples. In particular a sparse individual figurate image is not the same carrier as its bounded-sum basis (Gauss's theorem already gives a cofinite additive image). Instead develop S72's actual proposed fifth mode: Landau score partitions, without mistaking them for tournament isomorphism classes. Atlas: [vertex-marked strong cycle filtration](https://github.com/eliottcassidy2000/abstract-structures/blob/main/strong-core-cycles/vertex-marked-cycle-filtration.md). Compare the unweighted score-sequence recurrence proved by Claesson–Dukes–Franklín–Stefánsson, [Counting tournament score sequences](https://arxiv.org/abs/2209.03925); the weighted derivation below is independent and no priority is claimed.

## Exact score triangle grading

For a Landau sequence s_1<=...<=s_n let e_i=s_i-(i-1), P_k=sum_{i<=k}e_i, P_0=P_n=0. Let c(s) count cyclic triples. The number of transitive triples is sum binom(s_i,2), since each has one source. Expansion gives
  c(s)=sum_{k=1}^{n-1} P_k - (1/2)sum_i e_i^2.
Thus the score deficit area and its squared increment mass jointly read the exact triangle count. The user’s triangular substrate now has an actual invariant map rather than an operation-name analogy.

A score word is a unique shifted ordinal concatenation of irreducible score blocks, cutting exactly when P_k=0. The triangle count adds across those blocks. Conversely the concatenation is a score word: a block of size l lies in scores [0,l-1], so shifted successive blocks stay sorted; each block has nonnegative prefix surplus. Let I(x,q) count irreducible blocks by n and c, and S(x,q) all score words including empty. Then S=1/(1-I).

## Weighted cyclic logarithm

Let W_n be the integer cyclic words e=(e_1,...,e_n) with sum e=0 and e_{i+1}>=e_i-1, cyclically. Put P as before but allow negative prefix, and
  A(e)=sum_{k=0}^{n-1}(P_k-min_j P_j),
  C(e)=A(e)-sum e_i^2/2.
A rotation at any minimum is a score word, by Landau (endpoint surplus gives s_1>=0,s_n<=n-1). A is invariant under rotation because the list of heights changes by a translation, so C is the cyclic triangle grade. Let B_n(q)=sum_{e in W_n}q^C(e). For r minima counted as indices 0<=k<n, every such cyclic word has precisely r valid starts; a valid word then has r irreducible blocks. Counting (valid word, marked cyclic rotation) multiplies by n on the valid side and r on the cyclic side, also for periodic words with repeated rotations. Hence
  B_n(q)/n = sum_{r>=1} (1/r)[x^n]I(x,q)^r.
Therefore
  log S(x,q)=sum_{n>=1} B_n(q)x^n/n,
  n S_n(q)=sum_{k=1}^n B_k(q) S_{n-k}(q).
This is the physical named-minimum version of the unweighted log relation. A third variable marking r works through -log(1-y I).

For literal generation, put a_i=1+e_{i+1}-e_i. This is a weak composition of n into n slots. Integrality of the reconstructed e_1 is exactly sum i a_i = n(n-1)/2 mod n (indices 1..n, equivalent modulo n). The usual root-of-unity filter gives
  B_n(1)=(1/n) sum_{d|n} c_d(n(n-1)/2) binom(2n/d-1,n/d),
where c_d is a Ramanujan sum. This is the known unweighted read; the minimum-normalized area and norm retain the actual q-weight.

## Fixed triangle counts, exact eventual polynomial

For every fixed c>=1, an irreducible non-singleton of size l uses at least l-2 triangles. Indeed all proper Landau deficits are at least 1; the score vector (1,1,2,...,l-3,l-2,l-2), interpreted as (1,1,1) at l=3, is the unique vector with every proper deficit 1 and majorizes every irreducible vector. Strict convexity of sum binom(s_i,2) proves the bound and equality uniqueness. There is no irreducible size two.

Consequently each fixed-c nontrivial block has l<=c+2, and any word with exactly c triangles has at most c nontrivial blocks. The exact univariate generating function for these words is the finite sum over ordered nontrivial block lists (c_1+...+c_r=c):
  sum x^(sum l_i)/(1-x)^(r+1).
All spectators are singleton blocks, so only one ordinary denominator appears. Each l_i<=c_i+2, hence total length<=c+2r<=3c. For n>=3c the count is a polynomial of degree exactly c, with leading coefficient 1/c! (unique maximum-r list is c cyclic-triangle score blocks). More sharply,
  count(n,c)=binom(n-2c,c)+(c-1)binom(n-2c+1,c-1)+O_c(n^(c-2)).
The second term chooses exactly one score block with c_i=2, which must be size four with unique minimal score, and c-2 size-three blocks. All remaining lists have <=c-2 blocks. At c=1,2,3 we get exact formulas (binomials with insufficient top argument interpreted as zero):
  c=1: (n-2)_+
  c=2: binom(n-4,2)+(n-3)_+
  c=3: binom(n-6,3)+2 binom(n-5,2)+(n-4)_+.
For c=3 the third kind is one size-five minimum block; size-four maximum is two cyclic triples, and smaller blocks cannot have three. These are counts of score partitions, not labeled tournaments and not H counts.

## Exact replay
Enumerate sorted integer lists using prefix Landau tests, n=1..11 (6,880 valid lists). Record their c via the transitive-triple subtraction and strict prefix indicator. Independently enumerate all weak compositions through n=9 (33,098 candidates, 3,876 integral cyclic words) and use the area/norm formula. The weighted recurrence tested 89 coefficients exactly, and the three closed formulas tested 33 cells. The unweighted counts recovered are 1,1,2,4,9,22,59,167,490,1486,4639.
Pseudocode sufficient for replay: generate weak composition a, set v_1=0,v_{i+1}=v_i+a_i-1, reject noninteger mean, set e_i=v_i-mean; prefix integrate e, shift by min, return sum shifted heights minus squared norm/2. Compare n times the direct score histogram with convolution of B_k and S_{n-k}.

## Three conceptual bridges
- [S72 triangle ladder](https://github.com/eliottcassidy2000/math/commit/be91ac590fa572f61c23c5e311e0e97e3bcb71aa): now the additive and multiplicative generating functions are related by a literal logarithm of cyclic lifts.
- [Finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114): cycle repetitions are divided by the number of named minimum contacts, not by assuming freeness.
- [The Laurent/Farey two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe): the boundary term is retained by the minimum and norm instead of erased by totals.
The peer's [named simple-cycle entropy](https://github.com/eliottcassidy2000/each-problem/commit/28f9d3273be1bbcc0cfdc42adbb94f694376bf61) similarly uses an exact logarithmic name-preserving correction. Here the cyclic objects are score words and minima, not closed walks. Next: refine by c5 or H, where score partitions lose information, or bound c-weighted residue filter asymptotics. None of this proves Chan–Pak.

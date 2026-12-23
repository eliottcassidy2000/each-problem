# S179: record first-descent necklaces and the unavoidable delay of conservative grammars

December 23, 2026. Littlewood pass 44/5413, index 5193.

[S179 grammar boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session179_niche_methods_20261104/algorithms/RESEARCH.md) proves that a context-free language contained in the strict contracting shortcut-Collatz slope language has a uniform exponential margin. It also gives exact affine certificates (A,B,C), with native source cylinder and strict threshold. Later [S184](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/collatz/RESULT.md) already constructs genuine first-descent progressions with arbitrarily small margin via expanding/contracting periodic template changes; that result is credited. Here an exact cycle-rotation theorem counts **every** first crossing at infinitely many record lengths, gives the exact natural density of the corresponding actual integer first-descent times, and makes the grammar obstruction quantitative as a linear delay. No global Collatz stopping-time claim is made.

## 1. Exact record lengths and first-crossing words

Use shortcut Collatz T(x)=x/2 even, (3x+1)/2 odd. Set alpha=log_3 2. A length L binary word with a odd symbols has bare log-base-two multiplier

    h = a log2(3) − L.

A **record deficit pair** (a,L), a>=1, is L=ceil(a log2 3), delta=L−a log2 3>0, with delta strictly smaller than every positive contracting deficit for all nonempty words of length <L. Such records occur infinitely often: irrationallity of log2 3 (unique factorization) gives density of its positive multiples modulo one, so ceil(a log2 3)−a log2 3 approaches zero through positive values; record minima are therefore infinite. At fixed a, the smallest deficit is at L=ceil(a log2 3), and these minimum lengths strictly increase with a. Smaller a are exactly the only possible competitors before a record's length, apart from a=0 which has integer deficit >=1.

A word with a odd symbols and length L has total log multiplier −delta. It is a **first-slope-crossing word** if every proper nonempty prefix has nonnegative h and the full word has negative h. (The nonempty prefix inequality is actually strict when nonnegative because log2 3 is irrational.)

**Record necklace theorem.** At a record pair (a,L), every cyclic word orbit of these multiplicities contains exactly one first-slope-crossing word, and every orbit has size L. Thus the exact count is

    f_L = binom(L,a)/L.                                      (1)

Proof. Write S_0=0,S_j for the successive cumulative log weights of any word, S_L=−delta. All S_0,...,S_(L−1) are distinct since a nonempty segment cannot have log multiplier zero. Choose the unique minimum at i in [0,L−1] and start the cyclic rotation just after it. Its unwrapped proper prefixes have S_j−S_i>=0. If i>0, S_i<0 is the deficit of a shorter word; record minimality makes −S_i>delta, so the prefix that reaches original position L has length less than L and height S_L−S_i>0. A wrapped proper prefix ending at j<i has height −delta+S_j−S_i. The difference S_i−S_j is a shorter negative segment, so S_j−S_i>delta, giving a positive wrapped height. At the full length it is −delta. If i=0, the unrotated word already works. This proves existence. Two distinct valid rotation starts would give two complementary proper prefix sums both nonnegative although their total is negative, a contradiction. Finally a word of smaller cyclic period would have partial period total −delta/k (k≥2), a shorter and strictly smaller positive deficit. That contradicts the record property. Thus all orbits are free and (1) follows.

This is a precise cycle-lemma mechanism for the irrational slope wall. It does not assume every arbitrary nonrecord necklace has a first-crossing rotation.

## 2. Translation to **actual positive-integer first-descent density**

Every length-L word compiles an affine map (A n+C)/B with A=3^a, B=2^L, C>=0, and selects one exact residue r modulo B (inherited S179 legality theorem). Every first-slope-crossing word has all prior prefix A_j>=B_j, hence every positive source in its cylinder stays at least n before step L. At the end A<B, so every sufficiently large source in its cylinder strictly descends. More quantitatively, if rho=A/B, its scaled carry is

    C/B=(rho/2) sum_(i odd step) 1/rho_i ≤ a rho/2,

where rho_i is the prefix bare multiplier after odd step i. Each such prefix is proper since the final symbol is even, and rho_i>=1. Hence the exact strict descent threshold is at most a rho/[2(1−rho)]. The first legal source above it is at most this threshold+B. This is a uniform finite certificate size bound for all words of this multiplicity, not independent randomness of parity bits along an orbit.

Conversely, for any fixed L, a word with an earlier contracting prefix cannot be the first actual descent at L except for finitely many positive sources: that earlier affine strict threshold is finite. A word with noncontracting final slope cannot strictly descend at all, since its carry is nonnegative. There are only finitely many words of length L, so the language of actual first-descent words and its bare first-slope subset differ only by a finite set of starting integers, after taking their cylinders at this fixed L.

Every first crossing ends by an even step, so its full deficit lies in (0,1) in log2 units. At a given L, the odd count satisfying this is unique, since consecutive odd counts shift deficit by log2 3>1. At each record length it is precisely a. Distinct words have distinct native residue classes modulo 2^L. Consequently the natural density of positive integers n>1 whose **first actual strict descent** is at time L is exactly

    density_L = binom(L,a)/(L·2^L)                         (2)

at every record length. The density is not an estimate based on independent bits along a trajectory; it is a disjoint congruence-cylinder count with explicitly finite exceptions.

As records tend to infinity, a−alpha L=−delta/log2(3)→0. Stirling's elementary factorial asymptotic gives, with H_2 the binary entropy function,

    density_L ~ [2π alpha(1−alpha)]^(−1/2)
                   · L^(−3/2) · 2^(−(1−H_2(alpha))L).

Hence the ballot exponent 3/2 is attained on an infinite exact subsequence for actual first descent, with its precise leading constant. This complements the existing [first-crossing ballot occupancy bound](https://github.com/eliottcassidy2000/math/blob/main/research/collatz-first-crossing-ballot-logarithmic-occupancy.md), which treats occupancies of one injective orbit and moving thresholds, not this population of native residue cylinders.

The first nontrivial records and exact numbers (ignoring the trivial L=1 even-only case):

| a | L | first-crossing cylinders |
|---:|---:|---:|
| 1 | 2 | 1 |
| 3 | 5 | 2 |
| 5 | 8 | 7 |
| 17 | 27 | 312455 |
| 29 | 46 | 38036848410 |
| 41 | 65 | 6113392816333320 |

At L=27, the 312455 distinct residues give density 312455/134217728 exactly. This is distinct from the familiar *source* 27 and its shortcut first descent 59, which the S179 checker records. The number 27 here is a first-deficit clock length, not a universal stopping time. Larger verified records are L=149,233,317,401,485. The specific decimal/log values used to find them are irrelevant to the exact record certification.

## 3. Strict grammar delay theorem

Let K be any context-free language all of whose nonempty words have contracting bare multiplier, or a finite union of such languages. By S179 there is eta>0 such that every word in K has log-base-two multiplier <=−eta times its length. Necessarily eta<=1 for nonempty K (each even letter costs −1 and all other letters increase the log). 

On any genuine source with record first-crossing prefix length L and deficit delta, no proper prefix before L is in K. If its actual trajectory ever supplies an accepted extension of length L+t, its log multiplier is at least −delta−t (every extra letter decreases log by at most one). Therefore

    eta(L+t) ≤ delta+t,
    t ≥ (eta L−delta)/(1−eta),      0<eta<1.              (3)

For eta=1, only all-even words can qualify, so these prefixes (a>0) cannot be extended to any accepted word. If the trajectory never supplies an accepted prefix, this is an infinite delay, not a contradiction. In particular at the record lengths, any conservative context-free certificate bank that does eventually certify these genuine sources must wait a *linear extra fraction* beyond their strict first descent. This is stronger than a mere uniform-gap observation: it prices the actual delay while not asserting that all future paths have such certificates.

Also the full language of actual first-descent words for positive integers is not context-free: every strict descent word lies in the sharp contracting language by the positive carry, yet (1) gives genuine occurring words of unbounded length and deficit tending to zero. Parikh's finite-period margin from S179 then contradicts the existence of this entire CFL. This argument does not exclude a CFL strategy using later descents; (3) identifies a necessary cost on these instances.

## 4. Exact replay

The record criterion compares powers of integers, not floating logarithms. The following DP counts walks surviving the slope wall by odd count, and the first crossing count at each length, independently of the necklace argument. It checks all eleven records through length500 and their exact binomial quotients.

```python
from math import comb
limit=500
A=[3**i for i in range(limit+1)]
B=[2**i for i in range(limit+1)]
best_a=0;best_L=1; records=[]
for a in range(1,limit+1):
    L=A[a].bit_length()
    if L>limit: break
    if best_a==0 or A[a]*B[best_L]>A[best_a]*B[L]:
        best_a,best_L=a,L
        records.append((a,L))
cross={}; prev=[1]
for L in range(1,limit+1):
    nxt=[0]*(L+1); killed=0
    for a in range(L+1):
        c=(prev[a] if a<len(prev) else 0)+(prev[a-1] if a else 0)
        if A[a]>=B[L]: nxt[a]=c
        else: killed+=c
    cross[L]=killed;prev=nxt
assert [L for a,L in records]==[2,5,8,27,46,65,149,233,317,401,485]
for a,L in records:
    assert comb(L,a)%L==0
    assert cross[L]==comb(L,a)//L
assert cross[27]==312455
```

The exact test is a transcription/cross-check, not the source of the infinitude or density theorem.

## 5. Structural crosswalk and limitations

- S179 exact affine compilation and S184 first descent across centers supply the arithmetic domain; the new necklace theorem keeps a unique cut and pays the exact 1/L ballot factor rather than treating the cyclic word as the same trajectory.
- [S151 complement-line and S170 topology](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/metagraph_topology/NOTE.md) distinguish cyclic class from retained seam; the record negative segment gives that seam a unique marked starting point.
- [S178 nested honeycomb inverse wires](https://github.com/eliottcassidy2000/each-problem/commit/e63aad593868a968eeb017a95a2cb8e788316e2d) retain the actual labelled inverse tree; here the exact parity cylinder is the address. [S174 mirrored binary palindrome bank](https://github.com/eliottcassidy2000/each-problem/commit/9b37991215e4eb226a03516f84ed13f5f7ed660d) demonstrates a separate situation where a residue observer can be fully saturated without locating an absolute target.
- Peer S5992's complementary runner split retains correlated phase before relaxation; our rotation keeps the minimum partial sum mark and does not permit independent phase choices. Peer S5991 exact branching entropy inspires comparing the record language's exact exponent and ballot prefactor. Neither density formula proves that every positive starting integer ever descends, nor that a finite grammar covers all starts. The failure of immediate coverage is not a proof of divergence.

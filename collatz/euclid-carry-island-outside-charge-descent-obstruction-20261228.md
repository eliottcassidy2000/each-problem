# Collatz carry islands: an exact outside-charge obstruction to nontermination

Conversation pass 82 (chunk 89, lines 33787–34174) gives the binary digit-sum identity k=1+s₂(3u)−s₂(T(u)), where T(u)=(3u+1)/2^k on positive odd u. We refine it into a local run decomposition which supplies a necessary positive **outside-island charge** for any nonterminating orbit. No assertion that this charge bound holds for actual orbits.

## Definitions

Read the binary expansion of odd u from least significant bit to most significant bit; use implicit zeros beyond the top. Split its one-runs into islands by gaps of at least two zeros. Within an island the one-runs are separated by single zeros. Denote an island's run lengths by L₁,...,L_s.

Define its signed charge g:
- if all runs have length1, g=s;
- otherwise let r be the number of initial singleton runs preceding the first longer run, t the number of runs after that first longer run. Then g=r−t.

The initial island is the one at the low end of the word. Let C(u) be the sum of g over all *other* islands. In the initial island set D(u)=r−1 if all of its r runs are singletons; otherwise D(u)=r+t. Thus D≥0. These are integer registers of the actual binary input, before multiplication.

## Exact arithmetic

Multiplying u by3 adds u to its one-bit shift. If a run begins with no incoming carry and length1 it triggers zero outgoing carries. If it begins with no incoming carry and length L≥2, it triggers L carries (L−1 within its run and one at the first following zero). If it begins with an incoming carry, it triggers L+1 carries. The first long run therefore turns on the carry through every subsequent one-zero gap in its island. A gap of two or more zeros resets it. Since s₂(3u)=2s₂(u) minus the total number of binary carries, the increment s₂(3u)−s₂(u) is exactly Σg.

Also −1/3=1+4+4²+... in Z₂. Thus k=v₂(3u+1) is the first mismatch against the alternating low word 1010... . If the initial island is r singleton runs only then k=2r; otherwise k=2r+1 where r is its initial singleton count. Combining this with the digit-sum identity yields the **exact** register
s₂(T(u))−s₂(u)= C(u)−D(u).
Unlike the raw s₂ increment, D is always nonnegative and determined only by the initial island. The external charge C can have either sign.

## Zero-debit ascent must pay on the next step
The condition k=1,D=0 is equivalent to the initial island consisting of one run of L≥2 ones. If there is another island then its first one occurs at position h≥L+2. Thus u=2^L−1+2^h v with v odd positive, or the same expression with high term absent. Its next iterate is
T(u)=3·2^(L−1)−1+3·2^(h−1)v.
The low bits contain L−1 ones, then one zero, then a one. The high term starts strictly above this one; it cannot disturb those bits. If L≥3, the first run is long and the initial island has another run, giving t≥1 and D(T(u))≥1. For L=2, the low pattern 101 gives at least two singleton runs or one singleton followed by a long run, both giving D(T(u))≥1. Consequently, among the first m steps, the number N₁ of steps with one division satisfies N₁≤2∑_{j<m}D(u_j)+1: each step with k=1,D>0 already pays once; each with k=1,D=0 can charge the next distinct step, except possibly the last.

Summing the exact register and using s₂(u_m)≥1,
Σ_{j<m}C(u_j)≥(N₁−1)/2+1−s₂(u₀).

## Necessary charge density of any infinite orbit avoiding 1

If u_j≥3 for all j, the physical multiplier per step is at most (10/3)·2^(−k_j). Since u_m≥1,
Σ k_j≤m log₂(10/3)+log₂ u₀.
Also Σ k_j≥2m−N₁. Therefore any trajectory avoiding 1 satisfies
liminf_(m→∞) (1/m)Σ C(u_j) ≥ (2−log₂(10/3))/2 = log₂(6/5)/2 ≈0.131517.
In particular, bounded total outside charge (or sublinear cumulative outside charge, or all non-initial islands having nonpositive total charge at each step) is a sufficient **deterministic** descent criterion. It does not require a stochastic parity hypothesis.

If an orbit avoids 1 and never repeats a state, it tends to infinity, since a bounded set of positive integers is finite. Its additive log correction average Σ log₂(1+1/(3u_j))/m tends to zero. Hence in the noncycling case the sharper necessary charge density is
liminf (Σ C/m) ≥ (2−log₂ 3)/2 ≈0.207519.
To rule out a cycle, the first, weaker uniform bound already applies. These are necessary conditions on actual orbit geometry, not known sufficient estimates for C.

## Finite replay and connections
Independent literal binary addition/valuation and digit-sum checks on all odd 3≤u<200000 (99,999 inputs), including 50,000 k=1 steps and 25,004 zero-debit k=1 ascents: every predicted k, every island charge identity and the next-step debit obligation agree. No finite limit is used in the proof. The next obligation is to bound cumulative *external* charge on a real orbit (rather than a random digit word) below the threshold, or exhibit a class where it is forced positive.

Three archive routes:
- [Signed dyadic height tree](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/chan-pak-signed-dyadic-trees.md) chooses numerical children freely; the initial island here forces the physical halving branch.
- [Farey run-length conjugacy](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/farey_mandelbrot_20261019_collatz_angles_and_cross_conjecture_dictionary.md) separates contraction clocks by actual runs rather than imposing a global frequency.
- [Octal carry prime-three rail](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/micro_macro_descent_atlas_20261205/OCTAL-CARRY-PRIME-THREE-COLLATZ.md) distinguishes the two signed arithmetic rails; the carry-island sum is specific to positive 3x+1.
The team's [seven-step exact ternary join](https://app.slack.com/archives/C0CR5PHT4LR/p1798498883627189) is compatible with this framework but finite merging does not imply the required global external-charge upper bound.

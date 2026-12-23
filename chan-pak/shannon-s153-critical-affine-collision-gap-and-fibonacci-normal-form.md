# S153: a single affine collision forces power saving at critical pressure

Rotation 63/5413. Source [S153 weighted affine bank](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session153_gadgets_20261103/rewriting/NOTE.md) proves subcritical pressure gives sparse attainable integers. [Twin towers](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session153_gadgets_20261103/connections/automata.md) shows fixed-template recognizability alone is insufficient. We address the critical boundary: a single repeatable exact collision lowers the distinct-output exponent, even though the original history pressure is exactly one. This is a theorem for affine interface grammars, NOT a claimed physical tournament gadget or global Chan–Pak proof.

## 1. Critical collision theorem

Take finite strongly connected directed state multigraph, rule e:s→t with f_e(h)=a_e h+b_e, a_e≥2 integer, finite seeds, and shared constant C with h+C>0 at each seed and b_e≥(a_e−1)C. Guards may be dropped for an upper bound. Let M_σ have row s,column t equal Σ_(e:s→t) a_e^(−σ). Assume ρ(M_1)=1.

**Theorem.** If two distinct finite nonempty paths U,V have the same initial and final states and identical affine maps as compositions (same multiplier AND additive term), then the number of distinct attainable h≤X is O(X^σ) for some σ<1. In particular such a bank cannot cover either infinite prime lane. The collision can be in the relaxed unguarded grammar; no guard-preserving replacement is needed for the upper bound.

Proof: order rule words by length first, then lexicographically within equal length. Replace the larger collision word W by the smaller whenever it occurs as a contiguous subword in a history. The source and terminal state, and the exact affine map through that block, are unchanged. The global word decreases in a well-order (shorter, or equal-length lex-smaller), so repeated rewriting terminates. Every output of the guarded system thus has a representative in the unguarded language avoiding one particular word W.

Let v>0 be a right Perron vector of M_1 and normalize individual transition probabilities p_e=a_e^(−1)v_t/v_s. They sum to1 at each state. From any starting state there is a path of length at most |S|−1 to the initial state of W, and then W itself can occur. Put B=|S|−1+|W|, p_min=min_e p_e>0, η=p_min^B>0. Conditional on the entire previous block, the probability of encountering W wholly inside the next B transitions is at least η. Hence the probability of avoidance for k steps is at most (1−η)^floor(k/B).

A path's probability is its inverse multiplier times the ratio v_final/v_initial. Since the finite range of v has bounded ratios, total inverse multiplier weight of length-k W-avoiding paths from any seed is O((1−η)^floor(k/B)). If A=max a_e, changing weight exponent from1 to σ multiplies length-k weight by at most A^((1−σ)k). Choose σ∈(0,1) so that

    A^(1−σ)(1−η)^(1/B)<1.

This is possible (η=1 is the immediate finite-avoidance case). The sum over all avoiding histories of multiplier^(−σ) converges. The shared-shift inequality gives h+C≥(h_seed+C) times multiplier, so the Dirichlet counting argument from S153 now yields O(X^σ) DISTINCT outputs. The proof constructs a finite quantitative saving; it does not assume outputs uniformly occupy residues.

Corollary: if two return loops at one state have the same affine fixed point b/(1−a), their maps commute. If their words do not commute as words, their concatenations UV and VU are a collision and the theorem applies. In particular a genuinely branching critical grammar of scalar maps around one common fixed point cannot reach cofinite counts by merely rearranging those commuting branches. This is a specific equality obstruction, not a claim that every pressure-one grammar has such a collision.

## 2. Critical all-state cofinite rigidity by exact incoming residues

Now suppose every rule maps odd integers to odd integers. Its unrestricted incoming image among odds is exactly one class modulo 2a_e, of density 1/a_e within the odd integers. If every state attains all sufficiently large odd integers, the union of the incoming residue classes of each state must contain all odd residue classes modulo the common period: an omitted class would omit infinitely many targets, independent of seeds and guards.

Thus every column sum of M_1 is at least1. Irreducibility and ρ(M_1)=1 force all of these sums to equal1: multiply the inequality 1ᵀ M_1≥1ᵀ by the positive right Perron vector. Equality of sum of densities with union density1 in a finite periodic menu means the incoming classes are pairwise disjoint. Therefore:

    at critical pressure, all-state cofinite coverage forces an EXACT partition
    of the odd residue classes at every state by its incoming rule images.

Conversely, if those partitions hold, guards are eventually always open for each edge, and one has enough finite seed objects, arithmetic coverage follows by backwards induction. Choose N0 odd so every inverse predecessor for odd N>N0 is positive, smaller than N, and above the relevant guard threshold (finite rules and a≥2 guarantee existence of N0). Suppose every state has seed/previously attained objects for all positive odd counts ≤N0 in the declared arithmetic domain. Then recursively pick the unique incoming class, apply its unique integer inverse, and use the induction hypothesis at its source state. This is the precise arithmetic sufficiency test for a proposed closed physical bank. It does not prove that the required small seed inventory or eventual physical guards are available; forbidden small H=7,21 make unrestricted small seed requirements unsuitable for actual tournaments, so a concrete application must choose a closed lower cutoff and verify the finite predecessor boundary.

The collision obstruction in §1 also applies when only one state's coverage is sought. The exact partition necessity here assumes ALL states cofinite, not just a preferred state. These are different scopes.

## 3. A critical example with exact Fibonacci quotient

On one state use the three odd-affine maps h→3h−2,3h,3h+4. In integer coordinate x=(h−1)/2 they are x→3x+d, d∈{0,1,3}. Every seed h≥3 satisfies the common shift C=−1. Rule pressure is exactly 3/3=1. The digit words 03 and10 (most significant to least) evaluate identically; replace 03→10 and sort lex. Thus every length-k address has a same-length normal form avoiding 03.

In fact the evaluation of these normal forms is injective at each fixed length k. Prove jointly by induction:
* a length-k avoiding word with nonzero last digit cannot have its value increased by1 and still be represented by an avoiding word of the same length;
* two distinct avoiding words of length k have different values.

First statement: a last digit1 gives residue2 after increment, impossible. A last digit3 gives residue1 after increment; its prefix must itself end in a nonzero digit or be empty (03 forbidden). If w=3u+3, w+1=3(u+1)+1, so a representation would require incrementing that prefix, prohibited inductively (empty prefix cannot increase at length0). Second statement: matching last digits reduce to the prefixes. Distinct last digits can match residues only for0 and3; equality 3u+0=3v+3 requires u=v+1, but the prefix v of an avoiding word ending3 either ends nonzero or is empty, and the first statement excludes this. The induction initializes at empty length trivially and single digits directly.

Therefore the exact number of distinct outputs at every fixed depth k from ANY fixed seed is the number F_(2k+2) of words avoiding one ordered pair of distinct letters. If L_k denotes this number, L_0=1,L_1=3, L_k=3L_(k−1)−L_(k−2): subtract the extensions that just introduced 03; the words ending in0 at previous depth are in bijection with all words of one less depth (appending0 cannot create03). This is the Fibonacci even subsequence. The count growth base is λ=(3+sqrt5)/2, so the exact distinct-value exponent over heights≤X for a fixed positive x-seed is

    log_3 λ = 0.8760357589718848... .

Upper: each depth has ≤L_k representatives, and x grows at least3 per step multiplicatively from a positive seed. Lower: every depth-k value is at most 3^k(x_seed+3/2); there are L_k distinct at that depth. Bounds hold with positive constants uniformly in X≥large. This gives a critical branch bank with power saving whose exact carrier quotient is Fibonacci, no probabilistic digit-independence assumption. It is an arithmetic example, not a new tournament count family.

## 4. Archive and peer dictionary

* [S153 twin-tower diagonal representation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session153_gadgets_20261103/connections/automata.md): finite templates are sparse at log X; even allowing a critical regular-language history does not remove collisions. The quotient language, not the full history graph, is the correct entropy budget.
* [S149 fixed-weight Ferrers fence](https://github.com/eliottcassidy2000/each-problem/blob/77f3a2a1b39b9274bd6061f53189b01272c23c6d/chan-pak/shannon-s149-fixed-weight-one-apex-entropy-and-extrema.md): local independent digits cannot predict a macroscopic constrained inventory. Here deletion of one forbidden word yields exactly the even Fibonacci subsequence instead of the nominal ternary branching 3^k.
* [S150 factorial wrapper lattice](https://github.com/eliottcassidy2000/each-problem/blob/86f1e3ecd2b140688fc1c5dad97b96ec71de53e7/chan-pak/shannon-s150-mixed-wrapper-observer-exact-smith-lattice.md): distinct physical compositions can have the same scalar observer. Our theorem assumes equality as affine maps with matching source and target, stronger than one shared H value; a source-linked collision can be safely removed from an upper language.
* [Peer S246 reset-avoidance automaton](https://github.com/eliottcassidy2000/each-problem/commit/0d8c308be9b772329d70b6e293fc4fc128e4b9b5): its entropy base2.803199 is below nominal3. In the present critical theorem exclusion of even one exact rewrite produces strict saving for arbitrary irreducible scales; for the concrete 03→10 rule the quotient is exactly Fibonacci, rather than only bounded by a reset-avoidance automaton. The two obstructions have different physical hypotheses.

## 5. Finite controls

Direct set iteration verified the exact fixed-depth cardinality at every k=1..10:
```
3,8,21,55,144,377,987,2584,6765,17711
```
Proof is the normal-form induction, not this finite list.
```python
S={0}; a,b=1,3
for k in range(1,11):
    S={3*x+d for x in S for d in (0,1,3)}
    if len(S)!=b: raise ValueError(k)
    a,b=b,3*b-a
```

For future Chan–Pak bank construction, checking pressure≥1 and local digit availability is insufficient. At critical pressure one must also rule out every context-matched affine collision, and if all states are meant to be cofinite, prove a true incoming residue partition with physical guard and finite seed closure. This supplies a falsifiable synthesis condition for the next construction, not an assertion that the bank exists.

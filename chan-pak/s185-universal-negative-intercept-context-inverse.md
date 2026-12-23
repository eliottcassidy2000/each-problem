# S185 — exact ordered-context inverse at negative intercept and two-step impossibility

**Proved** for the actual ordinal-context operation of S185, including all suffix lengths, arbitrary new marked contexts, and arbitrary fixed legal prefix clock shifts. [S185 ordered-context barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session185_proof_frontiers_20261104/mining/PROOF.md) previously excluded both digits if c≤−3 and min(F,G)>−2c−2. The new exact inverse removes that extra bound and proves **no two successive ordered-context ternary returns from any c≤−3**, even if the first happens to pass the exact inverse. It does not exclude internal changes or replacing suffixes as in S185's finite escapes.

Let B be any nonempty tournament, W a nonempty actual port set, with signature (h,p,F,G,J,e,s) as in S182/S185 (h=H(B), p=ordered two-slot cover count; F first slot ends in W, G second starts there; J both; e,s full end/start counts). Put c=h−J. Attach a transitive prefix TT_t and a fresh root with inports W, so H_t=c+2^t F. Strongness is equivalent to W meeting the terminal SCC among the suffix. Assume c≤−3. An ordered context means replacing the suffix by X→B→Y, retaining every name and marking on B while arbitrary new names and port sets may occur in X,Y; either may be empty. Seek H'_(t+k)=3H_t+d for d∈{2,4}, at every sufficiently large t or at two distinct legal clocks with fixed integer k.

## 1. Universal inequalities from marked cuts

Cut every Hamilton path at its last W member, immediately after that member. The first slot ends in W and the second is empty or starts outside W. This is an injection into F minus J. Likewise cutting immediately before the first W member gives an injection into G minus J. Hence

    F−J≥h, G−J≥h.

Also F≤p−h<p, since all ordered covers with first slot empty are omitted from F. These inequalities require no strongness assumption. The S181/S182 ordered-sum law is inherited, as is the fact h is odd positive by Rédei parity and h=1 iff B is transitive.

## 2. The exact inverse

**Theorem.** A uniform digit from c≤−3 by ordered contexts exists if and only if

    p=(3·2^j−1)F  for some integer j≥0,
    G+e=−2c−d.                                      (1)

The contexts, in that event, must consist of an unmarked transitive left context X of arbitrary length a≥0, and a **single marked terminal vertex** Y (assuming the full target attachment is strong). If target strongness is not required, additional unmarked terminal vertices on Y have identical count signature. The unique clock shift is k=−a−j. Conversely these literal contexts realize the claimed uniform count whenever (1) holds. The test does not assert that a specific B satisfies (1).

**Proof.** S185's constant inequality c_new≤h_X h_Y c excludes any nontransitive context, since one of h_X,h_Y≥3 forces c_new≤3c<3c+d. Therefore both contexts are transitive. Write a=|X|; let x be the binary port mask of X in increasing transitive order, g its a-bit reverse (G_X), y the binary port mask of Y (F_Y). Let j(z) be the transitive joint defect of a mask as in S183; j(x)=j(g) because reversing bit positions preserves distances. Let e_X=[terminal X port] and s_Y=[initial Y port]; both zero for empty context.

Substitution in the seven-coordinate ordered sum yields the exact constant loss

    c−c_new = h(j(g)+j(y)) + e_X s + e s_Y
               + g(F+p y) + G y,                         (2)

and coefficient

    F_new = x h+2^a(F+p y).                              (3)

All terms in (2) are nonnegative. The requested constant loss is L=−2c−d=2J−2h−d, positive and strictly less than 2(J+h). Because F,G≥J+h, equation (2) forces g+y≤1. If neither has a port, constant c remains unchanged and cannot be 3c+d. If g=1,y=0, X has a single terminal port, so x=2^(a−1) and a≥1. Thus normalized slope F_new/2^a=F+h/2, whose ratio to F lies in (1,3/2]. The common-clock identity demands this ratio be 3 times an integer power of2. Its only possibility is 3/2, requiring F=h. But F≥J+h then gives J=0 and c=h>0, contradiction.

The only remaining case is g=0,y=1. Then X is completely unmarked, Y has only its first vertex marked. For strong target its terminal SCC must meet W, so Y contains a single vertex. In this case (2) is G+e and (3) is 2^a(F+p). Consequently the slope condition 2^k F_new=3F is
     
    (F+p)/F = 3·2^(−k−a).

Since p>F, the left side exceeds 2; the exponent −k−a is a nonnegative integer j. This proves precisely (1), k=−a−j. Conversely prepend a unmarked singletons in a transitive order and append the one marked singleton, with existing B names and arcs unchanged. The marked terminal guarantees strongness, and (1) substituted in (2)/(3) gives both affine coefficients. Legal prefix lengths are t≥max(1,1−k). No native complement assertion is needed for this direct adjacency construction.

## 3. No second return — the important unconditional boundary

After any successful extension, the new p,F are

    p_new=2^(a+1)p,
    F_new=2^a(F+p),
    p_new/F_new=2p/(F+p)<2.

Its constant c_new=3c+d remains ≤−5. But for another ordered-context digit, theorem (1) requires p_new/F_new=3·2^j−1≥2. Contradiction. This proves complete two-step impossibility for **every** B with c≤−3, not just the min(F,G) barrier cases of S185.

A successful first step must also satisfy v2(p)−v2(F)=1 if j=0, or 0 if j≥1, and p/F an integer ≥2 of the indicated form. It cannot use any wholly marked left context even with an arbitrary clock shift. For S185's two concrete escaping suffixes, address24 has p/F=676/252 and address44 has 2144/504, neither integral. They fail already at the new slope condition, independently of the inherited constant bound.

## 4. Further exact barrier for singleton–triangle words

For any ordinal word of singleton and C3 components, S184's mixed-radix law says p/h=2^L and q=F/h is the integer encoded by one-bit singleton mark digits (0,1) and radix-four triangle mark digits (0,1,2,3). In particular p/F=2^L/q. Equation (1) for j≥1 would force the odd integer 3·2^j−1>1 to divide a power of2, impossible. Thus only j=0, q=2^(L−1), could occur.

The unique mixed-radix expansion of that value has every earlier component unmarked and a single nonzero terminal digit: 1 for a terminal singleton or2 for a terminal triangle. For the singleton J=0 so c=h>0. For a triangle with exactly two ports, J=2 h_prefix while h=3 h_prefix, so c=h_prefix>0. Thus **no negative-intercept singleton–triangle word admits even one such ordered-context digit**, not merely no two-step continuation. This proof uses the exact mixed-radix signature, not a finite length search.

## 5. Verification

Exact DP for every labeled tournament through order5 and actual port subset verified F−J≥h,G−J≥h. In a complete scan of 18,176 such negative-intercept marked states, no y satisfying the slope condition also stayed within the loss budget. Separately 2,015,538 singleton/triangle words through eight components were checked; 2,009,516 negative-intercept words, none satisfies the slope condition (1). The structural proof establishes the unbounded statement; this numerical control is not its justification.

A direct implementation of (1) requires only integer divisibility:

```python
def ordered_digit_test(h,p,F,G,J,e,d):
    c=h-J
    if c>-3:raise ValueError("negative-intercept theorem only")
    if d not in (2,4):raise ValueError("requested digits only")
    if G+e!=-2*c-d:return None
    if (F+p)%(3*F):return None
    q=(F+p)//(3*F)
    if q<1 or q&(q-1):return None
    j=q.bit_length()-1
    return {"unmarked_left_length":0,"marked_terminal_birth":1,
            "clock_shift":-j}
```

For any positive unmarked left length a, subtract a more from the returned shift. A failed test is a complete exclusion for this ordered-context grammar only; a passing test proves the literal adjacency operation, not membership in an iterative two-digit class or some additional native move alphabet.

## Archive and peer crosswalk

- [S182 terminal-port strongness and ordered-component grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session182_physical_returns_20261104/induction/PROOF.md): the terminal port distinguishes a strong attachment from an unmarked terminal tail; here it reduces the entire right context to one vertex.
- [S184 all-length singleton–triangle inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/spectrum/PROOF.md): integer digit capacity rules out the new slope equation without an arbitrary word-length cut.
- [THM-2176 interaction cocycle/continuation profile](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2176-gordian-continuation-profile-and-interaction-cocycle.md): a useful continuation congruence must retain operative interactions. Here p/F and the right charge G+e are the precise marks, not merely c.
- Peer [S165 growing-rank Plancherel boundary](https://github.com/eliottcassidy2000/each-problem/commit/4c3d5caba7a4e89d7b71b7aa35c6380dca8cbbef) distinguishes actual slot count and probabilistic slot weighting; our P/F is the literal two-slot proportion required by the uniform clock, not an assumed asymptotic ratio.

No general reusable branching theorem follows; the successful larger-SCC returns in S185 use replacements/internal changes outside the ordered-context operation.

# Both fixed PRIMEGAME lists: polynomial-time eventual-cycle versus escape decision

Chronological transfer 497/5415, index 5142, S126 (2026-10-31), archive pinned at 7aa86d85a019c1b5744e217af7c38e608234b470. This is a theorem about the two specified fixed lists, on EVERY positive integer seed, not arbitrary FRACTRAN or Collatz.

Source: [S126 balance classification and original macro](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session126_primegame_symmetry_20261031/balance_dynamics/README.md). The source treats the original list and its seed 2; here we certify the first insertion of a new candidate on arbitrary inputs, including multiple control tokens, and both lists. The [previous period classification](https://github.com/eliottcassidy2000/each-problem/commit/ab02700373fb020b27e2816d8041aa5a10a1356e) gives all period-2 and period-6 sections, with the peer's priority proof credited there.

## Finite decision before the first N

Write the fractions A through N as in S126: 17/91,78/85,19/51,23/38,29/33,77/29,95/23,77/19,1/17,11/13,13/11, then the slow tail 15/2,1/7,55/1 or the fast tail 15/14,15/2,55/1. Always select the first enabled fraction. Strip all spectator primes: their exponents are constant and cannot affect any guard.

In active valuations e_p, P=e_2+e_5+e_23 is invariant under every instruction except N, which increases P by one. Use the second weighted count
V=e_2+e_3+e_5+e_7+e_11+e_13+2e_17+2e_19+3e_23+2e_29.
Under A through K, V is unchanged except C decreases it by 1, I by 2. Under the slow tail, L increases it by 1, M decreases it by 1; under the fast tail, L is neutral, M increases it by 1. N adds 2.

The count of control tokens (11,13,17,19,23,29) is constant until I decreases it or N increases it. If any such token survives, some A–K rule is enabled, so no L/M can run. Once none survives, the state-free tail runs until N, since every such step consumes a 2 or (slow tail only) a 7 and never creates them. Hence prior to first N, V never exceeds V_initial+P_initial <= 2V_initial. Only binom(2V_initial+10,10) nonnegative vectors of total count <=2V_initial exist. Simulate until a repeated vector or the first N; this must terminate within that many states plus one. Exact guard testing is on ten integer counters, obtainable by division by ten fixed primes; V_initial=O(log seed). This is a polynomial-time bound in binary input length, including the preprocessing, not an efficient exponent in practice.

If a vector repeats before N, the orbit is eventually periodic. No cycle may use N by P, and hence no I by the control count. It cannot use L/M, as these state-free instructions inevitably reach N. It cannot use C by V. Conservation then gives equal multiplicities of A,B,D,E,F,G and equal J,K. The prior G-section and K-section proofs apply unchanged to either list: primitive periods are exactly 2 or 6, and the literal cycle sets and densities are identical for the two lists.

## The first N is a complete escape classifier

Just before N there are no control tokens or 2 tokens. In the slow list there are also no 7 tokens; in the fast list arbitrary 7 tokens are possible. Write the remaining active input 3^b 5^c 7^d (d=0 in the slow list). After N, apply (EF)^b K, reaching C(n,h)=5^n 7^h 13, where n=c+1>=1, h=b+d. If h=0, this is immediately the 11/13 toggle. If h>0, it is on an unbounded candidate-increment chain.

Here is the full macro for arbitrary n,h>=1, including h>n, which the original seed-2 theorem does not require. Write n=qh+r, 0<=r<h. The word W=(AB)^h J(EF)^h K, executed q times while enough 5 tokens remain, removes h copies of 5 per block while accumulating 2. Then (AB)^r A gives 2^n 3^r 7^(h-r-1)17. All these guards follow from the token list: A is first whenever a 7 and 13 coexist; B follows if 5 remains; J switches to the 11 lane only once 7 is exhausted, then E/F convert 3 to 7 and K restores 13. The final A leaves no 5.

If r>0, execute C(DG)^n H(EF)^(r-1)K. C consumes one 3, D/G convert all 2 back to 5, H restores the 11 lane, and E/F convert remaining 3 to 7. The endpoint is C(n,h-1). This includes h>n (then q=0,r=n) without extra assumptions. If r=0, I removes 17, leaving 2^n 7^(h-1). The slow cleanup L^n M^(h-1), or fast cleanup L^(h-1) M^(n-h+1), gives exactly 3^n5^n. N(EF)^nK gives C(n+1,n). All these macro words are first-enabled, not merely product identities. Since h decreases until it divides n, the second branch occurs in finitely many blocks; h never reaches zero. The candidate n thus increases without bound. P grows only on N, so tends to infinity along every intermediate time, and the actual integer tends to infinity since x>=2^P. This yields full dichotomy: every seed ultimately runs period 2 or 6, or tends to infinity; the above bounded computation decides which. In particular every divergent seed eventually stays outside the archive's F=U+S shapes (their total prime multiplicity at most 4), and its square-sum graph has a Hamilton cycle at every sufficiently late observation, using the archive's cited all-order existence theorem.

Neither undecidability nor general FRACTRAN universality transfers to these literal fixed lists with arbitrary integer inputs by simply choosing a seed. This is a specific negative result for a Collatz/Turing encoding strategy, not a decision procedure for ordinary Collatz or variable programs.

## Independent replay

We replayed full integer steps on both lists for all 1<=n<=30,1<=h<=40, 2400 macro cases, 238961 steps, maximum 274. Each reached C(n,h-1) for h not dividing n, or C(n+1,n) otherwise. Reproducible Python:

```python
common=[(17,91),(78,85),(19,51),(23,38),(29,33),(77,29),(95,23),(77,19),(1,17),(11,13),(13,11)]
for tail in [[(15,2),(1,7),(55,1)],[(15,14),(15,2),(55,1)]]:
    L=common+tail
    for n in range(1,31):
        for h in range(1,41):
            x=5**n*7**h*13
            target=5**(n+1)*7**n*13 if n%h==0 else 5**n*7**(h-1)*13
            for t in range(100000):
                a,b=next((a,b) for a,b in L if x%b==0)
                x=x//b*a
                if x==target: break
            else: raise AssertionError((n,h))
```

Three archive lenses: [fixed vs varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70) separates a fixed program from a variable universal class; [weak reset charge](https://github.com/eliottcassidy2000/math/commit/6f1e7ac0d46459fe0db81a3059ec7a54e7e2f43a) points to the extra token cost at candidate resets; [two-level Frobenius clocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md) motivate two counters instead of one scalar. The peer's [Berggren block-clock distinction](https://app.slack.com/archives/C0CR5PHT4LR/p1798498887387119) stresses the missing link between symbolic dynamics and physical time. Here the actual finite-prefix resource cap and literal N instruction supply it.
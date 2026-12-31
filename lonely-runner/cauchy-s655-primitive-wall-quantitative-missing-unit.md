# S655: an all-n quantitative primitive-wall no-leak lemma

The [actual S655 odd-wall archive](https://github.com/eliottcassidy2000/math/commit/853b7b59f580d9c3ae8e825bfb1e8e9976d6716d) records the n=14 AP/Vstar active odd complements. The residue-level part has an exact all-order characterization, including a constructive strictly-beyond-floor time when one necessary residue is absent. This is independent of how large the speeds are.

Let n>=3, V a nonempty finite set or multiset of positive integer speeds, X=max V, and assume **none is divisible by n**. Define f(t)=min_{v in V}||vt||. At every reduced j/n, all distances are >=1/n. Let a be the inverse of j mod n, and define positive and negative active banks U_+={v:v=a mod n}, U_-={v:v=-a mod n}. At j/n their signed centered phases are +1/n and -1/n respectively. Every other runner has distance >=2/n (or no such runner exists).

For |e|<=1/(2nX), no active phase crosses zero or the half-turn, since its movement is <=1/(2n), n>=3. (At n=3 the upper endpoint can be exactly 1/2, with the same distance.) Nonactive distances stay >=3/(2n). In particular, if both active banks present then locally
```
f(j/n+e)= 1/n - e max(U_-)  (e>=0),
          1/n - |e| max(U_+)  (e<=0).
```
This is a strict two-sided local maximum, with named slopes determined by the largest lifted speed in each residue. If neither bank is present, f(j/n)>=2/n, already strictly safe. If one bank only is present, choose e=+1/(2nX) for U_+ only or negative for U_- only. Every active speed then improves by at least 1/(2nX); every other speed stays >=3/(2n). Thus the explicit time satisfies
```
f(j/n+e) >= 1/n + 1/(2nX).
```
The same lower bound holds in the no-active case at j/n itself. These are literal times, not merely derivatives or an infinitesimal argument.

Consequently, if M(V)<=1/n and no speed is divisible by n, then EVERY unit residue modulo n must occur among the actual speeds: choose j=a^{-1} for any omitted unit a. Conversely complete unit residue coverage is equivalent to every primitive j/n being a strict local maximum of height 1/n, **not** equivalent to being a global floor bank. For n=14 this exactly forces 1,3,5,9,11,13 mod14, in complementary pairs, recovering the old odd wall. The separate apex branch (some multiple of n) is not covered; no conclusion about global maxima between primitive times is drawn.

This gives a quantitative all-height failure certificate for a missing unit residue, retaining actual lift slopes. It is the local wall portion of S655's requested no-leak lemma, not the remaining composite C=27 shell/carry-owner coverage. Three lenses: [rooted cycle observations](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md), [gap-race wall ledger](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md), [prior exact nondivisible scale fiber](https://github.com/eliottcassidy2000/each-problem/commit/e03a5919b571dd20055e39bfc0b589d56be39941). No unrestricted LRC14 proof.

# S302: exact ×3 in Hamilton count can leave a named three-run defect

[Pinned construction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session302_ternary_ray_birth_20261113/README.md).

Take the source's apex over an ordinal sum of uniform blocks and replace a named TT2 block by C3. For one Hamilton path the count scales by three. More generally, for any fixed number s≥1 of ordered path slots, allowed empty, compress the named block's runs and let a_k(s) be the number of resulting joint skeletons with precisely k runs. A joint skeleton still retains each slot and the actual exterior vertices. Since the other blocks are in ordinal order, each slot visits the named block at most once except when the apex lies inside that slot between two of its visits. Consequently k≤s+1, and the exact change is
```
Q_s(new) − 3Q_s(old) = 6 a_3(s).
```
Indeed the ordered nonempty local run counts for TT2 and C3 agree after the factor three at ranks one and two, differ by six at rank three, and both vanish thereafter. The same proof holds for any endpoint conditioning on named exterior vertices, provided it is unchanged by replacing a block run's interior; the rank-three skeletons then carry exactly that condition.

For s=2, a surviving excess must put the apex in the interior of a slot, with the named block on both sides, and put a third run in the other slot. The excess may genuinely be positive: take the strong cyclic quotient D→x→y→D where D is the named block and x is the apex. The skeletons (D x y D, D) and (D, D x y D) are both legal. In fact they are the only three-run skeletons there, so the two-slot excess is exactly 12. Thus the same upgrade that realizes an exact ternary step can leave a positive receiver debt visible to the very next observation. This combines S299's higher-run difference with S293's exact context budget; it does not claim that the debt can be erased by an arbitrary common continuation.

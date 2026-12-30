# S618: cauldron all-boiled games, an all-order divisor-cover bound and four-color witnesses

Archive: [S618](https://github.com/eliottcassidy2000/math/commit/f9009fc7a7f3b000639350002b5fefb0a70018ca), which computed weak (distinct summands) last-boil maxima 3,10,27 and classical (repetition allowed) maxima 2,7,20 for one, two, three cauldrons. Keep the first-boil problem separate. All numbers 1,2,... are assigned in order, and a color disappears immediately after its first monochromatic additive equation. No adversary acts in this version.

## Static criterion and an effective all-order bound

Define B=B(k) to be any integer forcing a monochromatic x+y=z under k colors on [1,B] in the chosen convention. Thus the classical B(k)=S(k)+1, weak B(k)=WS(k)+1 with the safe-prefix convention. Use [Heule, Schur Number Five](https://cdn.aaai.org/ojs/12209/12209-13-15737-1-2-20201228.pdf) for the known first-boil values (which gives S(4)=44 and reports WS(4)=66). A valid completed schedule is equivalent to a coloring of its full interval in which each color is nonempty, has at least one monochromatic additive triple, and every such triple in that color has its target at that color's maximum. This is exact in either summand convention: all positive summands precede the target, so precisely the maximum boils and there are no assignments after it.

Let R(k) denote the maximum possible last boil. For any valid prefix up to T before the final boil, let D be its set of already boiled target numbers. Then |D|≤k−1. If T≥B some d_0∈D has d_0≤B by the definition of B.

For every integer d with dB≤T, color the rescaled copy d,2d,...,Bd by its original cauldron labels. A monochromatic solution exists by homogeneity. Its target h must be a boil time because earlier same-color summands already present would kill that cauldron at h. Hence h∈D, d divides h, and m_0≤h/d≤B (m_0=3 for distinct positive summands, 2 for repeated). The *same* D must hit all dilated intervals in this stronger target sense. In particular lcm(1,...,M) divides ∏_{h∈D}h for M=floor(T/B).

For T=MB, since one of the h is at most B, this implies lcm(1,...,M)≤ B(MB)^(k−2) when k≥2. Contrapositively:

**If lcm(1,...,M)>B(MB)^(k−2), then R(k)≤MB.**

Indeed if the final boil were later than MB its prefix would have at most k−1 deaths, contradicting this necessary condition. The same argument with (MB)^(k−1) alone yields a simple explicit asymptotic bound R(k)=O(k B log(k B)): set s=k−1, L=log_2(4sB), M=ceil(4sL). The central binomial coefficient binom(M,floor(M/2)) divides lcm(1,...,M), because each p-adic factorial valuation layer contributes either zero or one and only powers p^j≤M matter. It is at least 2^M/(M+1). For s≥1, B≥2, L≥3, M≤5sL, so log_2(MB)≤L+log_2(5L/4)≤2L, while M−log_2(M+1)>M/2≥2sL. Thus lcm>(MB)^s. This proves R(k) is finite and provides an explicit upper bound in terms of the ordinary first-boil number. The argument also works for any homogeneous positive-summand relation whose first-boil B is finite, with the minimum possible normalized target adjusted accordingly.

It also suggests a stronger finite cover check, independent of any cauldron coloring search. For every potential h≤MB form a mask over d=1,...,M given by d|h and m_0≤h/d≤B. Require full mask coverage by at most k−1 masks, with at least one from h≤B. This condition is necessary, not sufficient. It ignores chronological overlaps except the first-death requirement. It gives four-color upper bounds R_weak(4)≤1072 (B=67,M=16) and R_classical(4)≤585 (B=45,M=13). These are intentionally broad, not claimed sharp.

Exact reproducible Python check for those masks (allowing repeated choices only enlarges the cover family):
```python
from functools import lru_cache
def possible(B,k,M,m0):
    masks=set(); first=set()
    for h in range(1,M*B+1):
        m=sum(1<<(d-1) for d in range(1,M+1)
              if h%d==0 and m0<=h//d<=B)
        if m:
            masks.add(m)
            if h<=B: first.add(m)
    full=(1<<M)-1
    @lru_cache(None)
    def cover(rest,j):
        if rest==0: return True
        if j==0: return False
        bit=rest&-rest
        return any((m&bit) and cover(rest&~m,j-1) for m in masks)
    return any(cover(full&~m,k-2) for m in first)
assert possible(67,4,15,3)
assert not possible(67,4,16,3)
assert possible(45,4,12,2)
assert not possible(45,4,13,2)
```

## Explicit new four-cauldron lower witnesses

Start with the independently checked [weak 66 certificate](https://github.com/daniel-munro/leaps-in-bounds/blob/main/certificates/weak-schur/weak-schur-4-lower-66.yml) or [strong 44 certificate](https://github.com/daniel-munro/leaps-in-bounds/blob/main/certificates/schur/schur-4-lower-44.yml). Search every legal continuation from the fixed prefix. These two strings assign colors 0 through 3 to consecutive positive integers. The new suffix is joined to the cited prefix, not attributed to its author.

* Distinct, length 71: 00303330110111111131303202222222222232022222222223330111111111033310023
  - Deaths 67 (9+58, color 1), 69 (1+68, color 0), 70 (24+46, color 2), 71 (5+66, color 3).
* Repeated, length 61: 0330222203301113220111111022331103302202233010330222203302300
  - Deaths 45 (13+32, color 1), 58 (5+53, color 2), 59 (3+56, color 3), 61 (1+60, color 0).

Each string was replayed against all possible same-color sums before each assignment, with no post-death assignment and exactly four deaths. In particular R_classical(4)≥61, so the attractive formula R_classical(k)=S(k)+2^k−1, holding at k=1,2,3 by the archive, is **false** at k=4 (it predicts 59). The exact unrestricted k4 maxima remain unknown here.

Conditioned exhaustive suffix search from the displayed weak prefix of length 45 visited 9,575,176 states and found maximum 71; shortening to length 40 hit a ten-million-node cap and is NOT an upper certificate. Classical suffix from the displayed prefix of length 20 visited 383,875 states and found maximum 61; this is likewise conditional, not global.

## Archive connections and scope

The [S618 removal vs first-boil distinction](https://github.com/eliottcassidy2000/math/blob/f9009fc7a7f3b000639350002b5fefb0a70018ca/07-reflections/cauldron-schur-removal-game-s618.md) identifies exactly the discarded targets. The [S619 complexity probe](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/cauldron-complexity-and-variant-atlas-s619.md) had a capped k4 search; the masks give a different, guaranteed-finite upper proof. The [S621 shared block-turn variant](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/cauldron-block-turn-minimax-s621.md) can use the same last-boil upper but its minimax value is a separate problem. Compare [Gauss's Sylvester covering theorem](https://github.com/eliottcassidy2000/each-problem/commit/3ae6c6c21ee6b3b936803601f829137077044a71): the actual targeted placement of a residue matters more than total mass. Here the finite divisor incidence masks describe the actual targets. No unrestricted Schur-number, Gilbreath or Collatz claim.

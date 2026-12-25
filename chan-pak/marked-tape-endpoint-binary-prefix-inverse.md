# A marked tape endpoint reads a binary prefix exactly

This is a separate coordinate of the [two independently marked shores certificate](https://github.com/eliottcassidy2000/each-problem/commit/3210c5c6974c3ea3a4b81c8b2a205508051beb58). Let t_0…t_(L−1) be a strong unit-apex tape, ordinary binary expansion of u−1 (odd u>1), starting at 1 and ending at 0. Within the chain all arcs point forward. The bit t_i is 1 when the apex points to i. Write E_c for the number of Hamilton paths ending at the named chain port c, H for the entire path count, and P_c for the integer represented by the first c tape bits (P_0=0). Then

```
E_c = P_c+t_c                (0≤c<L−1)
E_(L−1) = H−1−(u−1)/2.
```

**Proof.** In any Hamilton path, split the chain sites into the increasing run before the apex and the increasing run after. The former must be empty or end in a 0, the latter empty or start with a 1. To end at c, force c into the after-run, and all later sites into the before-run. If c is nonterminal the before-run is then valid automatically, since it ends at the final zero. An after-run whose first site is j<c must have t_j=1, all earlier sites forced into the before-run, and all c−1−j intervening sites free. Its contribution is 2^(c−1−j). Add t_c for the case when the after-run first starts at c. This is exactly P_c+t_c. For the terminal site partition all Hamilton paths by whether it belongs to the after-run or before-run. In the second case the before-run validity is automatic; the after-run can be empty (one choice) or first start at an earlier 1, contributing P_(L−1). Subtract from H.

## Exact inverse and census

For c≥1 nonterminal, P_c ranges over [2^(c−1),2^c−1]. A desired E therefore confines c to at most two adjacent positions: c=floor(log2 E)+1 away from powers of two; at E=2^j use c=j or j+1 when allowed. For each valid c, set (P_c,t_c)=(E,0) or (E−1,1) and discard prefixes of the wrong length. Across all positive nonterminal positions this gives at most two admissible marked prefixes: two alternatives at one position inside a dyadic interval, or one at each side of a seam. Every such prefix has 2^(L−c−2) suffix completions of total length L: all unassigned bits are free except the last bit, fixed at 0. The first position c=0 always has E_0=1 when nonterminal. The separate apex and terminal exceptions must not be included in the two-prefix rule.

For a fixed tape, consecutive nonterminal marks satisfy E_(c+1)−E_c=P_c+t_(c+1). Thus those marks are strictly ordered from c≥1, with only a possible tie of c=0 and c=1. The terminal port can jump back (at tape 1110 its E is 1) and is checked separately. When the other two coordinates H_b,U_b are fixed, a target on the joined shore forces E_b=(H_a H_b+U_a U_b−target)/E_a, so divisibility and the displayed marked-prefix inverse replace a raw scan of chain positions. This alone does not solve the coupled inverse for unknown H_b,U_b, or prove integer height coverage.

Compared all 49,152 marked chain sites for 3≤u≤8191 odd with the peer's independent six-state scanner. Simple replay: maintain P=0, output P+t_c at nonterminal c, then update P←2P+t_c; use H−1−P at the terminal position before updating.

Archive lenses: [perpendicular wiring overlap](https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80) motivates isolating a boundary read before combining it with the interior count; [Held–Karp staircase read](https://github.com/eliottcassidy2000/math/commit/9848a8ea451144d203bd078641d52499b7fa5a38) supplies a precedent for independently replaying a specialized read against actual paths; [two-observer extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) distinguishes faithfulness of one named coordinate from reconstruction of the full object.

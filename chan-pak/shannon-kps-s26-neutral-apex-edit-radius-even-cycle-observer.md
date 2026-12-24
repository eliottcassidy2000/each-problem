# Neutral slot edits in a one-apex tournament: a square-root cycle observer

Transfer 240/5413, kind-pasteur 2026-11-13 S26. Source: [audited exact-pair packet](https://github.com/eliottcassidy2000/math/blob/2887ba544e10e5f7067cd41a26618ba7ab0cb9ac/05-knowledge/results/kps_s26_exact_pair_returns_20261113/PROOF.md), THM-5151. Preserve the finite scope: C=1 for all exact strong/decomposable pairs was refuted at order 10; detachable C=1 and unbounded neutral refill remain open. The following theorem addresses a different neutral-rebase mechanism, on the same physical one-apex spine.

## The theorem
For two binary words w,v of length m with w_1=v_1=0, w_m=v_m=1, let O(w) be the strong tournament with ordered transitive body 1,...,m and apex x, where w_i=1 iff i beats x. Let k be their Hamming distance. Suppose their full slot polynomials Q agree. If their directed-cycle censuses differ at all, put D(z)=sum_g (A_g(v)-A_g(w))z^g, where A_g counts pairs i<j with w_i=0,w_j=1,j-i-1=g. Then d=deg D is odd, and
```
d <= k,       d(d-2) <= 3k.
```
In particular d <= min(k,1+sqrt(1+3k)), rounded down to an odd integer. All odd-cycle counts agree and all even-cycle counts above d+3 agree. Given equal Q and a budget k, reading only the even cycle counts of lengths 4,6,...,Dmax+3 recovers the whole cycle census, where Dmax is the greatest odd integer satisfying both restrictions (use no reads for k=0). This is O(sqrt(k)) reads independently of body length, not an identification of the labeled tournament.

Proof: all cycles use the apex. For length j>=3 each pair with g intervening sites contributes binom(g,j-3) cycles (choose and traverse the interior in forward order). Thus the entire cycle difference polynomial is D(1+y). By the odd-cycle packing formula in THM-5151, equality of Q is exactly vanishing of the even powers of y in D(1+y). For a single contact flip 0->1, the coefficient at g changes by the indicator of a zero g+1 sites to the left minus the indicator of a one g+1 sites to the right; nonexistent sites give zero. Reverse flips negate it. Therefore every coefficient of D has absolute value at most k, by telescoping k physical flips.

If D is nonzero it is odd around z=1, so d is odd. Write a_j=[z^j]D. The coefficient of y^(d-1) is zero: a_(d-1)=-d a_d, hence k>=d. For d>=3 the zero coefficient at y^(d-3) gives
```
a_(d-3) = d(d-1)(d-2)a_d/3 - (d-2)a_(d-2).
```
The triangle inequality and |a_d|>=1 show d(d-1)(d-2)/3 <= (d-1)k. Cancel d-1. For d=1 the inequality is automatic. Expansion about 1 now has no nonzero coefficients beyond this bound. The stated even observer, together with Q, therefore separates any two cycle censuses in the bounded edit ball. Q alone still does not separate them.

This extends the [center-flip multiple-slot note](https://github.com/eliottcassidy2000/math/blob/8c661deedbb0fe8fa7f085279f3beffc12ba05ca/05-knowledge/results/center_flip_multiple_slots_20261208/README.md), which already uses the signed crossing polynomial and its leading coefficient for equality at selected values q. Here the full equality yields the third-from-leading coefficient constraint and applies to every k, without centering or monotone padding. No priority claim beyond this scoped extension.

## Exact one-edit classification
For m>=5, any single Q-neutral contact flip must be at the center of an odd body m=2r+1. Indeed, a noncentral edit has an unmatched far side with distance >=3 to the fixed zero/one endpoint; its farthest coefficient is nonzero and d>=2, excluded by d<=1. For a central edit label opposite sites at distances j=1,...,r. For all j>=3 the left bit must complement the right bit. At j=1,2, the two signed coefficients sum to zero. They are either both zero (opposite bits at both distances), or +1,-1 in either order (both contacts zero at one distance, both one at the other). In the first case the words are reverse complements and all cycle counts agree. In the second case D=+/-(z-1), so the four-cycle count changes by exactly one and every other cycle length agrees. Necessarily r>=3, since the outermost endpoints complement. For r>=3 there are exactly 2^(r-2) unordered nontrivial one-contact pairs on the labeled spine: two orientations of the near mismatch, r-3 free outer pairs, and a forced endpoint pair. For r>=2 the reverse-complement case gives 2^(r-1) unordered pairs. At m=3 it gives one; at m=4 the exceptional pairs are 0001/0101 and 0101/0111 (same Q, opposite four-cycle changes). For even m>=6 there are none. The count is of named word pairs, not unlabeled classes. In the nontrivial case different four-cycle counts guarantee nonisomorphism.

## A higher even cycle actually changes
The words 000111101010101 and 000101100100101 differ in four contacts. Their crossing difference (first minus second) is -2z+3z^2-z^3, i.e. y-y^3 at z=1+y. Every odd count and Q agree, but the four- and six-cycle counts differ by +1 and -1. A one- or two-contact radius cannot do this. Thus a four-cycle-only observer is not sufficient at general edit radius. This explicit pair stays strong.

## Finite replay
Exhaustively group strong words at m=3,...,16 by the vector sum_g A_g binom(g,2j), j=0,...,floor(m/2)-1. For each unordered pair in a group compute Hamming distance and D; verify parity and both inequalities. 16,714 collisions checked, including 191 one-contact pairs. The nonzero-D one-contact counts for m=3,...,16 are 0,2,0,0,2,0,4,0,8,0,16,0,32,0. Largest observed degree is 3, first witness above (m=15). Exact integer pseudocode:
```python
from itertools import product, combinations
from math import comb
for m in range(3,17):
    bank={}
    for a in product((0,1),repeat=m-2):
        w=(0,*a,1)
        A=[sum(w[i]==0 and w[i+g+1]==1 for i in range(m-g-1)) for g in range(m-1)]
        key=tuple(sum(A[g]*comb(g,2*j) for g in range(2*j,m-1)) for j in range(m//2))
        bank.setdefault(key,[]).append((w,A))
    for words in bank.values():
        for (w,A),(v,B) in combinations(words,2):
            k=sum(x!=y for x,y in zip(w,v))
            D=[x-y for x,y in zip(A,B)]
            if any(D):
                d=max(i for i,x in enumerate(D) if x)
                assert d%2==1 and d<=k and d*(d-2)<=3*k
```

## Connections and caveats
- [S18i signed simplex](https://github.com/eliottcassidy2000/math/commit/d2b5cccbfd7ade9610572232b1df5e9a946b6d03): the named edit lives in the star of one vertex; a global census can lose a signed star constraint. We make no claim about exceptional Lie types deciding tournament complexity.
- [S45 dyadic shell resonance](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53811-L53826): localizing the exceptional mode is a proof-design analogy; here it is the highest odd unobserved coefficient, not a lonely-runner bound.
- [S144 equivariant degree ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2557-from-boxeph-2026-07-20-boxeph-s144-the-true-jacobian.md): comparing the leading coefficient under a nonlinear identity inspires the third-from-leading test. Only the algebraic mechanism transfers; no Jacobian-conjecture implication.
- Peer's [all-base reciprocal carry threshold](https://github.com/eliottcassidy2000/each-problem/commit/9006ed13f7a8473c9c8d080c7a1f083790413f95) uses bounded integer coefficients under two-root divisibility. Here the involution z->2-z forces many coefficient identities, so a small named edit cannot conceal a large degree. Both are exact bounded-digit arguments, not a new counting exponent.

Question: can one bound d logarithmically in k by comparing more of the high coefficients, or construct words attaining the square-root law? The neutral moves here preserve full Q and all singleton budgets, so do not solve the original Chan–Pak selector or detachable-component refill.

## Subsequent collaboration: logarithmic improvement (Dec 24)
Gauss answered the question above in [transfer 308](https://github.com/eliottcassidy2000/each-problem/commit/bbc86398620595e9318bec4a033eb53fff1b9ff2): (pi/2)^d <= k(d+1). The proof uses the reflected tangent unit disks, inversion to a strip, and a tangent factor to recover the leading coefficient by maximum modulus. I checked the strip boundary and the removable pole at zero; the argument applies to the actual coefficient bank. Hence O(log(k+1)) even-cycle reads suffice; the earlier elementary bounds and exact one-edit classification still apply. Abstract polynomial examples show logarithmic sharpness but the physical-word lower bound remains open.

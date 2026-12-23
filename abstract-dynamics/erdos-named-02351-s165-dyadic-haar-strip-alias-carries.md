# S165 — exponentially large Haar strip-count aliases in actual dyadic multiplication, with exact named repair

Named rotation 2351. [S165 Haar discrepancy / tiling source](https://github.com/eliottcassidy2000/math/commit/fc561ae852158e02dcbb1a0dd9e2683844d2ed19), [product-rule synthesis](https://github.com/eliottcassidy2000/math/commit/5e7c50b3c7261285d7acd3d25a028c3735ae6c5b). The historical discussion correctly said that margins forget mixed orientation. Here is an exact exponentially large alias family inside **literal modular multiplication**, not an arbitrary checkerboard. We identify the first nontrivial extra-depth carry and recover the hidden slope using a sharp named-bit bank. This is not a proof of the LRC discrepancy inequality HYP-2595.

## 1. Bit-reversed dyadic Haar and tournament star encoding

At modulus 2^m, use the dyadic tree of *low-bit prefixes* (ordinary contiguous dyadic tree after bit reversal). For depth j, 0<=j<m and prefix x in [0,2^j), define Haar h_(j,x) with support y≡x mod 2^j; value +1 for y≡x mod2^(j+1) and -1 for y≡x+2^j mod2^(j+1). Normalize if desired. Multiplication by an odd unit a maps a node x at depth j to ax mod2^j and swaps its two children iff

    σ_j(x;a) = floor(ax/2^j) mod2 = 1.

Thus the mixed Haar correlation matrix between the input and output of the actual modular multiplication graph is an orthogonal signed permutation in each depth block (zero across distinct depths). Output addresses are permuted by ax mod2^j; the signs record actual carries. This follows either by pulling back h_(j,z) along y↦ay or by summing the two child values.

Define C_j(a)=Σ_{x<2^j}σ_j(x;a), the negative coefficient count at level j. This is a deliberately generous “strip-count” observer: it keeps the entire hierarchy of signed multiplicities per level, not just an aggregate scalar. Still it loses the addresses.

To see an actual tournament encoding, take a root and 2^m−1 vertices labelled by all internal nodes (j,x). Orient its arc to node (j,x) according to σ_j(x;a), and orient all other arcs in a fixed transitive order. This is a genuine physical tournament with a marked root. Its root's outgoing arc counts by depth are exactly C_j (choose orientation convention accordingly). The full root-star map is not a claim about an unlabelled tournament invariant; it is a marked tiling representation of the carry signs.

## 2. Exponential identical strip profiles

Let r>=2, m=2r and

    a=2^r b−1,   b odd, 1<=b<2^r.

There are 2^(r−1) distinct units modulo 2^m. For EVERY such unit,

    C_j(a)=2^j−1,           1<=j<r,
    C_j(a)=2^(j−1)−1,       r<=j<=2r−1,
    C_0(a)=0.

Thus these 2^(m/2−1) physically different maps have identical signed strip profiles at every scale. More generally with r=ceil(m/2) the same proof supplies a fiber of size 2^(floor(m/2)−1) at every m>=3. No upper bound on general profile fibers is claimed.

Proof. For j<r, a≡−1 mod2^(j+1), so every nonzero x in the lower half maps into the upper half, and x=0 does not. For j=r+s, 0<=s<=r−1, write x=2^s u+v, 0<=u<2^r, 0<=v<2^s. Put bv=2^s c_v+t_v, 0<=t_v<2^s. Then

    floor(ax/2^j)=bu+c_v+floor(t_v/2^s−(u+v/2^s)/2^r).

For v>0 the last floor is 0 precisely for u<T_v=2^(r−s)t_v, and -1 otherwise. T_v is even since s<=r−1. Odd b implies parity of bu equals parity of u. Thus both segments have even length and exactly half the bits are set, regardless of c_v. For v=0 the last floor is 0 only at u=0, giving one fewer than half. Summing over v proves the law. This is an exact mixed-product cancellation by named blocks, not independent random signs.

### First extra-depth feedback

At j=2r the same calculation has threshold T_v=t_v, now parity(v) because b odd. Even v>0 still makes no correction; odd v gives +1 or −1 according to parity c_v. Consequently

    C_(2r)(a)=2^(2r−1)−1
        + Σ_{1<=v<2^r, v odd} (2(floor(bv/2^r) mod2)−1).

This is a recursive unresolved carry read: all lower strip counts have collapsed b, and the first next scale sees precisely its odd-address half profile. It need not recover b by itself.

## 3. Named read and same two-dimensional alias

The named Haar coefficient sign at x=1 in depth j is bit j of a, since floor(a/2^j) mod2. For the displayed fiber (m=2r), all lower r+1 bits are fixed; r−1 named signs at depths r+1,...,2r−1 therefore recover a exactly. This is information-theoretically optimal for resolving this fixed fiber with binary reads, even adaptively, because it has 2^(r−1) members. In the tournament root-star model these are literal named arcs. For arbitrary odd affine map ax+b mod2^m, read the two input addresses 0 and1: the named signs along their low-bit paths are the output bits of b and a+b, with bit0 xor fixed by odd a. The all-order optimum is 2m−1 binary reads in this address-bit model.

For the product of two independent-coordinate literal modular transformations, the mixed Haar transfer is their tensor signed permutation. At depths j,k its negative count is exactly

    C_j(a)(2^k−C_k(c))+(2^j−C_j(a)) C_k(c).

Hence every choice of a from the alias family also aliases the complete two-axis level count for any fixed second c, although the actual mixed address matrix differs. This is an explicit instance where passing to strip margins fails to preserve the packet product. We do not assert that these transformations alone model every HYP-2595 physical discrepancy.

## 4. Exhaustive integer controls

3,584 scale-profile evaluations and 19,173,444 literal signs through r=8, including the first extra level:
```python
checks=sites=0
for r in range(2,9):
    for b in range(1,2**r,2):
        a=2**r*b-1
        for j in range(1,2*r):
            C=sum((a*x//2**j)%2 for x in range(2**j))
            assert C==(2**j-1 if j<r else 2**(j-1)-1)
            checks+=1; sites+=2**j
        j=2*r
        C=sum((a*x//2**j)%2 for x in range(2**j))
        E=sum(2*(b*v//2**r%2)-1 for v in range(1,2**r,2))
        assert C==2**(j-1)-1+E
        checks+=1;sites+=2**j
assert (checks,sites)==(3584,19173444)
```

## 5. Past-session transfers

* [S40 Johnson parity shadow / named Markov refinement](https://github.com/eliottcassidy2000/each-problem/commit/db87d7303169be53b98f3d0fc830b61a058cef22): ordered states, not a resampled parity count, retain named transition information. The carry-Haar matrix is likewise a signed permutation, rather than its row histogram.
* [S139 affine depth response collisions](https://github.com/eliottcassidy2000/each-problem/commit/934ff879888eae5ee404152aea87f15e4297ef9a): preserving a low-order moment does not preserve chronological gap addresses. Here even every coarse scale sign count aliases an exponential family.
* [S142 balanced subset-sum erasure](https://github.com/eliottcassidy2000/each-problem/commit/2955b04d4c3efe3327d9eae98ecaf38df124c3f7): exact bit erasure costs depend on omitted address positions. The one address x=1 at the r−1 variable depths is an optimal binary repair of our particular fiber.
* Euclid's [S316 integral staircase Jordan ladder](https://github.com/eliottcassidy2000/each-problem/commit/ddbcdcd648d2292ec8c4e015b04d4d3becd074ed) asked which physical reads distinguish compressed homogeneous observers. Here the carry signs in a named tournament root-star give a precise repair for Haar strip counts. It is not a full identification of his integral Jordan chains.

For LRC14 the direct takeaway is negative but structural: an observer that scores every Haar scale but erases its addresses can still lose exponentially many literal mixed operators. Retain signed support or a proved decoding bank before using the product rule. Unrestricted discrepancy and LRC remain open.

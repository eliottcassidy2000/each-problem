# Conversation segment 42: Mersenne multi-rung coalescence from a signed intercept bank

2026-12-28. Source: convo.md lines 16838–17388 (full segment read). It links the signed octal tournament plane to Collatz, exact 31/63 and 27 merges, and the 27-type descent cylinder. We extend the Mersenne merge into an exact all-height gate and certify the first four-arm ladders.

## Three archive lenses
- [Marked octal rails](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-offset-larger-sieve-and-marked-octal-rails_20261215.md): the table label, not its bare modulo value, marks the parity branch.
- [27 record basis and off-diagonal powers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/COLLATZ-27-RECORD-BASIS-AND-OFF-DIAGONAL-POWERS.md): prescribed rises before the first height crossing.
- [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): actual coalescence is stronger than a matching residue observer.
- Peer [exact 7/6 variable inverse cover](https://github.com/eliottcassidy2000/each-problem/commit/326a024c0ebeb0b5e26979e3d88bc11df9508165) controls a different problem: first-hit negative ghosts. Here the complete physical positive tails are glued, with an unequal clock prefactor determined by the rung gap.

## 1. Exact tail gate

T(n)=n/2 on even n, (3n+1)/2 on odd n. M_k=2^k-1 has k consecutive odd inputs, landing at 3^k-1. Fix v>=3 and K with v_2(3^K-1)=v, equivalently v_2(K)=v-2 by the elementary lifting-the-exponent identity. Thus K=2^(v-2) mod 2^(v-1).

The upper rung M_K makes v even steps and then one odd step after its initial K odd steps. Its endpoint is

Y_K = (3^(K+1)+2^v-3)/2^(v+1).

For a binary tail w of length v+1 whose first bit is zero (even), let s be the number of ones. Its formal affine map is (3^s x+C)/2^(v+1); put g=C-3^s. Starting with g=-1, update at bit i (zero-based): leave g fixed on 0; send g to 3g+2^i on 1. On the actual M_(K-h) exit, the result is (3^(K-h+s)+g)/2^(v+1).

**Theorem.** Every h>=0 with h+1 in the following bank joins Y_K exactly v+1 shortcut steps after its own initial all-odd ascent, provided K>h:

B_v={ s : a word of length v+1 beginning 0 has intercept g=2^v-3 and s ones }.

Proof: s=h+1 gives identical formal numerator. Since 3^K=1+2^v mod 2^(v+1), that numerator is an integer multiple of 2^(v+1). For any finite shortcut word, the affine integrality condition selects precisely its parity cylinder, by induction modulo 2^L: the first bit is fixed modulo 2, then the map is a bijection onto a residue class modulo 2^(L-1). Thus the tails physically occur, not merely at formal affine equality.

Conversely, for K>=2v+2 every lower rung M_(K-h), 0<=h<K, hitting Y_K at this same post-ascent depth must have h+1 in B_v. Indeed |g|<=6^v for any such tail (bound the weighted odd contributions by 2^v sum of powers of 3); if K-h+s differs from K+1, the power difference is at least 2*3^K>6^v+2^v. Therefore s=h+1 and g=2^v-3 are necessary. This is a fixed post-ascent depth classification, not a claim that other rungs never meet later.

## 2. Complete bank through v=43

Define bitset f(i,g) whose bit s denotes a word with bits 0,...,i (first bit 0), s odd operations, and intercept g. For i=0, f=1 if g=-1 else 0. For i>=1:

f(i,g) = f(i-1,g) OR [f(i-1,(g-2^i)/3) << 1 if divisible by 3].

All intercepts are odd and at least -1, so those branches can be pruned. B_v is the set bits of f(v,2^v-3). This backwards recurrence does not assume a monotone power of 3 or enumerate all 2^v words. Exact memoized integers through v=43 used 2,250,212 states over v=1,...,43. Results: for v=3,...,43 every bank is {1,2}, except the six rows below. Entries in table are offsets h=s-1, and the last column gives physical witnesses for the two nontrivial offsets (h=0 uses 0^v1, h=1 uses 01 0^(v-2)1).

| v | all offsets h | two extra words (read left to right) |
|---:|---|---|
| 7 | 0, 1, 2, 3 | `00011100`, `01011100` |
| 13 | 0, 1, 4, 5 | `00001101001100`, `01001101001100` |
| 17 | 0, 1, 6, 7 | `000100101011100100`, `010100101011100100` |
| 21 | 0, 1, 8, 9 | `0000011001111010100100`, `0100011001111010100100` |
| 28 | 0, 1, 12, 13 | `00001010011110001110111010000`, `01001010011110001110111010000` |
| 31 | 0, 1, 10, 11 | `00011001000001010010010101001100`, `01011001000001010010010101001100` |

Replay in Python (no external module except functools):

```python
from functools import lru_cache
for v in range(3,44):
    @lru_cache(None)
    def f(i,g):
        if g < -1 or g % 2 == 0: return 0
        if i == 0: return int(g == -1)
        ans = f(i-1,g)
        y = g - 2**i
        if y % 3 == 0: ans |= f(i-1,y//3) << 1
        return ans
    B=f(v,2**v-3)
    h=[s-1 for s in range(v+1) if (B>>s)&1]
    print(v,h)
```

## 3. Four consecutive difficult starts

For K=32 mod64, v=7, the rungs M_(K-3), M_(K-2), M_(K-1), M_K all meet at the same exact value (3^(K+1)+125)/256, after respectively K+5,K+6,K+7,K+8 steps. Literal K=32: endpoint 21715080338108; literal K=96: endpoint 74562720013311824513376899560998448018244723. Eight exact BigInt first-stage replays passed.

For v=28, the high rung and its predecessor join two further rungs separated by 12 and 13, rather than just consecutive exponents. The six finite bank exceptions are not evidence of an ultimate cap of four arms; the general recurrence is open to a uniform structural analysis. For fixed v and K tending to infinity in its progression, every arm stays above its own start until the common endpoint: its all-odd ascent increases, and each of its v+1 later steps decreases by at most a factor 2, so the minimum later height is >=(3^(K-h)-1)/2^(v+1)>2^(K-h)-1 for sufficiently large K. This proves arbitrarily long simultaneous pre-descent coalescence families, but no eventual convergence.

The transcript's universal 27-cylinder reduction is compatible with the previous common-packet and arithmetic progression embedding theorems. The new exact gate is complementary: it preserves the marked ascent and the actual endpoint, rather than treating mere component occupancy as a descent certificate.

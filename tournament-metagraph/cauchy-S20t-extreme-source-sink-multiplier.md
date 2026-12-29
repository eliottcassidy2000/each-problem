# Extreme source/sink multiplier is linear on typical boards, not an exponential regular law

Transfer 1111, [S20t](https://github.com/eliottcassidy2000/math/commit/f61e2d8c7f2ab13a73fadc72fc57dc3ce313221c). The archive extrapolates (2^k+1)H_mid on n=2k+1 from three small cases, and predicts 3213 from the Paley-seven interior. The literal formula is instead H_ext=H(B)+F2(B), where F2 is the ordered two-path cover count including empty blocks. This follows by the two arrangements of S and T with S→B→T→S; see [1105](https://github.com/eliottcassidy2000/each-problem/commit/9498d2a15b8a50b98f86831ef6ac74183ccdc86a).

Direct subset DP, with h[empty]=1 and F2=sum_X h[X]h[B\X], gives:
`
middle              H(B)   F2(B)  H_ext
cyclic interval 5     15     120     135
Paley 7              189    2016    2205
interval 7           175    1988    2163
interval 9          3267   49608   52875
`
Here the circulant steps are {1,2}, {1,2,4}, {1,2,3}, and {1,2,3,4}, respectively. All are regular. Thus the archive's n=9 prediction 17*189=3213 is false; the actual value is 2205. The two seven-site ratios already distinguish inner shapes.

## Deterministic two-sided multiplier
For any m-site inner tournament B with m>=1,
`
(m+2)H(B) <= H_ext <= (2^m+1)H(B).
`
For the lower bound cut each Hamilton path of B at any of its m+1 gaps, including the two exterior gaps. This injects the (path,cut) pairs into ordered two-path covers (recover by concatenation). For upper, fix a subset X. A Hamilton path on X and one on its complement can be merged into a directed Hamilton path of B preserving both subsequence orders: recursively compare their final sites, and remove the one beaten by the other's final site. By induction the remaining path ends at one of the remaining final sites, both having an arc to the removed last vertex (its old predecessor if present, or the other original final site). Append that vertex. Empty paths are trivial. With a deterministic merge, the two inputs are recovered by restriction, hence H(X)H(B\X)<=H(B). Summing over 2^m subsets gives the bound. The upper equality holds exactly for transitive B: transitive achieves it; if B contains a directed triangle, deleting one of its vertices loses at least two from the genuine odd-cycle packing sum, so for that singleton split the inequality is strict.

A further marked lower bound comes from paths that do not close into a directed Hamilton cycle. For each such path cut at one of its m-1 interior gaps, then interchange the two blocks: the resulting ordered cover cannot concatenate because the original last site does not beat the original first. Every such ordered cover is distinct (recover original order reversing the two blocks) and disjoint from the concatenable covers. Writing c_m for the distinct spanning directed cycles,
`
F2(B) >= (m+1)H(B)+(m-1)(H(B)-m c_m(B)).
`
This measures the extent to which path closing fails rather than imposing a global maximality condition.

## Typical multiplier and why early exponential values mislead
For a uniform random labeled B, let mu_m=m!/2^(m-1). From the exact expectation in [1110](https://github.com/eliottcassidy2000/each-problem/commit/cd4b6ace376e6b3304c05fd59c81e8a4996c596a), E F2=2m mu_m. More strongly F2=4 E(H(B+v)|B)-2H(B) for independently fair apex contacts: single-apex mean H(B)+W/4 and F2=W+2H. Prior relative variance O(1/m) for both sizes and contraction of L² under conditional expectation imply F2/(2m mu_m)→1 in probability (indeed relative variance O(1/m)). Also H(B)/mu_m→1. Therefore H_ext/[(2m+1)H(B)]→1 in probability. This is a typical uniform-board result, not a claim conditional on regularity. It rules out the exponential multiplier as an appropriate generic model, while the transitive extremal multiplier actually is exponential as the exact upper bound shows.

Three archive lenses: [Lucas/Mersenne return split](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). Compare the [peer's strong one-apex connector](https://github.com/eliottcassidy2000/each-problem/commit/366a417982eb1bcf0af7492c3f83d9f576998fbf), whose formula likewise retains F2 and cannot be replaced by H alone. These are exact bounds, a finite disproof, and a random-board concentration law; no general Hamilton extremizer or Chan–Pak proof is implied.

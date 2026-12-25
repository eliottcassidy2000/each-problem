# Adjacent Collatz highway: exact three-adic recovery and linear word-complexity obstruction

This extends Hadamard's [66-branch actual 22-step highway](https://github.com/eliottcassidy2000/each-problem/commit/4366281ba60325507b407f090ae22e3d54f010cc), the [64-image residue deck](https://github.com/eliottcassidy2000/each-problem/commit/25138034ef556b498ae4f1ed10251671aa32bdd0), and the [minimum-seed and repetition fence](https://github.com/eliottcassidy2000/each-problem/commit/681c47ecc470388585b7e06421e854d41173cd00). The branch alphabet consists of actual ordered-adjacent Collatz returns of length22, both rows having14 odd shortcut steps. Let N=2^22, A=3^14, λ=A/N>1. The lower endpoint transition for a branch r is
[
 x=Nt+r\longmapsto At+b_r=\lambda x+c_r/N,
 \quad c_r=Nb_r-Ar.
]
No abstract parity trajectory is asserted to be an infinite positive-integer orbit.

## Exact independent replay
Enumerate all N possible initial residues r; iterate both r,r+1 under the shortcut (odd 3x+1 then divide2, even divide2); retain the rows where their final difference=1 and both odd counts=14. All 66 branches reappear. Values b are in [8953,4582756], inside [0,A); every b≡1 mod3. There are 64 distinct b, with exactly two duplicate pairs:
```text
b=1732309, r=1519096 or 1519098
b=4497463, r=3943928 or 3943930
```
The maximum c_r is 76593040. All replayed rows:
```json
[[7846,8953,24428938],[31546,35983,40100758],[45566,51964,12047602],[52222,59554,11373298],[57710,65815,22976770],[60318,68788,18659410],[214974,245149,15453490],[342232,390277,55335400],[367102,418627,11414770],[398446,454372,19430914],[497582,567424,29471938],[564638,643888,15963730],[658846,751318,16098898],[713606,813769,39195562],[725118,826891,15313522],[808266,921718,54272518],[810094,923794,18380290],[814190,928465,18933250],[825534,941401,18449458],[832446,949282,13877554],[845566,964243,12306418],[959142,1093762,23879050],[1179632,1345210,76396432],[1405946,1603276,30806230],[1519096,1732309,41491912],[1519098,1732309,31925974],[1533214,1748404,22858450],[1563262,1782667,13643890],[1593894,1817602,29747722],[1607678,1833316,10596082],[1801018,2053798,39904150],[1817598,2072698,10623730],[1821694,2077369,11176690],[1829790,2086603,18462802],[1903358,2170495,13550578],[2016504,2299528,43368136],[2111704,2408092,55138792],[2136574,2436442,11218162],[2267054,2585239,29275330],[2334110,2661703,15767122],[2432678,2774107,24625546],[2470398,2817118,12244210],[2482542,2830969,23173378],[2577738,2939533,54075910],[2595006,2959216,18252850],[2615038,2982058,12109810],[2639806,3010303,15650098],[2728614,3111577,23682442],[2823278,3219526,19627522],[2928635,3339670,20822365],[3050150,3478240,23049610],[3083678,3516472,16295506],[3138438,3578923,39392170],[3149950,3592045,15510130],[3239022,3693619,19129858],[3302686,3766219,22661842],[3332734,3800482,13447282],[3347390,3817195,13656370],[3604464,4110364,76593040],[3672830,4188310,13353970],[3764219,4292527,20379997],[3785976,4317343,43171528],[3830778,4368430,31002838],[3943928,4497463,41688520],[3943930,4497463,32122582],[4018726,4582756,29944330]]
```
All c_r>0 follows directly from the affine shortcut expansion with at least one odd step.

## 1. One extra ternary digit removes every reverse ambiguity

Restrict starts to x≡1 mod3, which every successful positive trajectory has after its FIRST macro step. Then every endpoint is also1 mod3. Given its residue modulo 3A, recover b as the remainder modulo A. The quotient t modulo3 is known. For either duplicate b, the possible r differ by 2, so at most one makes Nt+r≡1 mod3. Thus the last branch label is uniquely determined on the actual image, even if the third residue of t would have no compatible branch at all.

Inductively the entire last d-label word is determined by the endpoint modulo 3A^d. Indeed the last b fixes t mod3A^{d−1}; reconstruct Nt+r, then reduce modulo3A^{d−1} and repeat. No numerical reverse tree search is required for these named words.

Conversely every d-letter word is realized by a single starting class modulo N^d (the per-block affine inversion uses A odd), and additionally prescribing x≡1 mod3 leaves a single class modulo3N^d. Its endpoint class modulo3A^d is exactly one. The inverse just proved separates distinct words. Hence **exactly 66^d residue classes mod 3A^d** occur on the gated start domain, restoring the two lost initial branch labels from the earlier mod A^d image. Density of these endpoint classes is 66^d/(3A^d), not a statement that the nested real positive-integer forward intersection is empty.

## 2. A physical word-complexity floor

If a positive integer survives all macro-steps, denote its strictly increasing lower endpoints by x_i and its branch word by r_0 r_1…. Set C=max(c_r)/(A−N)=76593040/(4782969−4194304). Then x_{i+1}+C≤λ(x_i+C), so x_i+C≤λ^i(x_0+C). Two identical consecutive m-label blocks starting at distinct i<j must have x_j−x_i divisible by N^m. To prove this use the single-word affine formula: the labels determine the same initial residue mod N^m because A is odd. Since the endpoints strictly increase, their difference is at least N^m.

Consequently all m-letter subwords starting at indices 0,…,J are distinct as long as λ^J(x_0+C)<N^m. The ordinary factor-complexity function P(m) of any infinite surviving positive-integer branch sequence obeys
[
 P(m)\ge \max\left(0,\left\lceil \frac{m\ln N-\ln(x_0+C)}{\ln\lambda}\right\rceil\right).
]
In particular liminf P(m)/m ≥ ln N/ln λ = 116.1102986…. The same inequality holds on any tail, with its own starting height. This excludes Sturmian, eventually periodic, quasi-Sturmian, and every word with linear factor complexity smaller than that slope. It does not exclude all automatic or morphic words (some can have larger complexity), or arbitrary squarefree/high-complexity words. It strengthens the contiguous-repetition tariff to any two equal blocks in a sufficiently early linear-length observation window.

This is a genuine physical arithmetic obstruction distinct from the symbolic full shift. Its strength is limited: linear factor complexity is compatible with many nonperiodic sequences, and no positive infinite member or proof of its absence is supplied.

Three archive lenses: [paired threshold bank](https://github.com/eliottcassidy2000/math/commit/16c66594011ca06e4b59d3c11b9d93b116f8b1a7), [named residue width](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8), [separate composition windows](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The peer's exact reverse image and six-block minimum certificates supply the physical distinction, not a claim of general Turing completeness.

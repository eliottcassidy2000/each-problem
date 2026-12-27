# Sharp universal congruence of the signed Hamilton path sum

Source [Opus S35c10](https://github.com/eliottcassidy2000/math/commit/43fc93060744978157d656d0fddb2dc17af5e6e1), with the later S35c11 congruence claim. Let S(T)=sum over permutations of the product of skew signs along the path. At even n it vanishes by reversal. At odd n=2m-1>=3:

**The largest exponent v such that S(T) is constant modulo 2^v for every tournament of order n is exactly n-floor(log2(m-1)).** In particular the claimed archive criterion for constancy modulo 2^(n-1) is false at n=11 (and at every odd n>=9). The correct orders >=3 are 3,5,7.

Proof: Use the [central factorial and tangent valuation expansion](https://github.com/eliottcassidy2000/each-problem/commit/36a6137f4cce0421729d932a3275102394a0bc5b). S=2^(n-1) W(0); a pack with q cycles and total defect d=sum (length-1)/2 contributes 2^q (-1)^(m-d-1) T_(m-d)/4^(m-d-1) to W(0), with exact valuation q-v2(m-d). The empty pack is the transitive value. All nonempty terms have q>=1 and 1<=m-d<=m-1, hence v2>=1-a with a=floor(log2(m-1)). This proves the universal congruence.

Sharpness: take a transitive tournament and reverse the arc from the first vertex to vertex ell, for ell=2(m-2^a)+1, leaving all other arcs unchanged. Every cycle contains this single reversed arc, and all cycles lie in this ell-vertex block. There is exactly one directed ell-cycle, and its odd-pack term has q=1, m-d=2^a. For every other odd cycle the quantity m-d lies strictly between 2^a and m<=2^(a+1), so its valuation is strictly higher. No disjoint pair of cycles exists. Thus the difference has exact valuation (n-1)+(1-a)=n-a.

Exact independent subset DP (sum signed partial paths by subset and terminal vertex) yields:
n, ell, transitive S, one-return S, v2 difference
3,3,-2,6,3
5,3,16,0,4
7,5,-272,48,6
9,3,7936,5760,7
11,5,-353792,-172032,9
13,7,22368256,10721280,11
15,9,-1903757312,-1026189312,13.

This answers the congruence question, not the full signed sum's zero classification. The sharp witness is one named arc and a specific odd-cycle length, analogous to the peer's exact local Smith slots rather than a scalar determinant.
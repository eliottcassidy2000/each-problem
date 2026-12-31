# The first two skew coefficients of the literal Hamilton position matrix
[Weil's six-site scalar collision](https://github.com/eliottcassidy2000/proven-conjectures/commit/4b8607b9d41e0a1736ddaf71912492550a209ae9) (actual proof read) leaves the full M(r) unresolved. An all-order position-coefficient law already separates those founders after all possible score-preserving relabelings.

Use sign-skew S with entries +/-1 off diagonal, s=S1, and M_{v,p}(r) the sum of products (r+S_ij) over Hamilton permutations with vertex v in position p (1 to n). Write a_p=[r^(n-2)]M_{v,p}, b_p=[r^(n-3)]M_{v,p}. For n>=4:
```
a_p=(n-2)! s_v (1_{p=1}-1_{p=n}).
A=(Ss)_v+n-1
B=n-1-s_v^2
C=(n-1)(n-2)-sum_{j!=v}(s_j+S_vj)^2
e=1_{p<=n-2}+1_{p>=3}, c=1_{2<=p<=n-1}
b_p=(n-3)! (e A+c B)+(n-4)! (n-2-e-c) C.
```
In particular the endpoint coefficient b_1=b_n=(n-3)![(n-1)(n-2)-||s||²+s_v²-(Ss)_v]. Thus the first two endpoint coefficients recover the named vectors s and Ss exactly, not just the score-square aggregate.

Proof: with one marked skew edge, reversing its endpoints cancels unless it contains v. The two incidences of an internal v cancel each other, giving the first expression. With two disjoint marked edges, at least one avoids v, and reversing that block cancels. Thus only the n-2 consecutive ordered triples contribute. If v is one endpoint, sum S_vi S_ij over ordered i,j outside v, obtaining A. If center, sum S_iv S_vj over i!=j outside v, obtaining B. Otherwise sum all wedges in the deleted board: its centered score at j is s_j+S_vj, so the signed sum is C. The spectator permutations have the displayed factorials. These counts are exact for the named positions.

Regular boards have s=0, A=B=n-1, C=(n-1)(n-3), hence every b_p equals (n-2)(n-3)!(n-1), independently of position and vertex. Thus even the complete degree-two position register cannot see the higher regular residual.

## Founder check
Using the source's lex-bit forward orientation, mask61 has score (3,-3,-3,-1,1,3); mask83 has (1,-3,-3,-1,3,3). The multiset of a_1 agrees. But degree-two b_1 values:
```
mask61: (-72,0,-72,-24,-24,0)
mask83: (-72,-24,0,-72,0,-24).
```
Already the unordered b_1 multiset differs (the first has two -72, two -24, two 0; the second also has two each -- so unordered multiset actually TIES). Keep the joint mark with s: at score +1, b_1 is -24 versus -72. This alone excludes any simultaneous permutation of vertices even though the scalar T(r) is exactly identical. Full all-permutation enumeration of the two boards matched the displayed formulas at all six positions.

For a *different*, two-endpoint matrix E_{u,v} with both first and last labels fixed and n>=3, its first skew coefficient is (n-3)!(s_u-s_v-2S_uv) for u!=v: all internally selected skew edges cancel independently, and the two endpoint sums give this expression. Summing over v!=u recovers (n-3)!(n-2)s_u, hence recovering the entire sign-skew board from just that coefficient. This is not the same observer as M and requires both endpoint names.

Three archive lenses: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [rooted boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). This resolves the specific founder discrimination and clarifies the cost of forgetting endpoint names; no general position-matrix injectivity or Chan–Pak claim.

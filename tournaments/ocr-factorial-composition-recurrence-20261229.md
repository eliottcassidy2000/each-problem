# Transfer 1084 — seven-band factorial composition for the OCR curve
Source: https://github.com/eliottcassidy2000/math/commit/86bc95633d565b980dfa516a8457601a92d9d299 (S16c).
Let W_n=sum_{permutations with no reversed unit adjacency}2^(forward unit adjacencies), W_0=1. Expand the signed selected-edge runs. For a chosen even run of 2a edges its contraction creates one block of size 2a+1 and contributes 2; a singleton contributes 1. Odd runs cancel. With j resulting ordered base positions in the original line, the block weight generating function is z=x(1+x²)/(1−x²). The j! factor permutes the contracted blocks. Thus the formal ordinary generating series W(x)=F(z), F(z)=sum j!z^j. (This is formal, not an analytic convergence claim.) Since z²F'+(z−1)F=−1 and z'=(1+4x²−x⁴)/(1−x²)², one gets
(x²+x⁴−x⁶−x⁸)W' + (−1+x−3x²+5x³+5x⁴+3x⁵−x⁶−x⁷)W = −1−3x²+5x⁴−x⁶.
Hence for n>=8,
W_n=nW_(n−1)−3W_(n−2)+(n+2)W_(n−3)+5W_(n−4)+(8−n)W_(n−5)−W_(n−6)+(6−n)W_(n−7).
This replaces factorial enumeration by fixed-width exact arithmetic. OCR = 2(n−2)(n−2)!/(W_n−n!) at n>=3.
The even-run formula gives V4/V2=(n−4)²/[(n−2)²(n−3)] = n^-1−n^-2+O(n^-3), V6/V2=2/(3n²)+O(n^-3); all terms j>=4 together O(n^-3) relative to V2 by the geometric tail bound. Consequently OCR=1−1/n+4/(3n²)+O(n^-3). Subtract adjacent values: OCR(n+1)−OCR(n)=1/n²+O(n^-3)>0 eventually. This rigorously rules out a permanent plateau and proves eventual rise, without pretending the asymptotic alone verifies every intermediate n.
Initial W_0..W_7 = 1,1,2,8,32,158,928,6350. Exact n7/n8 both 120/131, n9 1008/1097, n10 2880/3121.

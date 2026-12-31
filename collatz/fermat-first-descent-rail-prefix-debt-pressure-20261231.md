# Rail entry before first descent forces a joint physical 7/4 debt and time barrier

31 December 2026. This is a necessary obstruction for a specified rail-entry proof strategy, not a disproof of Collatz or a bound on arbitrary first entries after descent. The first-entry condition is stronger than the [same-path height bound](https://github.com/eliottcassidy2000/each-problem/commit/8ada47c6a80a939d903806f271131ce40e75d9b3); it uses the physical comparison with the initial integer at *every* prefix. It also complements the [weighted inverse recurrence](https://github.com/eliottcassidy2000/each-problem/commit/891d2bb6d6674899dd72d5064574c398c7c22bca) and [17-layer calculation](https://github.com/eliottcassidy2000/each-problem/commit/7072ab8eef4949a1d5a7086b175dac8c084c4300).

## The theorem

Use shortcut T(x)=x/2 if x even, (3x+1)/2 if x odd. Fix any finite bank of positive seeds s_1,...,s_b, with rails s_i 2^e for e>=0. Let n<=X and suppose that some iterate x_t=T^t(n) is on one of these rails with x_j>=n for every j<t (rail entry at or before first strict descent). Let h_j count odd moves among the first j forward moves and D_j=7h_j−4j. Restrict t<=L and max_{0<=j<t} D_j<=B. For Q tending to infinity, X=Q^{O(1)}, the number of distinct starting residue classes mod Q with such a witness is bounded by

    O(10^5 + (log(X+1)+H+1) * (1317/1000)^H),
    H=min(L, floor(B/(4163/10000))+1).

Constants depend only on the fixed seed bank. The same result applies if a fixed initial parity prefix is required, because it restricts this witness set. The statement includes t=0 (already on a rail). No independently chosen prefix or endpoint is substituted for the physical path.

In particular if L<=2.51 log_2 Q+o(log Q), or B<=1.044 log_2 Q+o(log Q), there are o(Q) such classes. More precisely, positive-fraction coverage demands asymptotically

    L >= (2.521986756...−o(1)) log_2 Q,
    B >= (1.050428353...−o(1)) log_2 Q.

These limiting constants come from a certified finite pressure bank below; the smaller thresholds 2.51 and 1.044 are certified entirely by exact integer inequalities. The condition is essential. Many ordinary trajectories descend before hitting one of the fixed rails, and nothing here prevents that. The proof needs no unverified imported asymptotic inverse-tree theorem.

## 1. The physical barrier supplies a dense prefix

At n>=100000, the hypothesis x_j>=n for j<t gives, for any j<t,

    1 <= x_j/n = 3^{h_j} 2^{-j} product_{odd moves i<j}(1+1/(3x_i))
              <= (3+1/n)^{h_j} 2^{-j}.
    h_j >= alpha_n j,  alpha_n=log(2)/log(3+1/n).

Thus alpha_n>alpha_0=6309/10000 by the integer inequality
300001^6309 < 100000^6309 * 2^10000. In particular D_j >= (7alpha_0−4)j = 4163j/10000. At j=t−1 we obtain t<=1+B/(7alpha_0−4) and h_t>=alpha_0(t−1). This is a constraint on the same path whose inverse word is counted. The very last move, if it descends, need not be odd; the t−1 loss accounts for that. Starts n<100000 contribute at most 99999 distinct residues.

## 2. Reverse pressure, with the opposite tilt

At u=3/2 weight odd inverse moves by u and even inverse moves by 1. For target y the exact admissible inverse bank satisfies

    f_0(y)=1,
    f_{j+1}(y)=f_j(2y)+[y=2 mod 3] u f_j((2y−1)/3).

It depends only on y mod 3^j; the maximum F_j is submultiplicative by concatenating inverse words and bounding the weight of any remaining subword by F_k. With M=1084897490, exhaustive scaled integer recurrence on 3^17=129140163 residue classes gives 2^17 F_17=M. Hence f_t(y)<=C beta^t, beta=(M/2^17)^(1/17). For qualifying words h_t>=alpha_0(t−1), their count is at most

    u^(alpha_0) C (beta/u^alpha_0)^t.

No free, independent parity word count was used. Set R_0=beta/u^alpha_0. Then 1<R_0<1317/1000, as verified by the exact certificate below. Each rail endpoint at time t<=H satisfies y+1<=(3/2)^H(X+1). Across the fixed seed bank there are O(log(X+1)+H+1) endpoints. Sum the inverse count over all actual lengths t<=H, including zero, rather than assuming padding preserves the first-descent condition. The geometric sum gives the claimed bound.

For the more precise limiting constants, discard n<Q^epsilon, for any fixed 0<epsilon<1, at cost only o(Q) starting classes; on the remainder alpha_n>=log(2)/log(3+Q^{-epsilon})=alpha−o(1), alpha=log_3 2. The same proof therefore bounds the remainder by polylog(Q)*(R+o(1))^min(L,1+B/(7alpha−4−o(1))) whenever the smaller of the time and debt budgets is O(log Q), where R=beta/(3/2)^alpha=1.3163223122846475... . Positive-fraction coverage implies both lower bounds (and they are automatically true for superlogarithmic budgets). Numerically 1/log_2 R=2.521986756137422..., (7alpha−4)/log_2 R=1.0504283533721517... .

## 3. Exact verification

The following integer recurrence enumerates the full bank, unlike an average over freely sampled inverse branches. The allocation at step 17 fits 3^17 uint32_t values, with previous array released on swap.

```cpp
#include <vector>
#include <cstdint>
#include <cassert>
#include <algorithm>
int main(){
 std::vector<uint32_t>a(1,1);
 uint64_t M=1;
 for(int t=1;t<=17;t++){
   size_t n=a.size();
   std::vector<uint32_t>b(3*n);
   M=0;
   for(size_t y=0;y<3*n;y++){
     uint64_t v=2ull*a[(2*y)%n];
     if(y%3==2)v+=3ull*a[((2*y-1)/3)%n];
     assert(v<=UINT32_MAX);
     b[y]=v; M=std::max(M,v);
   }
   a.swap(b);
 }
 assert(M==1084897490ull);
}
```

All weights are positive and the maximum is nondecreasing, so the reported final maximum below 2^32 also checks safe storage in all earlier layers (the recurrence was run with 64-bit operations and 32-bit storage).

```js
let M=1084897490n;
if(!(300001n**6309n < 100000n**6309n*2n**10000n)) throw Error("prefix density");
if(!(M**10000n*2n**(17n*6309n)*1000n**170000n < 2n**170000n*3n**(17n*6309n)*1317n**170000n)) throw Error("pressure");
if(!(1317n**251n < 2n**100n*1000n**251n)) throw Error("time boundary");
// 2.51*(7*0.6309−4) = 1.044913 exactly.
```

The physical prefix inequality was also checked at 348,804 actual prefixes of the 100,001 starts from 100000 through 200000, stopping at first strict descent or 500 steps. All had passed the test; every start retreated in that finite run. These checks are regression tests, not the proof of the inequality.

## 4. Structural interpretation

- [Collatz-27 ternary inverse circle and folded Pythagorean factor circle](https://github.com/eliottcassidy2000/math/commit/a579ec3cc517e62d9434e9a25160ad2f9de0dbdf) transports a marked phase while distinguishing actual parity descent.
- [Pollock taller-center envelope](https://github.com/eliottcassidy2000/math/commit/945edceb0242d9b363fe5ba27d2b7a56fea62cf6) keeps one chosen center for a entire slice; here all prefixes share the physical initial n.
- [Zero-Regiment actual handoff audit](https://github.com/eliottcassidy2000/math/commit/9b8ae3c02308cbbb63856099c1d7bcbafb9ff9a9) distinguishes a genuine 3-to-5 drift threshold from a proof of universal descent. Here 7/4 means a linear debt marker, not a substitute for the product of actual integer factors.

The hyperbolic/tree connection is exact at the level of marked admissible paths and multiplicative weights: the reverse parent map generates a rooted path tree, but a ray whose prefix remains above its physical root is in a **different weighted sublanguage**. Its pressure after the high-odd charge is strictly smaller than the unweighted bank. A topological contraction to the root or abstract Banach metric alone cannot certify that all positive-integer trajectories lie in the chosen reachable component. The theorem narrows a proof strategy that tries to cover residues by reaching fixed rails without an earlier verified descent. It does not forbid using earlier descent to induct, which is the natural route for Collatz.

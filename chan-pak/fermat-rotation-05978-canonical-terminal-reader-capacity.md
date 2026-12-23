# S5978 — Canonical terminal runs slash the fixed-reader capacity bound

**Status:** proved for the two archived variable binary reader alphabets, not general Chan–Pak; rotation pass 43, base 1276. [PROOF](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/variable_reader_coverage_20261116/PROOF.md), [FIVE](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/variable_reader_coverage_20261116/FIVE.md), [LIMITS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/variable_reader_coverage_20261116/LIMITS.md). The source upper bound on reachable counts <=X was .173X. We tighten it to **.063X+O(log X)** without any collision hypotheses, and derive exact log-periodic canonical presentation laws.

After synchronization state (Z,g,I), the actual append word consists of n address bits followed by t>=1 near-sinks (zeros). Source:
```
H=I+Z(2^t D-rev_n(b))+g(2^t b-J(b)), D=2^n, 0<=J<=b.
```
Canonicalize by taking t to be the *entire* trailing zero run. Then either the word has no 1, or n>=1 and b is odd. This is not a change in tournament or seed, just an exact removal of redundant decompositions of the same append word. For b odd, r=rev_n(b) runs bijectively through the interval [D/2,D-1], so H>=I+Z(2^t D-r). This additional physical bit constraint is the key.

Let Y=(X-I)/Z and fix t. Put L_t=2^t-1. For the largest dyadic D with n>=1 and L_t D<=Y, the number of contributing smaller dyadic words is at most D/2-1 (sum of D'/2 over n'=1..n-1). At scale D the number satisfying the lower bound is at most min(D/2, floor(Y-L_t D)), ignoring any additional g-cost. Thus total for this t is at most
```
D/2 + min(D/2,Y-L_t D) <= Y/(2^t-1/2).
```
Indeed if Y<=(L_t+1/2)D, the left side is Y-(L_t-1/2)D and the inequality follows by substituting D>=Y/(L_t+1/2); otherwise the left side is D<=Y/(L_t+1/2). If no such D, count zero. Programs with no 1 contribute O(log X) across t, because H=I+Z2^t.

Summing over t>=1, the series S=sum 1/(2^t-1/2) is less than 1.214 (first ten terms <1.212414, and the tail bounded by 2^-10/(1-2^-12)<.000977). Consequently per seed the number of canonical presentations is <=S(X-I)/Z + O(log X). Distinct counts cannot exceed presentations. For three seed intercepts Z=82 and five intercepts Z=334, the combined bound is
```
(3/82+5/334)*1.214 X+O(log X) < .063 X + O(log X).
```
Thus at most about 12.6% of odd integers are covered by this entire physical architecture, not 34.6% from the earlier estimate. This counts every program length and all terminal near-sink lengths. It does not cap richer seed banks.

## Exact macroscopic program law
For fixed t, write x=b/D, y=rev_n(b)/D. With b odd, the uniform pair (x,y) on canonical addresses converges to independent uniforms U in [0,1], V in [1/2,1]: after fixing last bit1, use disjoint prefix and reversed suffix grids and refine their lengths. The source product estimate J(b)=b rev(b)/D+O(n) gives
(H-I)/D=(Z+g x)(2^t-y)+O(gn/D).
Hence the limiting fraction F_t(z) of length-n canonical programs below normalized threshold z is
```
F_t(z)=(2/g) integral_(Z)^(Z+g) clamp(z/u-(2^t-1),0,1/2) du.
```
This continuous integral is elementary via logarithms. For x in [1,2), as k→∞ the number C_I(2^k x) of canonical presentations of one fixed seed through target 2^k x obeys
```
C_I(2^k x)/(2^k x) → (1/(2x)) sum_(t>=1) sum_(j in Z) 2^j F_t(x/2^j).
```
For fixed t,j this follows by setting n=k+j and using the continuous CDF; the factor 1/2 counts odd b. The j>large terms vanish by the lower bound, j→-∞ has a geometric tail uniformly for finite t. The t-tail is uniformly summable by the preceding presentation bound, and the all-zero contribution is negligible. Thus dominated truncation proves the limit. It is a scale-dependent PROGRAM count, not a limit for distinct Hamilton values or proof of uniform target coverage.

Replay: 65,520 canonical (b,t) evaluations for both (82,9) and (334,15), n<=12,1<=t<=8, actual J checked against lower bound and cumulative zero-intercept capacity. No violations. Archive hooks: the 3-reader synchronization state (82,9), five-reader discovery using the old rooted path even-parity cut, and reversed-address cross-term J. [Hardy S226](https://github.com/eliottcassidy2000/each-problem/commit/9539109c5d5a047968b02cc2a2d26673fa16156e) similarly distinguishes an entire language from its scalar quotient; here one extra physical terminal mark eliminates redundant programs before pricing the density. The exact target problem now requires another architecture rather than merely longer binary words.

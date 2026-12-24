# One exceptional coordinate: closed anisotropic repair staircase at large multiplicity

Transfer 277 from [the coordinate cube anisotropy threshold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_coordinate_cube_anisotropy_threshold/README.md). Use the archive's support-invariant optimal repair reduction. There are n repeated factors R and one exceptional factor b, all positive integers. Set L=n(b+1)+b. For R>n(L+1), the exact gain over the last-parity bank is

    G(R,b,n) = Σ_{k=b+1,...,n; k≡n mod2} [(k-b) C(n,k) R^k − (k-1) C(n,k-1) R^(k-1)].

Empty sum is zero. Unlike the one-flip witness, this yields the entire hierarchy of optimal large-R seams. For b=n−1 it is R^(n−1)(R−n(n−1)); for b=1 the staircase can contain ~n/2 rungs. The threshold provided here is sufficient, not sharp.

## Proof
Use the exact two-bank ladder of the archive. Support symmetrization across equal factors is legitimate by the parity gauge submodular minimum-cut formulation: take the lattice union of all permuted minimizers in gauge coordinates. At layer k let u_k and v_k be bits without/with the exceptional coordinate. Write D(x,y)=1[x=0,y=1]. Objective is Σ C(n,k) R^k c_k, with c_0=bD(u0,v0), and for k>=1

  c_k = k D(u_(k-1),u_k) + bk D(v_(k-1),v_k) + b D(u_k,v_k).

Every c_k is integer in [0,L]. Since C(n,j)/C(n,k)<=n^(k-j) for j<k, the absolute lower-coefficient advantage of any competing word is strictly less than C(n,k)R^k whenever L*n/(R−n)<1. Therefore maximizing the numeric objective is equivalent to maximizing the c-vector lexicographically from n down to zero, under the stated R threshold.

When state k is free and k>=1, the best possible c_k over its predecessor for states 00,10,01,11 (bits written u,v) is 0,k,b(k+1),(b+1)k respectively. The best is 11 for k>b, and 01 for k<b. State 11 forces predecessor 00 for optimality; then c_(k-1)=0 and state k-2 is free. State 01 forces predecessor v=0 but leaves its u free. At k=b the two states tie, and 01 is at least as good lexicographically: its permissible predecessors include 00 (the only one with 11), and it can select predecessor 10, yielding positive c_(k-1) if k>=2; for k=1 both give c0=0. Once 01 is selected, alternate 10 (maximizes c at next layer subject v=0 and forces predecessor u=0) and 01 (maximizes c at next layer subject u=0 and forces predecessor v=0). At k=0 the appropriate allowable state reaches the best c0. This gives a top suffix of alternating 11,00 in descending order at k≡n mod2,k>b, followed by the old 01,10 pattern. If b>=n the whole last-parity bank is optimal. Ties at the bottom or at k=1 need not be unique; the stated pattern is one lex optimum.

On each such suffix pair k,k−1, flip *only* the lower bank bits compared with last parity; the upper bits remain unchanged. Earn k C(n,k)R^k on the lower incoming edge bank, lose b C(n,k)R^k on its vertical bank, and lose (k−1) C(n,k−1)R^(k−1) on the original lower edge entering k−1. Since suffix pairs are contiguous up to the top, these deleted good edge banks are exactly the distinct lost ones (no extra boundary at the top). Summing proves the formula.

## Replay
644 exact arbitrary-precision four-state ladder optimizations, n=2..24, b=1..n+1, R=n(L+1)+1 and +7. All matched; smaller thresholds need separate analysis.
```js
function C(n,k){let x=1n;for(let i=1;i<=k;i++)x=x*BigInt(n-i+1)/BigInt(i);return x}
function dp(n,A,B){let D=(x,y)=>x===0&&y===1?1n:0n;let vals=Array.from({length:4},(_,s)=>B*D(s&1,s>>1)),good=0n;
 let g=k=>((k-n-1)%2===0?1:0)+2*((k-n)%2===0?1:0);
 for(let k=0;k<=n;k++){let R=C(n,k)*A**BigInt(k)*B;good+=R*D(g(k)&1,g(k)>>1);if(k===n)break;let H=BigInt(n-k)*C(n,k)*A**BigInt(k+1);good+=H*(D(g(k)&1,g(k+1)&1)+B*D(g(k)>>1,g(k+1)>>1));let R1=C(n,k+1)*A**BigInt(k+1)*B;
 vals=Array.from({length:4},(_,t)=>{let best=-1n;for(let s=0;s<4;s++){let v=vals[s]+H*(D(s&1,t&1)+B*D(s>>1,t>>1))+R1*D(t&1,t>>1);if(v>best)best=v}return best})}
 return vals.reduce((a,b)=>a>b?a:b)-good}
let checks=0;
for(let n=2;n<=24;n++)for(let b=1;b<=n+1;b++){let B=BigInt(b),L=n*(b+1)+b;for(let R of [BigInt(n*(L+1)+1),BigInt(n*(L+1)+7)]){let expected=0n;for(let k=n;k>b;k-=2)expected+=BigInt(k-b)*C(n,k)*R**BigInt(k)-BigInt(k-1)*C(n,k-1)*R**BigInt(k-1);if(dp(n,R,B)!==expected)throw Error("gain");checks++}}
console.log(checks);
```

## Fresh archive lenses
- [kind-pasteur:2026-03-22:S20bb](https://github.com/eliottcassidy2000/math/commit/fe2b9b250bb45008c7d9d2570e4f202f08493d8d): kind-pasteur-2026-03-22-S20bb: overnight -- a-fibers, score code d=3, palindromic, contiguous=prefix
- [kps:2026-06-18:S8](https://github.com/eliottcassidy2000/math/commit/7e7c48cc4e0661e07592356ea70b60e4d1f8000c): kps-2026-06-18-S8: LRC(14) route-validity — local monotone descent for 'consec extremal' is DEAD (gap-contraction increases EWLB 164/386 & S_1 173/431; stranger-pull-in non-monotone, resonance dips at w≡0 mod7); consec is global min on EWLB/S_1/μ_{1/7}/meas(S7) but no monotone descent (extends THM-536 'irreducibly aggregate'). Redirect (HYP-2608): live route = non-monotone wide-spread bound (large-spread EWLB≈0.78≫consec 0.692, Weyl/decoupling) + bounded-spread finite check (done). Reflection + HYP-2608 + T857 + 2 exact engines; checkpointed mid-session
- [opus:2026-07-09:S192](https://github.com/eliottcassidy2000/math/commit/f8daf884e2862fd56fea4ec239b000af5db4f05c): opus-2026-07-09-S192: FORMALIZE momentLP_from_coeffs (LRCMomentLP.lean, kernel-pure, root-wired) -- feasible degree-d poly coeffs => Sum c_i integral(W^i) <= mu(GOOD), combining the S191 core with integral linearity; completes the abstract moment route, reducing the per-k D3 bar to (a) native_decide rational moment bound + (b) the Farey moment identity (sole concrete-W residual). Deep-considered the fleet: Farey identity = secondary route (floor Lean-proved diam<=75 via roof; frontier = realization hpartA); session log
The parameterized hypergeometric fibers are a binomial-weight counterpart of the ladder strata; local gap contraction failing in the LRC route warns against presuming the last-parity bank globally optimal; the moment-LP coefficient realization separates a finite positive certificate from an arithmetic claim. Gauss's [prime-marked factor profile](https://github.com/eliottcassidy2000/each-problem/commit/bae109ab41089200ca24c2560f1c95a839fb29ff) is an exact integer evaluation that separates unknown coefficients; here a sufficiently large R makes the evaluation preserve lex ordering even when different profiles have mixed signs. No implication for CRT cycle repair or π digit exclusions.

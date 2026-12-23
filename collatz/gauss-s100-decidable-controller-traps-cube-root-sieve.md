# S100: decidable global auxiliary-controller traps and the sharp cube-root sieve

**Proved for the ternary queue controller of S100 whenever Δ=2^(r+2)−b³>0.** Not the native Collatz convergence problem. [S100](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session100_selective_collatz_targets_20261029/README.md) and its [finite-guard theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session100_selective_collatz_targets_20261029/controllers/RETURN_CONTROLLER_TRAP.md) use odd b≥3, valuation a=v₂(bn+1), queue increment +2 when r|a, −1 otherwise; stop at Q=0. The source proves infinite active runs visit the finite exceptional set E infinitely, with H=[b²+(b+2)2^r]/Δ and E={positive odd n≤H:r|a}. We strengthen that sufficient guard into a terminating global decision for the specified controller.

## The sharp arithmetic sieve

Put P=2^r. If E nonempty, then for its member n, P≤bn+1, so H≥(P−1)/b. Substituting H gives Δ(P−1)≤b³+b(b+2)P. Since b³+Δ=4P, this reduces **exactly** to
[
0<\Delta\le b^2+2b+4.
]
For b≥3, b²+2b+4 < (b+1)³−b³. Thus b must be precisely the odd integer floor((2^(r+2))^(1/3)), and the cube root must be nonintegral. For each r there is at most one candidate b. In particular r+2 divisible by3 gives no candidate at all. Also if r is even one above the least r_0 satisfying 2^(r_0+2)>b³, Δ>b³>b²+2b+4, impossible. Thus **every larger branching valuation modulus r>r_0 terminates, for every odd b≥3 and initial Q≥1**, by the inherited finite guard.

To determine E for the one candidate, solve (n\equiv-b^{-1}\pmod P) and enumerate these odd n only until nΔ>b²+(b+2)P, checking the full valuation divisible by r. No scanning of unrelated b or n is needed.

Exact integer replay r=3..120 finds just three candidates with at least one n in the coarse P-multiple branch cylinder and height guard:
```
r     b      floor H     candidate n (actual valuation)
3     3      9           5 (4)
5     5      83          19 (5), 51 (8), 83 (5)
26    645    437122      416179 (28)
```
After exact valuation restriction, only b=r=5 retains E, namely {19,83}. This is a finite range of parameter r, not an assertion of uniqueness over all r.

## Universal finite decision for each (b,r) with Δ>0

Use source shift h=1/(b−2) and potential P_Q(n)=(n+h)(b/2)^Q. Leaf steps do not increase it. On branches outside E the source supplies a computable uniform contraction ρ<1, evaluated at the first odd integer n>H with a=r, even if that point doesn't realize the branch. Let M=max(1, all actual branch-potential ratios on E). This is a finite rational number.

Any infinite active run visits E infinitely (inherited); a native state n∈E repeats by pigeonhole, so the native orbit is eventually periodic. If the queue cycle has negative total increment it must eventually stop, so its increment is nonnegative. Conversely, a native cycle with nonnegative total queue increment admits a rotation of its increment word starting at a minimum prefix sum; initializing Q=1 there survives the whole cycle and all repeats.

Now consider such a least-period native cycle. It is simple (no repeated state within one period), so it has at most |E| exceptional branches. Its product of potential ratios is (b/2)^δ≥1 with δ the total queue increment. If t is its number of outside-E branches, that product is at most M^{|E|}ρ^t. Choose finite integer T by exact rational multiplication until M^{|E|}ρ^{T+1}<1. Therefore t≤T. Total branches k≤|E|+T, and by nonnegative queue increment its native period J≤3k. Every such cycle must meet E. Consequently **iterate the native orbit of every n∈E for at most 3(|E|+T) steps and test return to n with δ≥0.** This detects every globally infinite active trap, independent of the initial source or queue. If none exists, every positive odd source and every finite positive initial queue completes its auxiliary return. If one exists, a Q=1 start phase is explicitly obtained as above.

For each individual start, an even simpler terminating diagnostic runs until queue completion or the first repeated native n. A repeated native n proves periodicity of the subsequent valuation word, and the observed queue drift decides whether future iterations must stop. The diagnostic is guaranteed to halt: an infinite active path otherwise would revisit finite E infinitely without a repeat, impossible. This is an exact decidability result for this specific auxiliary controller and parameter regime; it does not decide the native orbit's descent to 1.

## Reproduction (exact BigInt candidate sieve)
```js
function v2(x){let a=0;while(!(x&1n)){x>>=1n;a++}return a}
function cbrt(n){let lo=0n,hi=1n;while(hi**3n<=n)hi*=2n;while(hi-lo>1n){let m=(hi+lo)/2n;if(m**3n<=n)lo=m;else hi=m}return lo}
function inv(a,m){let [r,s,t,u]=[m,a,0n,1n];while(s){let q=r/s;[r,s]=[s,r-q*s];[t,u]=[u,t-q*u]}return (t%m+m)%m}
for(let r=3;r<=120;r++){
 let P=1n<<BigInt(r),b=cbrt(4n*P);
 if(b**3n===4n*P||!(b&1n)||b<3n)continue;
 let Hn=b*b+(b+2n)*P,Hd=4n*P-b**3n;
 if(Hd>b*b+2n*b+4n)continue;
 let C=[],E=[];
 for(let n=(P-inv(b,P))%P;n*Hd<=Hn;n+=P){
  let a=v2(b*n+1n);C.push([String(n),a]);if(a%r===0)E.push(String(n))
 }
 if(C.length)console.log({r,b:String(b),C,E})
}
```

This sharpens the archive's finite guard into a full finite-search compiler, while preserving the native arithmetic-predicate sidecar. Like [Shannon's all-positive larger-multiplier cycle basin exclusion](https://github.com/eliottcassidy2000/each-problem/commit/b2ec34ead2c6a5ee7e7f8321b450cfe29cdc1a1a), the actual cycle/source is retained. The integer-source descent claim is STILL open; reset concatenation is a separate infinite obligation.

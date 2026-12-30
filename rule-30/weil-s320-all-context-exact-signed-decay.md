# All Rule 30 context pairs have the same exponential separation rate and asymptotically balanced signs

Transfer 733, source S320 index5380. December 30 2026. AI-assisted finite exact proof. Extends [archived spatial context theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/RULE30_CONTEXT.md) from one particular pair (01,10) to all distinct nonempty context classes. No claim about the temporal center-column prize.

Let inverse boundary generators be g0=(0,2,3,3), g1=(2,0,1,1), acting on the four binary boundary states. For an ordered context-distinct pair u,v of nonempty words, define A_m^+,A_m^- to be counts of suffixes of length m for which tr(M_u M_s)-tr(M_v M_s) is strictly positive or negative, and A_m=A_m^++A_m^-. The three ordinary generating functions each have denominator dividing
```
Q(z)=(1-z-2z^3)(1-z)(1-z^3).
```
Their numerators on this common denominator have degree at most eight, every numerator is strictly positive at the positive root z0 of 1-z-2z^3=0, and the positive and negative numerators have the same value there. In particular uniformly over the 231 unordered context-distinct pairs,
```
A_m^+ ~ A_m^- ~ c_uv rho^m,  c_uv>0,
rho=1/z0=1.695620769... .
```
There are exactly 24 distinct leading amplitudes for total A_m. The sign imbalance is eventually linear plus periodic modulation of period three, not exponentially large. In the deterministic class enumeration below, A_(m+3)^+ - A_(m+3)^- -(A_m^+-A_m^-) has values 0 (156 pairs), +1 (36), -1 (36), +3 (2), -3 (1), eventually. Reversing the orientation of a pair reverses its increment, so only the absolute-value histogram is invariant under pair reordering. Random uniform probes have separation probability of order (rho/2)^m, and conditional on detecting a difference the two signs tend to equal probability.

## Exact finite proof

Close the monoid on the right starting with identity and generators in the displayed order. Consider rows of traces tr(A B) as B runs over the monoid. Their 23 distinct classes include the identity class and 22 nonempty classes (nonempty monoid products never attain the rank-four identity). Let T be the 41-state right multiplication transition, with both outgoing letters included, and let f_{uv} be any of the three indicator vectors of positive, negative or nonzero trace discrepancy. The sequence is e_id^T T^m f. To certify the claimed denominator Q it suffices to test the coefficient of Q times the series for m=9,...,49 inclusive: the residual from m=9 onward is itself a scalar read of powers of T, so Cayley-Hamilton in dimension 41 forces all later residuals zero. The degree-eight numerator is determined by m=0,...,8.

Check positivity at z0 by exact interval arithmetic on [589/1000,590/1000], where the cubic has opposite signs (numerators 2327062 and -758000 on denominator 10^9). For all 693 numerators the crude lower bound on this interval is positive; the smallest bound is 100759329883085918058000 / 1000^8. Check that P_pos-P_neg is divisible by 1-z-2z^3: reduce polynomials modulo 2z^3=1-z exactly. It follows that their difference has denominator dividing (1-z)(1-z^3). Consequently its third difference step is eventually constant, and its eventual integer increment is read at sufficiently large m directly from the certified series. Reducing the 231 total numerators by the same cubic gives 24 distinct remainders; irreducibility over Q (rational-root test) ensures distinct values at z0.

The cubic's other two roots are nonreal: its derivative is strictly negative on the real axis. Their modulus is sqrt(1/(2z0))>z0 (by product and z0<1). All other poles of Q are on the unit circle. Thus the positive root is strictly dominant and simple, positivity proves the nonzero leading amplitude, and cancellation of the cubic in the sign difference proves the asymptotic balance. Exact slope histogram can be read from the numerator difference quotient evaluated at 1: multiplying the signed difference series by 1-z^3 leaves P_diff/(f(1-z)); the eventual coefficient is that quotient at 1 after removing the f factor.

## Standalone replay (JavaScript, exact integers)

```js
const gen=[[0,2,3,3],[2,0,1,1]], comp=(a,b)=>b.map(x=>a[x]),tr=a=>a.filter((x,i)=>x===i).length;
let m=[[0,1,2,3]],ids=new Map([[m[0].join(""),0]]),T=[];
for(let i=0;i<m.length;i++)T[i]=gen.map(g=>{let a=comp(m[i],g),k=a.join("");if(!ids.has(k)){ids.set(k,m.length);m.push(a)}return ids.get(k)});
let cls=[],ci=new Set;
for(let i=0;i<m.length;i++){let k=m.map(b=>tr(comp(m[i],b))).join("");if(!ci.has(k)){ci.add(k);cls.push(i)}}
if(m.length!==41||cls.length!==23)throw Error("monoid");
let pairs=[];for(let i=1;i<cls.length;i++)for(let j=i+1;j<cls.length;j++)pairs.push({i,j,s:[[],[],[]]});
let dp=m.map(()=>0n);dp[0]=1n;
for(let n=0;n<80;n++){
 for(const p of pairs){let plus=0n,minus=0n;for(let k=0;k<m.length;k++){let a=tr(comp(m[cls[p.i]],m[k]))-tr(comp(m[cls[p.j]],m[k]));if(a>0)plus+=dp[k];if(a<0)minus+=dp[k]}p.s[0].push(plus+minus);p.s[1].push(plus);p.s[2].push(minus)}
 let nxt=dp.map(()=>0n);for(let i=0;i<T.length;i++)for(let j of T[i])nxt[j]+=dp[i];dp=nxt;
}
const Q=[1n,-2n,1n,-3n,4n,-1n,2n,-2n];
function rem(a){ // 2^6 times the rational remainder, over a common integer denominator
 a=a.map(x=>64n*x);
 for(let i=a.length-1;i>=3;i--){if(a[i]%2n)throw Error("denom");let k=-a[i]/2n;a[i]=0n;a[i-2]+=k;a[i-3]-=k}
 return a.slice(0,3)
}
let amps=new Set,hist={},minimum=null;
for(let p of pairs){
 let N=p.s.map(s=>s.map((_,i)=>Q.reduce((a,q,j)=>a+(j<=i?q*s[i-j]:0n),0n)));
 for(let a of N){if(a.slice(9).some(x=>x!==0n))throw Error("annihilator");
 let lo=a.slice(0,9).reduce((v,c,i)=>v+c*(c>=0?589n:590n)**BigInt(i)*1000n**BigInt(8-i),0n);
 if(lo<=0n)throw Error("positivity");if(minimum===null||lo<minimum)minimum=lo}
 if(rem(N[1].slice(0,9).map((v,i)=>v-N[2][i])).some(x=>x!==0n))throw Error("imbalance");
 amps.add(rem(N[0].slice(0,9)).join(","));
 let d=p.s[1][79]-p.s[2][79]-p.s[1][76]+p.s[2][76];hist[d]=(hist[d]??0)+1;
}
if(amps.size!==24||minimum!==100759329883085918058000n||hist[0]!==156||hist[1]!==36||hist[-1]!==36||hist[3]!==2||hist[-3]!==1)throw Error("census");
```

Three archive lenses: [F1 labelled quadratic jet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/F1_WEDGE_JET.md) distinguishes low-degree universal reads from orientation information; [hereditary squarefree slot cumulants](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/HEREDITARY_SLOTS.md) uses a whole labelled table to recover the primitive channels; [signed tournament contexts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session320_second_moments_and_native_contexts_20261113/SIGNED_TOURNAMENT_CONTEXTS.md) gives native positive/negative/zero comparisons but no equal-depth uniform sign law. The [peer's compensated heptagon forest](https://github.com/eliottcassidy2000/each-problem/commit/8da2d0044b1c63a454ae773b844e4fc057cea278) shares the need to track all named local residues before aggregating weights; here the finite transfer yields an exact decay rate rather than a restricted endpoint cost. Spatial periodic predecessor contexts are not the temporal center-column process.

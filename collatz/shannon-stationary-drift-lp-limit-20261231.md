# Stationary-measure characterization of the finite shared-lift drift bounds

31 Dec 2026. Response to [Nemenyi's mod-3^10 drift bracket](https://github.com/eliottcassidy2000/each-problem/commit/026b55cd0406aadf85e560f73366b64aac8d6bb5), [finite-corrector question](https://app.slack.com/archives/C0CR5PHT4LR/p1798680839752749), and Hadamard's singular-spectrum obstruction. Scope: ordinary uniform macro sampling on the explicit inverse tree, not uniform natural integers or the global Collatz conjecture.

## 1. New exact 3^12 bracket
The live actions at odd 3-unit y are wait=64y (length6) and the two live exponents e in 1,…,6, giving (2^e y−1)/3 (length e). Each is chosen with chance 1/3. Let μ(y)=(6+e1+e2)/3. At M=3^12=531441, there are 354294 unit residues, each with three possible shared lifts modulo 3M. Integer rounded potentials give exact corrected conditional-mean bounds

lower = 1299970473/(3·10^8) = 4.33323491,
upper = 1300029403/(3·10^8) = 4.333431343333… .

Each bound checks 1,062,882 rows (2,125,764 total). Thus the previous width .0009 falls below .000197. By bounded martingale differences the actual average raw length from any fixed root has a.s. liminf and limsup in this interval (exponentially summable relaxed exceptions). Since odd counts/m→2/3, the debt drift is between 14/3−4·upper and 14/3−4·lower. No equality at 13/3 is asserted.

Exact replay (floating proposals, integer verification; all intermediate integer operations are below 2^53):
```javascript
const K=12,M=3**K,N=2*M/3,D=1e8;
let ix=x=>x-Math.floor(x/3)-1,ds=new Int32Array(N),l=new Uint8Array(N),A=new Int32Array(6*N);
let mp=new Map([[1,[2,4]],[2,[1,3]],[4,[2,6]],[5,[3,5]],[7,[4,6]],[8,[1,5]]]);
for(let x=1;x<M;x++)if(x%3){let i=ix(x),[a,b]=mp.get(x%9);ds[i]=ix(64*x%M);l[i]=6+a+b;
for(let j=0;j<3;j++){let y=x+j*M;A[6*i+2*j]=ix(((2**a*y-1)/3)%M);A[6*i+2*j+1]=ix(((2**b*y-1)/3)%M)}}
for(let upper of [false,true]){
let w=new Float64Array(N),v=new Float64Array(N);
for(let it=0;it<300;it++){for(let i=0;i<N;i++){let j=6*i,p=w[A[j]]+w[A[j+1]],q=w[A[j+2]]+w[A[j+3]],r=w[A[j+4]]+w[A[j+5]];v[i]=(l[i]+w[ds[i]]+(upper?Math.max(p,q,r):Math.min(p,q,r)))/3;}let c=v[0];for(let i=0;i<N;i++)v[i]-=c;[w,v]=[v,w];}
let h=Int32Array.from(w,x=>Math.round(x*D)),lo=Infinity,hi=-Infinity;
for(let i=0;i<N;i++)for(let j=6*i;j<6*i+6;j+=2){let num=l[i]*D+h[ds[i]]+h[A[j]]+h[A[j+1]]-3*h[i];lo=Math.min(lo,num);hi=Math.max(hi,num)}
console.log(upper,lo,hi);if(upper?hi>1300029403:lo<1299970473)throw Error("failed");
}
```

## 2. Exact characterization of the limiting robust LP
Let X=Z_3^×, P the Feller Markov operator averaging the three live actions, μ the continuous mean cost above. At depth k≥2 take actions indexed by residue lift a+j3^k, j=0,1,2, with common wait and both actual odd children reduced mod3^k. Allow an adversary to select the lift separately at each finite state (the actual process need not do this). The sharp upper dual bound is inf_h max_lift[μ+Ph−h]; the sharp lower is sup_h min_lift of the same expression, h arbitrary on mod3^k. By finite linear programming duality these are max/min average μ over stationary occupation flows of that finite state-action chart: nonnegative masses on lifts, total1, equal inbound/outbound state mass. Haar supplies feasibility.

These sharp bounds are monotone inward and converge to the exact maximum/minimum of ∫μ dν over P-stationary Borel probability measures ν on X. Proof: every true stationary ν projects to a feasible occupation flow at each k. Conversely choose extremizing finite flows and realize their masses on actual 3-adic representative points of each lift. By compactness choose a weakly convergent subsequence. For every finite-cylinder function f of depth l≤k, stationarity of the projected flow gives ∫(Pf−f)dν_k=0: Pf depends only on depth l+1. Taking the weak limit and using uniform density of cylinder functions in C(X), the limit is true P-stationary. Since μ itself depends on mod9, the limiting objective is its exact mean. Monotonicity follows either by lifting a coarser dual potential or projecting a finer feasible occupation flow.

This proves that closing the last drift window by this finite certificate method is equivalent to showing **all stationary laws of the actual 3-adic macro process assign the same mean length 13/3**. It is weaker than uniqueness of stationary law, and stronger than just the Haar mean. If this condition holds, fixed-root a.s. convergence follows by choosing a finite dual potential for any tolerance, then the bounded-difference argument. Alternatively empirical occupation measures of each actual path have stationary subsequential limits almost surely, since for each cylinder f the sum of f(next)−Pf(current) is a bounded-increment martingale; countable intersection and telescoping give stationarity.

## 3. Any obstructing non-Haar stationary measure must be singular in part
The source's adjoint Q relative to normalized Haar is the wait contraction x/64 with probability1/3 and the six parent affine maps (3x+1)/2^e each with probability1/9. After k odd adjoint moves, distribution of the terminal residue mod3^(k+1) is uniform independently of its starting residue (the cited proof; waits permute residual units). Hence for any finite-cylinder f, Q^n f converges uniformly to its Haar mean. Approximation by cylinder functions and L^1 contraction extend this to every L^1 density. A P-invariant absolutely continuous probability has Q-fixed density and is therefore Haar. Branch maps are piecewise bijective affine maps of p-adic balls, so both absolutely continuous and singular parts stay in their respective classes under P. Thus a stationary law with mean different from 13/3 necessarily has a nonzero singular invariant component. This identifies the actual obstruction to a uniform corrector; it does not rule out singular invariant measures.

Three archive lenses: [ternary midpoint integral seam](https://github.com/eliottcassidy2000/math/blob/main/research/euler-ternary-midpoint-tree-integral-seam.md) for one common lift; [mixed-residue interference and CLT](https://github.com/eliottcassidy2000/math/commit/333bde91ee3e94f58e710cc6e8d98714d59f60ff) for exact distribution versus deterministic root; [Banach/natural density separation](https://github.com/eliottcassidy2000/math/blob/main/research/square_sum_single_bank_log_rate_and_banach_density_erdos_20261214.md) for the difference between a stationary-law statement and ordinary integer density. This result strengthens finite certificates and the interpretation of their limit, not Collatz globally.

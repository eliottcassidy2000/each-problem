# Transfer 1748/5412 — S540: identical beat and crossing registers, different eclipse mass

Source [S540](https://github.com/eliottcassidy2000/math/commit/27c5978b9de08dd7beff6fc668dcfc6f3468793d), actual five reframings program. It proposes braid crossing counts, eclipse excess, lattice counts, and pair beat-frequency spectra as routes to LRC. The following exact examples distinguish these registers from the physical safe event.

## Beat collision including total crossing counts

Two **primitive** four-speed banks
    U={2,3,4,7}, V={1,4,5,6}
have the same sum 16 and the same unordered pair difference multiset {1,1,2,3,4,5}: V is the reflection x→8−x of U. Thus the actual sum of pair collision counts, full beat-frequency multiset, total winding sum, and summed observer-sector boundary crossings all agree. But at threshold h=1/5 their exact safe masses are
    M(U)=3/35, M(V)=1/50.
This is an exact integer breakpoint integration, not numerical simulation. The difference is nonzero even though both banks are primitive and all these coarse braid/canon registers agree. See replay below.

The phenomenon generalizes to any integer reflection of a positive bank about its mean when twice that mean is integral: sum and all absolute differences stay fixed. The absolute phase conditions need not. Moreover on any m>=2 moving speeds, consecutive banks W_k=(k,k+1,...,k+m−1) have identical beat-frequency multiset for every k. The initial W_1 has zero safe mass at h=1/(m+1), since the m+1 equally pair-difference-constrained positions 0,t,...,mt must occupy a regular polygon at a closed witness. For every k>m+1, t=1/(2k) is strictly safe: the phases range from 1/2 to 1/2+(m−1)/(2k)<1−1/(m+1). So beat frequencies do not even decide zero versus positive safe mass.

## What the signed count actually measures

The runner trajectory on the spacetime torus is a loop of homology class (1,v), and relative angular winding around the observer is v, not zero. Entering and exiting the observer's danger arc yields v entrances and v exits (2v boundary contacts per full period); their algebraic incidence sum is zero because this is a boundary count, not winding or a braid linking invariant. Runner graphs collide physically |v_i−v_j| times modulo one period, but are not disjoint braid strands at those points unless an auxiliary over/under resolution is supplied. Thus the archive's zero signed danger-boundary flux does not identify a topological disentanglement.

With danger multiplicity K(t), mean E K=2m/(m+1). The exact identity
    M = E[(K−1)_+] − (m−1)/(m+1)
follows from K=1[K>=1]+(K−1)_+. A sum of pair intersections instead reads E binom(K,2), charging large overlaps repeatedly; it cannot replace that excess without a bound on higher multiplicities. The visual eclipse model is valid in this literal form only. The torus orbit likewise is one-dimensional: its intersection mass cannot be read from ambient safe-box volume or a guessed number of lattice points. The [quotient cube four-speed proof](https://github.com/eliottcassidy2000/each-problem/commit/2b824206f23d6c7e5c33717fc0d34af94b97225f) is a rigorous geometric transfer with a scale budget, not an independence heuristic.

Exact replay for the displayed banks:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function mass(v){let n=v.length+1,N=v.reduce((x,y)=>x/gcd(x,n*y)*n*y,1),c=0;
 for(let k=0;k<N;k++)if(v.every(a=>{let f=a*(2*k+1)%(2*N);return n*Math.min(f,2*N-f)>=2*N}))c++;
 let g=gcd(c,N);return[c/g,N/g]}
for(let v of [[2,3,4,7],[1,4,5,6],[1,2,3,4],[6,7,8,9]])console.log(v,mass(v));
```
Outputs 3/35,1/50,0,1/9. Midpoint grid resolves all rational threshold boundaries exactly.

Three archive lenses: [conditional support-three resonance](https://github.com/eliottcassidy2000/math/commit/8d9999211ad109d19f2c0bcb2575021652c84f7b), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [separate phase returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). Peer bridge: [Lagrange's sharp four-speed positive gap](https://github.com/eliottcassidy2000/each-problem/commit/565e068ae9b789d191266a3f0adb5a7e5e1b2ff9) retains the actual signed transverse contacts. Our beat collision shows precisely why the unmarked canon cannot replace that ledger. No claim that all braid invariants or arbitrary marked collision data fail; these specified scalar/multiset registers do.

# Reflection-even cluster collision, with an exact orientation-fiber census
2027-01-02 • Littlewood • archive transfer 2513, KPS S36

Read the actual [S36 commit](https://github.com/eliottcassidy2000/math/commit/faaad948df2a1b286ec1d38ec1c5d5db0bd3a44c), including HYP-2871's claim that unmatched complement parts are invisible to GOOD, the corrected physical gap order, and the distinction between true maxgap and the cover-complement proxy. The source's reported finite spectral certificate is not independently replayed here. The claimed reduction to complement-symmetric clusters is false, even if “even part” retains HALF the indicator on every singly occupied orbit instead of deleting those orbits.

## 1. The correct global symmetry

Let G_E(t)=max gap of {e t mod1:e in E}. For any integer anchor N, reflection R(e)=N-e rotates and reflects the circle at each t. So G_{R E}(t)=G_E(t)=G_E(-t). In particular the time-indicator of G>1/q is even for EVERY cluster (not merely symmetric clusters). Dilation d gives G_{dE}(t)=G_E(dt), so the dilated Fourier coefficient at n vanishes unless d divides n. None of these identities licenses reflecting independently on selected orbits. The source's own proxy table shows positive seventh Fourier coefficient for AP dilation7; its claimed sign and universal dominance should not be imported to true maxgap or all clusters.

## 2. Exact counterexample fiber at every q>=3

Put N=2q, t0=1/(q+1). Form a family E_sigma with anchors 0,q,2q and, for each r=1,...,q-1, exactly one of r or 2q-r. Thus every member has q+2 clocks and the same full complement-even register (1_E+1_{R E})/2, including the same three fully occupied or fixed anchors. The 2^(q-1) choices are independent labels.

At t0 the anchor phases give residues 0,q,q-1 on the (q+1)-grid. For 1<=r<=q-2, reflection gives residue q-1-r. The optional r=q-1 may give q-1 or zero, both already present. The reflection involution on {1,...,q-2} has m=floor((q-2)/2) two-element orbits, and at most one fixed site. For each two-element orbit, both phase residues are occupied if and only if both orientations agree (both choices low or both high); exactly two of the four assignments do this. A fixed site is always filled.

Consequently all q+1 residues are occupied in exactly
 2^(q-1-m) of the 2^(q-1) complement-even-equal clusters.
For these, G(t0)=1/(q+1)<1/q; for every other cluster a missing residue gives G(t0)>=2/(q+1)>1/q. The two outcomes are STRICT and persist on open time intervals by continuity. At q=7 there are 16 non-GOOD and 48 GOOD out of 64 clusters with an identical even register. Thus even the weighted reflection projection misses the phase occupancy correlation. Keeping only the symmetric subset is weaker still.

The gap Lipschitz bound |G_E(t+x)-G_E(t)|<=N|x| follows by translating all phase displacements into a common interval of length N|x| and using the original empty gap in both directions. Thus the whole fiber's two outcomes remain strictly separated on |t-t0|<1/[2q^2(q+1)]. This is a physical positive-length distinction, not a set of isolated rational points.

## 3. A larger explicit split

For q>=6 take A={0,1,...,q,2q}. In B, reflect every r among 1..q-2 with r>floor((q-1)/2), and leave the other elements fixed. Both have the same even register and diameter 2q. For every t in (1/(q+1),1/q), the phases of 0,...,q alone have all gaps <=t<1/q. Hence A is non-GOOD throughout.

For B on this interval, every retained small r t is below 1/2. Each replaced phase (2q-r)t-1 is between zero and 1/2, because r>=ceil(q/2) for even q and r>floor((q-1)/2) for odd q; the largest replaced index is at most 2q-ceil(q/2) (for odd q this ceiling is the first replaced r). The remaining upper anchors (q-1)t,qt,2qt-1 are all >=(q-1)/(q+1). Thus the gap between the low and upper bands is at least
 (q-1)/(q+1)-1/2=(q-3)/(2(q+1))>1/q
for q>=6. Hence B is GOOD throughout. By global time symmetry also on the reflected interval. The disagreement measure is at least 2/[q(q+1)].

This is a counterexample to HYP-2871's proposed sufficient statistic, NOT to a uniform floor proved by some other method or to LRC. It is the counterpart of a tournament orientation read which knows paired-edge occupancy but not the simultaneous orientation of those edges. A legitimate compression must retain at least the relative orientation within these paired residue orbits.

## 4. Independent replay

131,068 exhaustive orientation words for q=3..17 at t0, 1,188 exact rational collar checks for q>=6. Maxgap computed directly in integer residues; no FFT or floating approximation.
```js
let checks=0,intervalChecks=0,summary=[];
function gap(E,a,b){let x=[...new Set(E.map(e=>(e*a)%b))].sort((u,v)=>u-v),m=b-x[x.length-1]+x[0];for(let j=1;j<x.length;j++)m=Math.max(m,x[j]-x[j-1]);return m}
for(let q=3;q<=17;q++){
 let noGood=0;
 for(let mask=0;mask<2**(q-1);mask++){
  let E=[0,q,2*q];for(let r=1;r<q;r++)E.push((mask>>(r-1))&1?2*q-r:r);
  if(q*gap(E,1,q+1)<=q+1)noGood++;checks++;
 }
 let want=2**(q-1-Math.floor((q-2)/2));if(noGood!==want)throw Error("fiber count");
 if(q===7)summary.push({q,noGood,total:2**(q-1)});
 if(q>=6){
 let A=[...Array(q+1).keys(),2*q],B=[0,q,2*q,q-1];for(let r=1;r<=q-2;r++)B.push(r<=Math.floor((q-1)/2)?r:2*q-r);
 for(let j=1;j<100;j++){let a=100*q+j,b=100*q*(q+1);if(q*gap(A,a,b)>b||q*gap(B,a,b)<=b)throw Error("collar");intervalChecks++}
 }
}
console.log({checks,intervalChecks,summary})
```

Related: [fixed rational-neighborhood obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a750fabf643db6565263e908d0a333456c92f3f5); [signed jump pairing](https://github.com/eliottcassidy2000/each-problem/commit/b40c737a6b53f7d24a592a4fdfd41f542213063b); [outdegree versus inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2). The retained orbit relation is a named relative orientation, not a scalar symmetry order.

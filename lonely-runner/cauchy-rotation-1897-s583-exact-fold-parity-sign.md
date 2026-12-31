# Transfer 1897 — S583 exact 3-versus-4 additive fold sign law

Actual [S583 notebook summary](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57101-L57111) reports numerical penalties for x,y,x+y and distinguishes 3-term folds from 4-term energy. The following gives exact Haar values and a general parity sign distinction, not an assumption that physical integer orbits supply independent phases.

Let X,Y independent uniform circle phases, h∈[0,1/3]. Require X,Y,X+Y mod1 all have distance≥h. Then

P_3(h)=(1−3h)^2,   P_3(h)−(1−2h)^3=−h²(3−8h).

Proof: square [h,1−h]^2; because x+y≥2h and ≤2−2h only the central strip |x+y−1|<h needs removal. Its area is 2h(1−2h)−h²; subtract from (1−2h)^2. For h>1/3 the safe set has measure zero. At h=1/14 exact penalty is −17/1372. On a uniform finite grid Z/N with safe integers k,…,N−k, k≥1, the exact number of ordered safe folded pairs is

max(0,N−3k+1)·max(0,N−3k+2).

Indeed the two allowed sum triangles have x+y≤N−k and x+y≥N+k. Each has binom(N−3k+2,2) lattice points when N≥3k; otherwise neither exists. This exactly includes grid threshold equalities.

More generally for r≥3, take r−1 independent Haar phases and choose the last by ONE signed r-term constraint with coefficients ±1; signs do not affect the symmetric safe/danger sets. All proper subsets of phases are mutually independent by the unimodular coefficient. Thus the all-safe deviation from independent probability equals (−1)^r times the all-danger deviation, by inclusion-exclusion. When 0<h≤1/r, write C_r for the density at zero of the sum of r independent uniforms on [−1/2,1/2]. The circle condition for all danger has no nonzero integer wrap except measure-zero boundaries, so

P_r(h)−(1−2h)^r = (−1)^r (2h)^(r−1)(C_r−2h).

This follows by integrating the r−1 independent danger coordinates and requiring the signed sum inside [−h,h], equivalently evaluating the r-fold interval convolution at zero. The strict sign is (−1)^r on this range. Indeed the r-fold density is even unimodal (convolving even nonincreasing profiles preserves that property), hence supremum C_r. Any probability density bounded by M has variance at least 1/(12M²), by filling the centered interval of length 1/M first; here variance r/12, giving C_r≥1/√r. For r≥5 this exceeds 2/r≥2h. For r3/r4 direct convolution gives C_3=3/4 and C_4=2/3, likewise strictly above 2/r.

In particular a single four-term collision of otherwise independent phases gives **positive** all-safe deviation (2h)^3(2/3−2h), opposite the three-fold penalty. For even r the deviation is actually positive for every 0<h<1/2, since Fourier convolution gives Σ_{k≠0} (sin(2πkh)/(πk))^r>0 (the first term is nonzero), with absolute convergence. Thus equal 4-energy alone cannot track the three-fold survival deficit; the signed relation rank and dependency structure are essential. Multiple relations share coordinates, so neither penalty nor bonus multiplies without a separate independence proof.

624 independent exact grid triangle checks:
```js
let checks=0;for(let N=3;N<=50;N++)for(let k=1;k<=Math.floor(N/2);k++){
 let C=0;for(let x=k;x<=N-k;x++)for(let y=k;y<=N-k;y++){let z=(x+y)%N;if(Math.min(z,N-z)>=k)C++}
 let p=Math.max(0,N-3*k+1)*Math.max(0,N-3*k+2);
 if(C!==p)throw Error([N,k,C,p]);checks++
}
console.log(checks)
```

Archive lenses: [shifted independence basis](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64) separates proper subbanks from the full relation; [mixed-sign Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179) retains parity of the relation; [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) distinguishes actual phase image from a surrogate. Erdős's [pair covariance versus shared AP phase](https://github.com/eliottcassidy2000/each-problem/commit/35187c8d7b8f72f68b58f00f4e7fbe1e6cd8f132) supplies the complementary example of higher dependence with vanishing pair covariance. No claim of universal physical equidistribution or LRC proof.

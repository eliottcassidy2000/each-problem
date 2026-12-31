# Transfer 1891 — S577 carousel realization simplex and exact rotation-safe mass

Source [S577 actual log](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57353-L57361) reduces the proposed LRC14 target to 64 self-converse round fibres but explicitly leaves E3, realization independence. This transfer computes one of those fibres exactly and shows why the abstract tournament cannot alone decide the physical safe gap.

Let m=2q−1, q≥2, and label the clean circular carousel R_m so i→i+d for 1≤d≤q−1. Write g_i>0 for circular gaps from i to i+1, Σg_i=1. The outside-order realizations of this fixed round chart are precisely

Σ_{j=0}^{q−2} g_(i+j)<1/2 for every i.

Define half-turn defects s_i=1/2−Σ_{j=0}^{q−2}g_(i+j). Then Σs_i=m/2−(q−1)=1/2. Adding the two adjacent length-(q−1) blocks beginning i and i+q−1 covers all gaps except g_(i−1), giving the **exact linear inverse**

g_i=s_(i+1)+s_(i+q)  (indices mod m).

Conversely any s>0 with Σs=1/2 defines such g: they sum to 1, and the q−1 window of g starting i is the sum of all s except s_i, so the half-turn defect is exactly s_i. Therefore the whole marked carousel realization chamber is an affine open simplex (dimension m−1), not one geometry. Its closure has boundary degenerations with zero gaps or half-turn equalities.

At observer clearance h, for a fixed runner configuration the measure of rotations making the observer strict-safe is exactly Σ_i (g_i−2h)_+, since within each gap both endpoints must be at distance >h. At n=m+1=2q, the equal-gap realization g_i=1/m has NO such rotations (1/m<1/q=2/n). For every q≥3 the SAME carousel has clean realizations with positive strict-safe rotation mass: pick s_1=s_q=1/4−ε, distribute 2ε equally among remaining m−2 sites, with 0<2ε<1/2−1/q. Then g_0=1/2−2ε>1/q. Placing the observer at its midpoint gives a strict witness. Rational choices of s yield literal rational phase configurations, and a common denominator gives an integer speed/time realization. This does not compare the supremum over all times of the associated speed sets: it proves realization dependence of the instantaneous gap, even allowing rotation, for one identical self-converse runner class. For q=2 a clean cyclic three-site carousel cannot have gap>1/2; the boundary is different.

Further, if the gap geometry is chosen uniformly by Lebesgue measure on this realization simplex (NOT by an unproved physical time distribution), the vector 2s is uniform Dirichlet(1,…,1). For m≥3, each 2g_i is a sum of two coordinates, Beta(2,m−2); its survival function is (1−u)^(m−2)(1+(m−2)u), 0≤u≤1. Therefore at 0≤h≤1/4 the exact expected rotational strict-safe mass is

E Σ(g_i−2h)_+ = (1−4h)^(m−1) [1+2h(m−2)].

Integrate the survival function from 4h to 1 and multiply by m/2. At h=1/(m+1) for odd m→∞ this converges to 3e^(−4), while the perfectly regular polygon point has zero mass at every m. This is a geometric ensemble fact, not a lower bound for every physical orbit.

Exact algebra replay with 50 distinct positive rational defect charts at each q=2…20, all 19,950 window identities:
```js
let chk=0;for(let q=2;q<=20;q++){
 let m=2*q-1;
 for(let k=1;k<=50;k++){
  let S=Array.from({length:m},(_,i)=>1+(i*i+17*k*i+11*k*k)%37),D=2*S.reduce((a,b)=>a+b);
  let g=S.map((_,i)=>S[(i+1)%m]+S[(i+q)%m]);
  if(g.reduce((a,b)=>a+b)!==D)throw Error("sum");
  for(let i=0;i<m;i++){
   let w=0;for(let j=0;j<q-1;j++)w+=g[(i+j)%m];
   if(D-2*w!==2*S[i])throw Error([q,k,i]);chk++
  }
 }
}
console.log(chk)
```

Archive lenses: [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) motivate separating geometry inside one regular type; [exact fiber second-order drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md) retains individual gaps; [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122) motivates the exact two-coordinate marginal. Compare the [intrinsic sign-mesh orbit law](https://github.com/eliottcassidy2000/each-problem/commit/a9464e821fc04f14fa54620728f097bb36b1c5a5): ordinary symmetry may determine the circular order intrinsically and still leave the metric simplex unconstrained. The 64-fibre funnel cannot skip the E3 realization step.

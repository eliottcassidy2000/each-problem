# S604 transfer — exact fixed-mover bit-complexity compiler for radius and full depth law

Read the [actual S604 complexity reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/lrc-resonance-lattice-pvsnp-s604.md). Its unrestricted SVP and independence-polynomial analogies do not prove hardness for this specific input family. In fact, at every fixed number m of movers, both exact optimization and the full depth law are polynomial in the binary length of the speeds. This follows by explicit finite-dimensional compilers and the classical algorithms below, not from a p0 approximation.

## Exact feasibility with m integer variables

For integer speeds v_i>0, rational threshold delta=a/b in (0,1/2], each guard's closed allowed interval has form

    (k_i+delta)/v_i <= t <= (k_i+1-delta)/v_i,
    0 <= k_i <= v_i-1, k_i integral.

Existence of a common time is equivalent to pairwise endpoint inequalities for every ordered i,j:

    v_j (b k_i+a) <= v_i (b k_j+b-a).

For strict feasibility, replace <= by <= right side minus 1, since both sides are integers. These O(m^2) constraints are exactly equivalent, because every lower endpoint must be <= (or strictly less than) every upper endpoint. Their bit length is polynomial in the input; there is no enumeration of the individual k_i needed. The [Lenstra fixed-dimensional integer feasibility theorem (1983)](https://pub.math.leidenuniv.nl/~lenstrahw/PUBLICATIONS/1983i/art.pdf) yields a polynomial-time algorithm for either version at each fixed m. Recover a closed witness by taking the greatest lower endpoint, or a strict witness by taking its midpoint with the least upper endpoint.

Unbounded m: both existence decisions are in NP, since the k_i certificate has polynomial bit length. This does not give NP-hardness or an NP vs coNP separation. The claimed universal half-division witness t=j/(2(m+1)) fails for the two movers {1,6}: the entire six-clock is blocked by 6, although t=5/12 gives strict clearance above 1/3.

## Exact maximum in polynomial bit time (fixed m)

Put Q=lcm_{i<=j}(v_i+v_j), including self-pairs. The maximum of the minimum distance tent functions occurs at a tent peak (denominator 2v_i) or a tie between increasing and decreasing pieces (denominator v_i+v_j). A maximum at a boundary of pieces is included in these possibilities since a positive isolated maximum cannot have only one slope sign. Thus a maximizing time is z/Q with 0<=z<Q. Use integer variables z,k_1,...,k_m,y with constraints

    0<=y<=Q/2, 0<=z<Q, 0<=k_i<v_i,
    y <= v_i z - Q k_i <= Q-y.

Maximize y by repeated threshold feasibility and binary search; the result M=y/Q is exact. log Q is O(m^2 log(max v_i+1)), hence polynomial in the binary input. This is a polynomial-time optimization at fixed m, replacing pseudo-polynomial endpoint enumeration; it is not an algorithm of polynomial dependence on m.

## Exact depth histogram in polynomial bit time (fixed m)

Let Q=b*lcm_i(v_i). Every boundary for level a/b lies on the Q-mesh. Its open intervals have constant depth, so the uniform midpoint grid t=(2z+1)/(2Q), z=0,...,Q-1, gives the exact rational law p_j=N_j/Q. The integer numerator N_j counts precisely those z of depth j; each z has polynomial bits, so N_j is an actual #P counting function with this canonical denominator. No #P-hardness inference follows.

For fixed m obtain N_j without scanning Q cells. Write

    r_i = v_i(2z+1) - 2Q k_i,  0<=r_i<2Q,
    K = 2Q a/b.

Classify each coordinate into one of three disjoint integer ranges:
- low bad: 0<=r_i<=K-1;
- safe: K<=r_i<=2Q-K;
- high bad: 2Q-K+1<=r_i<=2Q-1.

The m+1 integer variables z,k_i are bounded (0<=z<Q, 0<=k_i<v_i); each z fixes its k_i uniquely. For each of the 3^m named range patterns, count the lattice points of the resulting rational polytope and add the count to the coefficient having that number of bad ranges. [Barvinok's fixed-dimensional lattice-point counting theorem (1994)](https://www.math.ucdavis.edu/~deloera/MISC/LA-BIBLIO/trunk/Barvinok/barvinokpolytime.pdf) computes each count in polynomial bit time at fixed m. This yields all coefficients exactly using arithmetic with polynomial-bit integers and a fixed number of polyhedra. No actual Lenstra or Barvinok implementation run is claimed.

## Independent finite compiler replay

The following compares the eliminated-time constraints against all closed and strict mesh points, and verifies the unique range compiler for each midpoint. All 924 decisions and 462 histogram comparisons pass.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let checks=0,hchecks=0;
for(let m=2;m<=4;m++){
 function loop(V,j){
  if(V.length<m){for(let k=j;k<=8-(m-V.length)+1;k++)loop([...V,k],k+1);return}
  for(let [a,b] of [[1,m+1],[2,7],[1,3]]){
   let Q=b*V.reduce((u,v)=>u/gcd(u,v)*v,1),cl=false,st=false,counts=Array(m+1).fill(0);
   for(let z=0;z<2*Q;z++){
    let d=0,ok=true;for(let v of V){let r=(v*z)%(2*Q),w=b*Math.min(r,2*Q-r);if(w<2*Q*a)d++;if(w<=2*Q*a)ok=false}
    if(d===0)cl=true;if(ok)st=true;if(z%2)counts[d]++;
   }
   let c=false,s=false;
   function kloop(K){
    if(K.length===m){let sc=true,ss=true;for(let i=0;i<m;i++)for(let j=0;j<m;j++){
     let x=V[j]*(b*K[i]+a),y=V[i]*(b*K[j]+b-a);if(x>y)sc=false;if(x>=y)ss=false
    }c||=sc;s||=ss;return}
    for(let k=0;k<V[K.length];k++)kloop([...K,k])
   }kloop([]);
   if(c!==cl||s!==st)throw Error("bad");checks+=2;
   let fit=Array(m+1).fill(0);for(let z=0;z<Q;z++){
    let depth=0;for(let v of V){
     let k=Math.floor(v*(2*z+1)/(2*Q)),r=v*(2*z+1)-2*Q*k,T=2*Q*a/b;
     if(r<T||r>2*Q-T)depth++
    }fit[depth]++
   }
   if(fit.some((x,i)=>x!==counts[i]))throw Error("hist");hchecks++;
  }
 }loop([],1)
}
console.log({checks,hchecks})
```

Compare [guarded computation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/guarded-computation/README.md), where a bounded local guard is not an unrestricted halting algorithm, and the [conditional rank-one finite bank](https://github.com/eliottcassidy2000/proven-conjectures/commit/9fc8c66055ab690bd238ed633eba11848835ec5a). Fixed m tractability is a different statement from a uniform proof over unbounded speeds. In particular this provides a theoretical per-input algorithm for 13 movers, NOT an LRC14 proof, and it does not claim a practical exhaustive traversal of the 19-digit theoretical bank.

# Corrected finite-apex reach: literal tooth drift and a gcd-marked grid tariff

Transfer 2533, actual 2269/raw 2272, [KPS S34 source THM-565 and Lean sampling](https://github.com/eliottcassidy2000/math/commit/0ee091c7101ba839e8b9293ec88342b2fb683641). Actual source and its four-part proof read. Parts about interval counts are sound in their stated scope. The slow-fast reach step suppresses the cluster-tooth drift; a slow gap merely >1/q, even with a buffered small part, does not guarantee a witness in that ruler cell. Here is a concrete local failure and a corrected general finite-height certificate. This does not refute global LRC or the reported finite max-clearance checks.

## A local failure on a primitive q-covering 13-set

Take q=7 (threshold R=1/14), V=54, j=20, P={7}, E={0,3,4,7,8,10,11,12,14,15,17,18}, and S=P union {V-e:e in E}. Then S={7,36,37,39,40,42,43,44,46,47,50,51,54}. This is primitive and has a multiple of every integer 2,...,14.

At the source slow sample x=j/V=20/54 the offset gap is 14/54>1/7, with ||7x||=22/54, well above the small-part threshold plus drift buffer. Even at the centered sample x=41/108, the offset gap is 18/108=1/6>1/7 and ||7x||=37/108>1/14+7/108.

Nevertheless NO y in [0,1] gives a witness at tau=(20+y)/54. The following open forbidden intervals in y, with their actual responsible speeds, cover the whole closed interval [0,1] by strict overlapping inequalities:

| speed | forbidden y interval |
|---:|---|
|54|(-1/14,1/14)|
|51|(5/119,23/119)|
|40|(43/280,97/280)|
|37|(85/259,139/259)|
|42|(47/98,65/98)|
|47|(197/329,251/329)|
|39|(61/91,79/91)|
|44|(239/308,293/308)|
|36|(25/28,31/28)|

Each is obtained directly from |s(20+y)/54-n|<1/14 for the appropriate integer n. They begin below zero, each intersects the previous strictly and end above one. This refutes the per-cell implication, NOT the existence of a global witness elsewhere in the S orbit.

## Correct centered reach theorem

For general integer q>=2 use R=1/(2q), V>W=max E, min E=0, and P positive. In ruler cell j choose x=(j+1/2)/V. If

1. G_E(x)>1/q+W/V, and
2. every p in P has ||p x||>=R+p/(2V),

there is a witness in that cell. Take y to be a circular midpoint of a largest gap at the centered x, represented in [0,1], and tau=(j+y)/V. Then

(V-e)tau = j+y-e x-e(y-1/2)/V.

The midpoint's margin to each tooth is G_E(x)/2>R+W/(2V). Its drift is at most e/(2V)<=W/(2V), so every large speed is safe; the small speed's drift is at most p/(2V), so it too is safe. This is an exact sufficient condition on physical time, not an approximation.

## Gcd-marked sample charge, without recomputing a robust arc partition

Assume V>W/(1-1/q), so the upper gap threshold is below one (avoids the all-coincident boundary). Let raw good set G={x:G_E(x)>1/q, ||p x||>R for all p in P} have mass c and m disjoint open components, and let D be the set of DISTINCT positive differences in E. The usual shifted-grid count is at least Vc-m on the centered grid.

A raw-good grid point can fail the small buffer only in two thin bands for a named p, each of phase width <=p/(2V). The p-images of the centered V-grid consist of V/gcd(p,V) equally spaced phase points, each repeated gcd(p,V) times. Therefore at most p+2gcd(p,V) grid indices fail this named buffer, using the per-interval length-times-V plus multiplicity bound (valid even with closed endpoints).

A raw-good sample with largest gap in (1/q,1/q+W/V] has a positive gap less than 1 realized by two distinct teeth. For some d in D, {d x} or 1-{d x} is in that band. There are at most two intervals of phase width W/V per marked d. Thus at most 2W+2gcd(d,V) sample indices fail this named gap buffer.

By a union bound the exact certified robust sample count satisfies

#robust >= Vc - m - sum_{p in P}[p+2gcd(p,V)] - sum_{d in D}[2W+2gcd(d,V)].

In particular a positive right side proves a physical witness. Replacing gcd(p,V) by p and gcd(d,V) by d gives a cutoff depending only on fixed P,E and the actual positive floor c. For a coprime grid the gcd terms drop to 1. This is a corrected finite-height implication once c>0 is supplied; it neither proves c>0 for every shape nor supplies a uniform cutoff over unbounded offsets. The source's unbuffered m/c threshold on its own is insufficient.

## Exact replay

The following deterministic random bank uses centered physical grid points, verifies the named loss bound, and places the *actual midpoint time* into all original speeds, with exact safe-integer arithmetic. Result: 1500 banks, 94869 raw-good and 57285 robust samples; all robust witnesses pass. The explicit local obstruction above is a separate rational certificate.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
let seed=528;function rnd(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
let banks=0,raw=0,rob=0;
/* q=2R denominator, threshold 1/(2q), q>=3 */
for(let z=0;z<1500;z++){let q=3+rnd(7),V=30+rnd(171),W=4+rnd(Math.floor(V/3)-3),E=[0,W],P=[];
 while(E.length<Math.min(3+rnd(8),W+1)){let e=rnd(W+1);if(!E.includes(e))E.push(e)}
 for(let p=1;p<=9;p++)if(rnd(3)===0)P.push(p)
 let dif=new Set();for(let e of E)for(let f of E)if(e>f)dif.add(e-f)
 let count0=0,count1=0,den=2*V;
 for(let j=0;j<V;j++){
 let X=2*j+1,T=E.map(e=>e*X%den).sort((a,b)=>a-b),g=den+T[0]-T.at(-1),a=T.at(-1);
 for(let i=1;i<T.length;i++)if(T[i]-T[i-1]>g){g=T[i]-T[i-1];a=T[i-1]}
 const safe=P.every(p=>{let r=p*X%den;return 2*q*Math.min(r,den-r)>den});
 if(!safe||q*g<=den)continue;count0++;raw++;
 const stronger=P.every(p=>{let r=p*X%den;return 2*q*Math.min(r,den-r)>=den+2*q*p});
 if(!stronger||q*g<=den+2*q*W)continue;count1++;rob++;
 let yd=2*den,yn=(2*a+g)%yd,tN=j*yd+yn,tD=V*yd;
 for(let p of [...P,...E.map(e=>V-e)]){let r=p*tN%tD;if(2*q*Math.min(r,tD-r)<tD)throw Error("robust reach")}
 }
 let loss=P.reduce((s,p)=>s+p+2*gcd(p,V),0)+[...dif].reduce((s,d)=>s+2*W+2*gcd(d,V),0);
 if(count0-count1>loss)throw Error("charge");banks++;
}
return{banks,raw,rob}
```

Related: [marked apex-grid sampling](https://github.com/eliottcassidy2000/each-problem/commit/b4370faa4e294f39f08b43c28045380ca32efe59) compresses raw collar points, [literal cross-gap fibers](https://github.com/eliottcassidy2000/each-problem/commit/be7ec0ed4f026b7bb07a897ac0b81fa7158a272f) enlarge collar mass, and [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [named boundary tariffs](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [anchored spread residual](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4). The actual tooth drift is the omitted marked interface, not another scalar decorrelation claim.

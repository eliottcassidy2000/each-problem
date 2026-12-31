# Cyclic quotient occupancy: sharp mixed capacities, exact integer fibers, finite cutoff
Archive pass 788, frozen index 4499, Opus July20 S402. Actual source [THM-1385 and its two scripts/output](https://github.com/eliottcassidy2000/math/commit/42cbf8ca8eb8141936f085c779e235745bc6311d) proves index one for a half-translation torus and its parity projection rule. An all-order cyclic quotient retains the *literal number* of forbidden lifts, not just their image or the Z/2 characteristic class.

## 1. Exact mixed-capacity obstruction for a cyclic translation
Let a connected torus carry a translation of exact order m≥2. Fix capacities 1≤k_i<m. There exists a cover by closed sets C_i with at most k_i members of every orbit in C_i iff Σk_i>m (also true for open sets).

Necessity: below m there are too few slots in each orbit. At equality every lift belongs to exactly one set and every capacity is attained on every orbit. Thus the nonempty sets are pairwise disjoint and cover a connected space, impossible for more than one closed (or open) set. A single set of capacity <m cannot cover. Sufficiency: an order-m toral translation is a/m modulo the integer lattice with gcd(a_1,…,a_d,m)=1. An integer character c has c·a≡1 mod m by Bézout and gives an equivariant circle map to the rotation by 1/m. Choose arcs of lengths ℓ_i<k_i/m with total length >1, concatenate to cover the circle, and pull back. A closed or open arc shorter than k_i/m meets an orbit at most k_i times. In particular equal capacities k require exactly floor(m/k)+1 sets. The antipodal m=2,k=1 result is the old three-set bound; this generalization uses no high-dimensional index claim.

## 2. Exact fiber count for a centered comb
Let D_v={t:||vt||<λ}, 0<λ<1/2, and quotient u=mt mod1. Write g=gcd(v,m), q=m/g, a=v/g. The phases on the m lifts of u are the q equally spaced phases (a u+j)/q, each repeated g times. Because 2qλ<q, counting the integers in the open interval (-qλ−au,qλ−au) gives exactly
```
c_v(u)=g[ceil(qλ−au)+ceil(qλ+au)−1].
```
This also handles all boundary coincidences (the minus one matters). In particular max c_v = g ceil(2qλ), and c_v≥2mλ−g at every u. A full cover needs Σ_v c_v(u)≥m at every u; the safe measure is at least (1/m)∫(m−Σ_v c_v(u))_+du. If each cap is <m, the mixed-capacity theorem further forbids equality of their sum with m. The mark lost by passing to the quotient is which lift meets which comb, so even this exact count is only a sufficient failure test, not a cover characterization. For example translate an arc of length just above 1/m by each j/m: the m arcs cover and have identical fiber counts; align all the arcs instead and leave uncovered points with exactly the same list of fiber counts.

## 3. Finite cutoff for additive fiber counting
With r speeds and 2λr>1, any m with (2λr−1)m≥Σ_v v is automatically useless for the strict occupancy-deficit test: Σ c_v≥2λrm−Σ gcd(v,m)≥m. This finite cutoff is specific to the additive fiber observer, not to actual marked-orbit cover or arithmetic pointwise LRC methods. It goes beyond the archive's factor-two loss for the image union bound.

For 13 consecutive speeds V={1,…,13} at λ=1/14, Σv=91 and the cutoff is m≥107. Exact evaluation of all m=2…107 gives **only m=2,3,4,7** with a strict deficit. Their minima are m−1, witnessed respectively by u=1/7,5/14,2/7,1/2. At m=5,6,8,9 the minima tie m; at m=10 the minimum is already 12 (the remaining m are at least m). This is an all-order statement for this one occupancy observer on the consecutive bank. It does not imply LRC for arbitrary speed banks.

Every summand is lower semicontinuous, locally constant between endpoints au≡±q/14 mod1; a minimum occurs at an endpoint (or at 0). The following literal small integer replay evaluates every endpoint. It uses integer quotients only; divisions here are small exact integer floor/ceil operations.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
function profile(V,m){
  let A=V.map(v=>{let g=gcd(v,m);return [g,m/g,v/g]});
  let U=[[0,1]];
  for(let [g,q,a] of A)for(let j=0;j<a;j++)
    for(let z of [q%14,(14-q%14)%14])U.push([14*j+z,14*a]);
  let min=Infinity,w=null,checks=0;
  for(let [x,y] of U){
    let s=0;
    for(let [g,q,a] of A){
      s+=g*(Math.ceil((q*y-14*a*x)/(14*y))+Math.ceil((q*y+14*a*x)/(14*y))-1);checks++;
    }
    if(s<min){min=s;w=[x,y]}
  }
  return {m,min,w,checks}
}
let V=Array.from({length:13},(_,i)=>i+1);
let r=Array.from({length:106},(_,i)=>profile(V,i+2));
let hits=r.filter(x=>x.min<x.m);
if(JSON.stringify(hits.map(x=>[x.m,x.min]))!==JSON.stringify([[2,1],[3,2],[4,3],[7,6]]))throw Error("profile");
if(r.reduce((a,b)=>a+b.checks,0)!==190450)throw Error("checks");
let checks=0,direct=0;
for(let m=2;m<=107;m++)for(let v=1;v<=13;v++){
  let g=gcd(v,m),q=m/g,a=v/g;
  for(let j=0;j<a;j++)for(let z of [q%14,(14-q%14)%14]){
    let x=14*j+z,y=14*a;
    let f=g*(Math.ceil((q*y-14*a*x)/(14*y))+Math.ceil((q*y+14*a*x)/(14*y))-1);
    let n=0;for(let r=0;r<m;r++){let D=m*y,N=(v*(x+r*y))%D;if(14*Math.min(N,D-N)<D)n++;direct++}
    if(f!==n)throw Error("direct");checks++;
  }
}
console.log(hits,checks,direct);
```
190,450 count evaluations, 14,544 independent endpoint fiber checks (793,142 literal lift tests), all exact.

Three archive lenses: [cyclic carry and signed phase](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa), [fixed versus varying observer](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Cauchy's [reduced endpoint rigidity](https://github.com/eliottcassidy2000/each-problem/commit/6f21e533624bf38ebd4c76a8dbb640d6c90a5855) uses the literal rational center, rather than the additive occupancy; merging these levels can preserve arithmetic information lost by mere projection. Littlewood's [all-height chirality](https://github.com/eliottcassidy2000/proven-conjectures/commit/3e606c45bb125da4c21be77aa513209a087aad0a) similarly distinguishes a marked relation from quadratic orbit statistics.

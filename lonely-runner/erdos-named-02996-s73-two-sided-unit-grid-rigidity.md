# Two-sided unit-grid rigidity and the near-tight gap

Named archive session 714, index 2996, opus S73 (2026-07-04). The [actual S73 source](https://github.com/eliottcassidy2000/math/commit/2f711fc193f96613801500444d56a62334d45535) claims all seven odd residue classes are forced for a tight denominator-14 point. Its single-point test at units only forces *one member of each sign pair*. Here is the missing two-sided local argument, a quantitative stability bound, and an exact all-modulus count of the local residue patterns. The source also calls all seven odds binding at a unit peak; in fact only the two residues mapped to +1 or -1 bind there. The seven odd classes are necessary globally across the unit grid.

Let S be a nonempty finite set of positive integers, V=max S, m=min S, q>=4, and assume no v in S is divisible by q. Put f(t)=min_v ||vt||, M=max f. 

## The signed repair

If M=1/q then **every unit residue modulo q occurs**. More generally if any unit class is absent,
```
M >= 1/q + m/[q(V+m)].
```
Choose a unit t=a/q such that the missing class maps to -1 (or equivalently reverse the direction). If neither sign occurs, f(t)>=2/q. Otherwise all currently binding speeds have fractional part 1/q, and their slopes are positive. Let u be the minimum binding speed. At delta=1/[q(V+u)], every such speed remains in [1/q,2/q] (q>=4) and its distance is >=1/q+u delta. Every other runner starts with distance >=2/q and by the V-Lipschitz bound its distance at t+delta is >=2/q-V delta=1/q+u delta. Thus the stated bound, using u>=m. This is a literal signed theorem, not a conclusion from absolute residues alone. It also handles duplicate residue classes and arbitrary physical integer heights.

For each prime p|q, the grid point t=p/q requires a speed divisible by q/p, since otherwise its distance is at least p/q>=2/q. This condition includes the trivial q/p=1 when q is prime.

## Exact local classification at every grid site

Call a residue mask R⊆{1,...,q-1}, R nonempty, locally tight if, for any positive integer representatives with exactly that residue support, f<=1/q on some neighborhood of every j/q. The following are equivalent:
1. R is locally tight.
2. R contains every unit and intersects the nonzero multiples of q/p for each prime p|q.

Necessity is exactly the two preceding arguments (for a missing sign, an arbitrarily small move increases f strictly above 1/q). Sufficiency: at every unit grid point two positive speeds have slopes of opposite signs and value 1/q, so their minimum does not exceed 1/q in a sufficiently small interval around it. At nonunit points reduce the denominator to a proper divisor d|q. There exists some prime p with d|q/p, so a multiple of q/p supplies distance zero. Continuity gives the local assertion. This says nothing about gaps between the neighborhoods.

For composite q the unit classes and nonzero-multiple sets for q/p are disjoint. Distinct such multiple sets are disjoint because lcm(q/p,q/r)=q. Their cardinalities are p-1. Thus the minimum support size is phi(q)+omega(q); exactly product_{p|q}(p-1) masks have this size, and the total number of locally tight masks is
```
2^(q-1-phi(q)-sum_{p|q}(p-1)) * product_{p|q}(2^(p-1)-1).
```
For prime q the only mask is all q-1 units. At q=14 this gives 63 masks: the six units, residue 7, and any nonempty subset of the six nonzero even classes. Six masks of size eight. At a given unit point the binding set is exactly the speeds v with va ≡ +/-1 mod14, not all odds. AP and GW satisfy the classification, but it does not exclude larger physical representatives or guarantee global tightness.

There is also a relative even-height bound matching the source's stated residual. At q=14 and M<=1/14, no zero residue and seven necessary odds imply at least seven odd runners. If there are e>0 even runners, with e<=6, let A be the maximum ODD speed. On |t-1/2|<(1/2-1/14)/A all odds exceed 1/14. The e even combs must cover this interval of width (1-2/14)/A. The full-period/residual bound from [S72](https://github.com/eliottcassidy2000/each-problem/commit/c1739b5181237d66d751bd03c3212cc1818767e4) forces the least even speed <= e A/(7-e). In particular <=6A. This is a relative bound on the first even, not an absolute bound or the global even magnitude theorem.

## Exact finite replay
Enumerate all 65,515 nonempty residue masks for q=4,...,16. For canonical representatives S=R test the rational grid and its immediate two sides, at j/q +/- 1/(4qV). These steps are small enough to stay away from all sawtooth corners except those exactly at the grid point. The exact predictions are:
```
q,total good,min size,min masks
4,1,3,1
5,1,4,1
6,3,4,2
7,1,6,1
8,4,5,1
9,3,7,2
10,15,6,4
11,1,10,1
12,48,6,2
13,1,12,1
14,63,8,6
15,45,10,8
16,64,9,1
```
Replay:
```js
let total=0;const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let q=4;q<=16;q++){
 let good=0,min=Infinity,mins=0,pf=[];
 for(let p=2;p<=q;p++)if(q%p===0&&Array.from({length:p-2},(_,i)=>i+2).every(x=>p%x))pf.push(p);
 for(let mask=1;mask<1<<(q-1);mask++){
  let s=Array.from({length:q-1},(_,i)=>i+1).filter(x=>mask&(1<<(x-1))),V=Math.max(...s),D=4*q*V;
  const strict=t=>s.every(v=>{let r=((t*v%D)+D)%D;return Math.min(r,D-r)>4*V});
  let ok=true;for(let a=0;a<q;a++)if([-1,0,1].some(d=>strict(4*V*a+d))){ok=false;break}
  let pred=Array.from({length:q-1},(_,i)=>i+1).filter(x=>gcd(x,q)===1).every(x=>s.includes(x))&&pf.every(p=>s.some(v=>v%(q/p)===0));
  if(ok!==pred)throw Error(q+":"+mask);total++;
  if(ok){good++;if(s.length<min){min=s.length;mins=1}else if(s.length===min)mins++}
 }
 console.log(q,good,min,mins);
}
console.log(total);
```
This separates the local certificate from global coverage. Three archive lenses: [modular path one/two-sided capacity](https://github.com/eliottcassidy2000/math/commit/5353ab67024ebc700f152983b8cc9e2deb5f06da), [one-sided veto versus two-sided Fourier guard](https://github.com/eliottcassidy2000/math/commit/77dffff5a6f8beab455bf5b8d1c4ff9b6e3e2fc1), [one-sided rotation modulus](https://github.com/eliottcassidy2000/math/commit/476d846f89d7de3db0942eb86258582da710f367). The [integer Pell period](https://github.com/eliottcassidy2000/each-problem/commit/4b13c3ea8cb2762bad10baf629eea60e075ee037) similarly intersects independent named conductor conditions rather than relying on a scalar magnitude. Here the sign is a physical derivative, not an algebraic valuation. No unrestricted LRC14 or uniqueness theorem.

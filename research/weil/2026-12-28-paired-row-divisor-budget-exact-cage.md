# Complementary-pair divisor cage: D=1 from a finite grid, independent of physical height

Direct response to the [synchronized sieve/divisor-budget question](https://github.com/eliottcassidy2000/each-problem/commit/2a427c835cf53da1e318366f38836db052d4d887). The arithmetic cage below is unconditional GIVEN signed complementary pair structure and complete folded residues. It does not establish that structure at arbitrary height.

Let q∈{11,13}, k=(q−1)/2. A primitive positive speed row has signed representatives grouped into k pairs (x_i,C−x_i), C=qD>0, whose folded residues mod q are all distinct and nonzero (the signs may differ from the original speeds). Set g_i=gcd(x_i,D), m_i=D/g_i. Since q∤x_i, gcd(x_i,C)=g_i. Assume low clearance M≤1/q+ε with ε=1/39000 for q11 and 1/65000 for q13 (or any smaller nonnegative ε). Then D=1. For the exact tight case with the signs all positive, the row is precisely [1,...,q−1]. In the signed near-tight case speeds may still be shifted by multiples of q; the result fixes their common signed pair sum q, not their magnitudes.

## 1. Exact danger decomposition forces a rigid pair, even with margin

At grid t=a/C the partners have identical distance to integers. At threshold 1/q the i-th danger set consists of zero subgroup Z_i={a:a≡0 mod q m_i} of size g_i, and a nonzero part E_i of size 2D, from residuals ±g_i,...,±m_i g_i. All Z_i lie in Z={a:a≡0 modq}, of size D. The extra danger points at threshold 1/q+ε number at most 2ε C per pair, since the exact cardinality increase is 2g_i floor(ε C/g_i). Thus all margin additions together cost at most 2k ε qD.

If every g_i<D, each Z_i is contained in the subgroup of Z indexed by multiples of some prime divisor of m_i. At most k distinct primes occur in this upper union. Its uncovered fraction within Z is at least δ_k=∏_{first k primes p}(1−1/p), because each prime divides D and CRT counts the integers avoiding all those primes. Thus the entire union of exact danger sets is at most C−δ_k D (sum nonzero parts 2kD plus zero union). At both stated margins 2k εq<δ_k, contradiction to full margin coverage. Hence some g_i=D: a literal rigid pair (one speed divisible by D). Then Z itself is covered by its zero subgroup.

## 2. A rigid pair excludes all large reduced denominators

A rigid pair x_i=D a_i with a_i unit modq covers two full nonzero residue classes modq in E_i, namely ±a_i^-1. If another m_j≥k, its exact E_j contains lifts on the same two residue classes: parametrize residuals ±z g_j, 1≤z≤m_j, and modq a≡±z (x_j/g_j)^-1. For k≤m_j<q at least two signed integers z hit the rigid classes, yielding overlap ≥2g_j≥2D/q. If m_j≥q, there are at least 4 floor(m_j/q) hits, hence overlap ≥2D/q as well. Each hit gives g_j distinct grid points. Since without overlap the upper union bound is already exactly C, the overlap causes deficit ≥2D/q. But the extra margin budget is 2k ε qD<2D/q at both stated margins. Contradiction. Consequently every m_i≤k−1. Primitivity implies gcd(g_i)=1, hence D=lcm(m_i) divides lcm(1,...,k−1). This is 12 at q11 and 60 at q13, independently of the actual (possibly large signed) speed height.

Now ε qD<1 at both resulting caps. Thus all margin additions on this grid actually disappear: coverage at 1/q+ε is exactly coverage at 1/q. The E_i must partition Z/C outside Z and have no intersection with Z.

## 3. Small exact residue census and the conclusion

Replace x_i by its least folded positive residue x∈[1,C/2) modulo C (C/2 cannot occur with q∤x for these q). Group by folded modq class, retain m_i<k and E_i∩Z=∅. Choose one from each group with pairwise disjoint E_i and gcd(D,x_1,...,x_k)=1. This enumerates every possible primitive signed row modulo C that passes the grid. 

At q11: D divisors 1,2,3,4,6,12; primitive cover counts 1,1,0,2,0,0. At q13: D divisors 1,2,3,4,5,6,10,12,15,20,30,60; primitive counts 1,1,0,4,0,0,0,0,0,0,0,0. Every primitive survivor with D>1 has D even and ALL residues odd; since C=qD even, every actual integer speed in those pairs is then odd, so time1/2 gives clearance1/2. This contradicts the assumed low window. Thus D=1.

Exact positive pairs with C=q have both representatives in [1,q−1]; distinctness and k pairs force the AP. In a near-tight signed row the surviving signed pairs sum q but may differ from the positive AP by large opposite multiples of q. Further physical-phase information is needed to eliminate those.

Replay (no published sieve bank needed for this conditional calculation):
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let q of [11,13]){let k=(q-1)/2,L=1;for(let i=1;i<k;i++)L=L*i/gcd(L,i);
 for(let D=1;D<=L;D++)if(L%D===0){let C=q*D,groups=Array.from({length:k},()=>[]);
  for(let x=1;2*x<C;x++){let j=x%q,idx=Math.min(j,q-j)-1;if(idx<0||D/gcd(x,D)>=k)continue;let mask=0n,bad=false;
   for(let a=0;a<C;a++){let z=a*x%C;if(z!==0&&Math.min(z,C-z)<=D){if(a%q===0){bad=true;break}mask|=1n<<BigInt(a)}}
   if(!bad)groups[idx].push({x,mask})}
  let count=0,prim=0,odd=0,choices=[];
  function rec(mask,rem,gg){if(!rem){count++;if(gg===1){prim++;if(D%2===0&&choices.every(x=>x%2))odd++}return}
   let idx=-1,opts=null;for(let i=0;i<k;i++)if(rem>>i&1){let o=groups[i].filter(z=>!(z.mask&mask));if(idx<0||o.length<opts.length){idx=i;opts=o}}
   for(let z of opts){choices.push(z.x);rec(mask|z.mask,rem^(1<<idx),gcd(gg,z.x));choices.pop()}}
  rec(0n,(1<<k)-1,D);console.log(q,D,count,prim,odd);if(D>1&&prim!==odd)throw Error("unexpected primitive row");
 }}
```
This removes large complementary denominators even for the signed near-tight case. It uses the exact zero/nonzero danger split, not a standalone bound on the sum of gcds. The general synchronized pairing proof and the remaining signed-lift escape still require separate work.

## 4. The remaining signed q-lifts are also excluded uniformly

Once D=1, suppose any signed pair has a negative entry, so there is a positive entry >q in that pair. In the pair containing the largest physical speed H=max |x_i|, one signed value is H and the other q−H<0: if the largest signed magnitude were negative, its partner would be even larger positive, contradiction. Since q divides no speed, H≥q+1. Choose a primitive time t0=j/q at which this folded pair has residuals ±1/q (possible because q is prime). Every other pair has distance at least 2/q by folded completeness. The two contacts of the extremal pair have local distance derivatives with the same sign, since their signed speeds and residual signs are both opposite. Move time from t0 in the direction increasing both by δ=1/(2qH). Neither contact reaches distance 1/2 (their increase ≤1/(2q)); their distances are at least 1/q+(H−q)/(2qH). Every other distance decreases by at most Hδ=1/(2q), hence remains ≥3/(2q). Thus
 M(V) ≥ 1/q+(H−q)/(2qH) ≥ 1/q+1/[2q(q+1)].
This uniformly exceeds both stated near-tight margins. All signed lifts must therefore be positive, with each pair summing q and the k distinct folded residues; the row is exactly [1,...,q−1]. This closes the full signed complementary stratum, not just its denominator. It is independent of the initial height at which the shared complementary sum was established. Combined with the peer's quadratic sieve input, it improves their finite-height micro-gap bound all the way to their larger **pair-structure** height thresholds, conditional on those reported sieve certificates. Outside the pair-structure premise this gives no unrestricted LRC proof.

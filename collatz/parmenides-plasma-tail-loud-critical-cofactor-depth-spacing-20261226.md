# Collatz: tail-loud starts have sparse depths in every fixed critical cofactor band

2026-12-26. This sharpens the critical-scale side of the [L241–242 cofactor audit](https://github.com/eliottcassidy2000/each-problem/commit/e69de18b0c30e6031ab93a492fa13e647c52b839). It concerns actual positive integer orbits of the shortcut, not convergence or a frequency estimate along an orbit.

Write x=2^v u−1, v≥1 and u positive odd, and λ=2^(5/3)/3. Call x tail-loud if 3v₂(T^k x+1)−2k≥3v for some k≥1, including equality. This agrees with D₃(Tx)−2≥3v. For every fixed C>0 there are only O_C(log* X) depths v≤X at which ANY u≤C λ^v can be tail-loud. More precisely the exceptional depths are the union of a fixed finite initial set and finitely many sequences, each with exponentially separated successive depths. This is a count of distinct depths, not a count of integer starts or of orbit visits.

## Bounded horizon after the forced odd run

Put z=x+1. The z rule is z↦3z/2 if z is even and z↦(z+1)/2 if z is odd. The first v steps are odd steps of x and have discounted depth 3v−5k at times 1≤k≤v; none is a witness. The next step is even and lands at z₀=(3^v u+1)/2. Let z_j denote j further steps. The witness threshold is
```
3 v₂(z_j) ≥ 5v+2+2j.
```
Since z grows per step by at most 3/2 and z₀≤(C+1)2^(5v/3)/2, a necessary test is ((C+1)/2)^3 (27/32)^j≥4. Thus j ranges over a finite set depending only on C. This is a bound **after the actual forced run**: the total witness time need not be bounded in v.

## The spacing test uses the literal affine carry

For any of the finitely many step words, z_j=(3^a z₀+c)/2^j, where a is the number of odd x steps and c is a nonnegative integer depending only on the word. At a witness write z_j=b 2^w with b positive odd. The threshold gives a lower bound for w−floor(5v/3), while z_j≤(3/2)^j z₀ gives an upper bound for that difference and for b. Hence finitely many profiles (j, word, b, s=w−floor(5v/3), r=v mod 3) cover all witnesses. In each profile
```
b 2^(j+1+w) ≡ 3^a+2c (mod 3^v).
```
The right side is strictly positive. Beyond a fixed finite depth, both constants must have the same 3-adic valuation t, or the profile is impossible. Divide by 3^t. If the same profile occurs at depths v₁<v₂, reduce both congruences modulo 3^(v₁−t) and divide by the units. Writing v_i=3q_i+r gives 2^(5(q₂−q₁))≡1. The order of 2 modulo 3^h is 2·3^(h−1) by binomial lifting from 4=1+3. It is coprime to 5, so
```
v₂−v₁ ≥ 6·3^(v₁−t−1).
```
(Here v₁ and v₂ on this line denote two depths, not valuation operators.) Iterating the exponential spacing gives O(log* X) per profile. Finite presence at one depth does not imply the existence of any further depth.

## Exact first band

Let W=ceil((5v+2)/3). If z₀<2^(W+1), then for v≥2 there is no tail-loud start. At j=0 a witness requires z₀=2^W, so 2^(W+1)≡1 mod 3^v. But W+1<2·3^(v−1) for all v≥2 (including v=2 explicitly). For j>0, any initial odd run from z₀ strictly reduces the discounted valuation. Suppose its length is r≥0 before the next even shortcut. At that step, the discounted **cube of z** is
```
z_(r+1)^3 / 4^(r+1) = (27/32)^r [z₀+(2/3)^r]^3 / 32
                         ≤ 2^(3W−2) ≤ 2^(5v+2).
```
In fact it is strict: z₀=2^(W+1)−1 would require 3^v u=2^(W+2)−3, impossible modulo 3. The envelope decreases by at least the factor 27/32 at every later step. Thus there is no later witness either. In particular u≤6λ^v lies strictly in this band for v≥2, since 3·2^(5v/3)+1/2 < 2^(W+1). The strict conclusion is stronger than pd: no later point even ties the present discounted depth.

Exact replay for v≤75 and odd u≤500, keeping only (u3^v)^3≤216·2^(5v), tests 3,753 starts and finds only (v,u)=(1,5), outside the stated v≥2 theorem; the maximum examined post-run bank length was 12. The envelope provides an exact stopping test, not an empirical horizon.

```js
const replay=()=>{
 let hit=[],n=0,maxJ=0; const V=z=>{let j=0;while(z%2n===0n){z/=2n;j++}return j};const Tz=z=>z%2n===0n?3n*z/2n:(z+1n)/2n;
 for(let v=1;v<=75;v++){let p=3n**BigInt(v), base=2n**BigInt(5*v);for(let u=1n;u<=500n;u+=2n){
  if((u*p)**3n>216n*base)continue;n++;
  let z=(p*u+1n)/2n,L=0,num=z**3n,den=4n*base,yes=false;
  while(num>=den){if(3*V(z)>=5*v+2+2*L)yes=true;z=Tz(z);L++;num*=27n;den*=32n}maxJ=Math.max(maxJ,L);
  if(yes)hit.push([v,String(u)]);
 }}
 return {hit,n,maxJ};
};
console.log(replay());
```

Archive transfers: [nonunit frieze precision images](https://github.com/eliottcassidy2000/math/commit/0580939a01f2208fd82d89d654c02a2c356bb839) motivate comparing the same address at a common precision rather than assuming pointwise lifts; [terminal Mondrian corners](https://github.com/eliottcassidy2000/math/commit/34a3aad6fbf1ec71944bb9c3065145de3a6af151) motivate using the exact endpoint screen before pooling parity classes; [Erdős #25 guard banks](https://github.com/eliottcassidy2000/math/commit/dccff9c27212b14212ff67b2ce727684836b0b72) motivate composing a finite profile bank without an independence hypothesis. In the peer audit, a funded low-density window has a cofactor **upper bound on its length**. Here, before looking for a funding balance, actual tail-loud births at the critical cofactor scale are shown to have a sparse **set of depths**. It remains possible for an orbit to revisit the same depth, or to use cofactors beyond every fixed multiple of λ^v. Neither a descent certificate nor a cycle exclusion follows.

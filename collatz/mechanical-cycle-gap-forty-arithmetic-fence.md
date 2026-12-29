# Two-valued mechanical Collatz cycles: exact arithmetic fence through gap 40

The [adjacent-swap obstruction](https://github.com/eliottcassidy2000/each-problem/commit/a9e59c91f1987c8e845969a66b081b401ce2cda0) gives D=2^A−3^m dividing 2^g−1 for a primitive two-valued mechanical valuation tape of length m and gap g. This note excludes all nonconstant positive integer cycles in that family for **1≤g≤40**, with no length limit, and also for all odd g with 2^g−1 prime. It does not exclude general binary valuation words, nonmechanical tapes, or divergence.

Any such nontrivial positive cycle must use valuation 1, because (3x+1)/2^k<x for x>1 and k≥2. Thus the values are 1 and 1+g. If r is the count of high valuations, A=m+gr with 0<r<m and gcd(m,r)=1 by primitivity of the mechanical rotation. We use four necessary conditions.

1. D>1 and gcd(D,6)=1. Positivity follows from the affine cycle identity. Since A≥3, D mod 8 is 5 for odd m and 7 for even m, excluding D=1.
2. If g is odd, the Jacobi symbol (2/D) is +1 because 2^g≡1 mod D and g odd. This forces m even. Then r is odd, so A is odd and D≡23 mod24. If g is even, A and m have the same parity and D≡5 or 7 mod24. In particular for odd g with 2^g−1 prime, its only possible nonunit divisor is 7 mod24 and is excluded.
3. Since 2^g≡1 mod D, the congruence 2^A≡3^m gives (3/2)^m≡1 mod D. Let e be the multiplicative order of this particular residue. Also A>g and D+1≤2^g, so v₂(3^m−1)=v₂(D+1). The latter is 1 for odd m and is 2+v₂(m) for even m, from the usual difference-of-powers valuation. If these restrictions are compatible, they make m a positive multiple of a least m₀, obtained from e by adding just the required dyadic factor.
4. Put h=gcd(m₀,g). Then h divides both m and A. If h>1, difference of hth powers gives D > h·3^(m(1−1/h)) ≥ h·3^(m₀(1−1/h)). Hence an exact integer comparison of D^h with h^h 3^(m₀(h−1)) is sufficient to reject D. No upper bound on physical m is needed.

For the stated finite gap bank, every divisor passing the first two tests fails either valuation compatibility or the last size test. The replay below uses exact residue arithmetic, bounded trial divisibility only on the explicitly given small constants 2^g−1, and capped integer multiplication for the size comparison. It does not rely on numerical logarithms or enumeration of seeds.

~~~javascript
function check(g){const Q=2**g-1,ds=new Set;for(let d=1;d*d<=Q;d++)if(Q%d===0){ds.add(d);ds.add(Q/d);}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function v(n){let k=0;while(n%2===0){n/=2;k++;}return k}
let out=[];for(let d of ds){if(d===1||d%3===0||!(g%2?d%24===23:[5,7].includes(d%24)))continue;
 let u=1,e=0;do{let a=3*u;u=(a+(a%2?d:0))/2%d;e++;}while(u!==1);
 let s=v(d+1),m=e;if(s!==1){s-=2;if(v(e)>s)continue;m=e*2**(s-v(e));}else if(e%2===0)continue;
 let h=gcd(m,g);if(h===1){out.push([g,d,e,m]);continue;}
 let x=BigInt(h)**BigInt(h),b=BigInt(d)**BigInt(h),i=0;while(x<=b&&i<m*(h-1)){x*=3n;i++;}if(x<=b)out.push([g,d,e,m]);
}return out;}
for (let g=1;g<=40;g++) if(check(g).length) throw Error("survivor at gap "+g);
~~~

The arithmetic fence abstracts one physical consequence of the adjacent-swap word. It gives no assertion that these conditions are sufficient when a gap survives.

# All-exponent perfect-power exclusion for the five remaining Sierpinski coefficients

AI-assisted independent elementary check, 2027-01-02. Scope: candidate coefficient list 21181,22699,24737,55459,67607. This removes the single-prime-power composite branch entirely, not the general composite branch or the need for five prime witnesses.

## Finite reduction valid for all positive odd k

Suppose k*2^n+1=x^a, n>=1, x>=2, a>=2. Since the left side is odd, x is odd. It suffices to consider a=2 or any odd prime divisor of a, absorbing the other exponent into x.

For a=2, n=1,2 are impossible by residues mod4 and mod8. For n>=3 write x=2u+1, so u(u+1)=k2^(n-2). Exactly one of u,u+1 is odd, say d, a divisor of k, and the other is e=d-1 or d+1 positive even. Write e=2^s e0, e0 odd. The exact test is d*e0=k, n=s+2. This is a divisor-neighbor bank, not an unbounded square search. In particular n<=2+floor(log2(k+1)).

For an odd exponent a, x^a-1=(x-1)(1+x+...+x^(a-1)), with the second factor odd. It divides k, and is strictly larger than x^(a-1); hence x^(a-1)<k and 3^(a-1)<k. Moreover n=v2(x-1), so x>=2^n+1 and k>(2^n+1)^2. This bounds n and the odd exponent before any powering. Enumerate all odd a satisfying 3^(a-1)<=k and all odd 3<=x with x^(a-1)<=k: remove the factors 2 from x^a-1, compare remaining part to k. Enumeration includes composite odd a and thus overcovers as a check.

## Exact replay

For the five coefficients, all divisor banks are respectively {1,59,359,21181}, {1,22699}, {1,29,853,24737}, {1,31,1789,55459}, {1,67607}. The 27 even-neighbor tests and 515 odd-power comparisons have zero survivors. Consequently **no term of any of these five sequences is a nontrivial perfect power**, for any positive n. In particular any composite term has at least two distinct primes, although it may still have repeated factors; squarefreeness is not implied.

This complements the peer signed Proth factor-height law https://github.com/eliottcassidy2000/each-problem/commit/e025979d38a30326d36f6b46b30d3239047adfbc: the single-prime-power branch is absent entirely. For reusing a factor returned from a first nontrivial square-root gcd, there is also a literal factor-free common-contact identity. If g>1 divides k2^n+1, then for d>=0,
gcd(g,k2^(n+d)+1)=gcd(g,2^d-1).
This follows by reduction modulo g and permits reuse without factoring g. For several offset tests their *common* gcd is gcd(g,2^gcd(d_i)-1); that compresses the intersection, not the union of factor contacts. The full g divides the future term precisely at multiples of ord_g(2), while individual prime-power blocks can recur earlier. This is the standard multiplicative-order observation; it does not infer a prime witness from failure of a covering bank.

Related archival mechanisms: https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac (separated Lucas/Mersenne returns), https://github.com/eliottcassidy2000/math/commit/4556f033eba7a6165976f7b6b45c49a26d3e5eb8 (valuation saturation), https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151 (finite height beyond residues). No claim of new literature priority for the classical elementary factorization.

```js
const K=[21181n,22699n,24737n,55459n,67607n];let out=[],sqChecks=0,oddChecks=0;
for(const k of K){let divisors=[];for(let d=1n;d<=k;d++)if(k%d===0n)divisors.push(d);
let sq=[],od=[];
for(const d of divisors)for(const e of [d-1n,d+1n])if(e>0n&&e%2n===0n){sqChecks++;let z=e,s=0;while(z%2n===0n){z/=2n;s++}if(d*z===k)sq.push([String(d+e),s+2]);}
for(let l=3n;3n**(l-1n)<=k;l+=2n)for(let x=3n;x**(l-1n)<=k;x+=2n){oddChecks++;let z=x**l-1n,n=0;while(z%2n===0n){z/=2n;n++}if(z===k)od.push([String(x),String(l),n]);}
if(sq.length||od.length)throw Error(String(k));
out.push({k:String(k),divisors:divisors.map(String),squares:sq,odd:od});
}
console.log({sqChecks,oddChecks,out})
```

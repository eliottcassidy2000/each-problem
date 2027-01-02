# Constant-carry decoding of saturated prime-order blocks (three-factor case)

Follow-up to the [signed radix-carry two-factor decoder](https://github.com/eliottcassidy2000/each-problem/commit/ed7657d62da46f650f941e740e339e2b516d1fbd) and the [canonical factor order guard](https://github.com/eliottcassidy2000/each-problem/commit/20c62c68e5fe7606f0ec5f1cbe37cb1ea37dfd69). The target is an actual cofactor F all of whose prime divisors are known to satisfy p≡1 mod b, b=2^j. The order promise must be established separately. The theorem is a deterministic factor-count test under that promise, not an original-prime witness for the five unresolved Sierpinski multipliers.

## Three-factor constant decoder

Suppose b>=16 is even, F≡1 mod b, and 1<F<(b+1)^4. Write

(F-1)/b = d1 + b d2 + b² Q, 0<=d1,d2<b.

If F=(1+bx)(1+by)(1+bz) with positive integers x,y,z, its elementary symmetric polynomials are e1=x+y+z, e2=xy+xz+yz, e3=xyz. They satisfy

e1 + b e2 + b² e3 = (F-1)/b.

The size constraint gives e3<(b+1)^4/b³ < b+5, hence e3<=b+4. Since x,y,z>=1, expansion after replacing each by 1 plus a nonnegative integer yields e1<=e3+2 and e2<=2e3+1. The radix carries c1,c2 therefore satisfy

e1=d1+b c1, e2=d2+b c2-c1, e3=Q-c2,
c1 in {0,1}, c2 in {0,1,2}.

Indeed e1<=b+6<2b and e2+c1<=2b+10<3b. There are only six candidate pairs. For each, test whether the monic cubic X³-e1 X²+e2 X-e3 has three positive integral roots, counted with multiplicity. Every accepted candidate gives the exact factorization, and every factorization with three p≡1 mod b factors occurs. This can be implemented with integer root isolation: split at the at most two derivative critical points, use integer square root to locate them between integers, separately check the bounding integers and binary-search each monotone integer interval for zeros. Divide out repeated factors and test the remaining quadratic. No enumeration of a range proportional to b is required.

### Sign cuts the bank in half for negative blocks

When d1 is odd, the number of odd variables among x,y,z is 1 or 3, so e2≡e3 mod 2. Equivalently

c1+c2 ≡ d2-Q (mod 2).

Exactly one c1 survives for each c2: **three cubic checks suffice**, independently of b. When d1 is even, e3 is even, so c2≡Q mod 2; at most four checks suffice.

With the order promise, all prime factors are at least b+1. F<(b+1)^4 implies there are at most three prime factors counted with multiplicity. Thus a successful three-factor decoder returns three primes (otherwise there would be at least four); failure excludes exactly three prime factors. It does not on its own exclude two factors. The earlier pair decoder supplies the separate two-factor test.

## Arbitrary fixed maximum count

Given s>=2 and b>=s+1, suppose F<(b+1)^(s+1) and F admits a product of s integers 1+b x_i with x_i>=1. Then e_s=product x_i < (b+1)^(s+1)/b^s <3b, and each elementary symmetric e_i<=binom(s,i)e_s<3b binom(s,i). Writing (F-1)/b in radix b gives carries c_0=0 and e_i+c_(i-1)=d_i+b c_i for 1<=i<s, e_s+c_(s-1)=Q. By induction c_i<=6*2^s (as b>=2), so the number of possible carry vectors depends ONLY on s, not on the height of F nor b. Each vector yields one monic polynomial with elementary symmetric coefficients e_i, tested for s positive integral roots. For fixed s this is a bounded menu of exact root-isolation tests. This is a saturated-factor-count decoder; if F has fewer than s factors, the corresponding lower-degree carry ranges need a separate analysis.

## Exact finite replay

Use all triples of positive ordered variables in each radix b=16,32,64,128,256,512 with product under the cutoff. Independently test *every* F≡1 mod b below the cutoff at b=16,32,64, including cases admitting no triple. The replay uses a simple finite small-root scan instead of the large-input binary-search optimization. It returns 4,326 literal triple factorizations, 325,519 exact decoder comparisons, 2,167 negative and 2,159 positive triple-factor entries. Arithmetic is exact within the safe-integer range at these inputs.

```js
function decode(F,b){let A=(F-1)/b,d1=A%b,d2=Math.floor(A/b)%b,Q=Math.floor(A/b**2),out=[];for(let c1=0;c1<=1;c1++)for(let c2=0;c2<=2;c2++){
 if(d1%2){if((c1+c2+d2-Q)%2)continue}else if((Q-c2)%2)continue;
 let s1=d1+b*c1,s2=d2+b*c2-c1,s3=Q-c2;if(s1<3||s2<3||s3<1)continue;
 for(let x=1;x**3<=s3;x++){if(s3%x)continue;let p=s3/x,sum=s1-x,D=sum**2-4*p;if(D<0||x*sum+p!==s2)continue;let h=Math.sqrt(D);if(!Number.isInteger(h)||(sum-h)%2)continue;let y=(sum-h)/2,z=(sum+h)/2;if(y>=x&&z>=y&&y>0)out.push([x,y,z].join(","))}
 }return [...new Set(out)].sort()}
let triples=0,checks=0,negative=0,positive=0;
for(let b of [16,32,64,128,256,512]){let cap=(b+1)**4,mp=new Map();
 for(let x=1;(1+b*x)**3<cap;x++)for(let y=x;(1+b*x)*(1+b*y)**2<cap;y++)for(let z=y;;z++){
 let F=(1+b*x)*(1+b*y)*(1+b*z);if(F>=cap)break;let l=mp.get(F)||[];l.push([x,y,z].join(","));mp.set(F,l);triples++;
 }
 for(let [F,E] of mp){let d=decode(F,b);if(d.join(";")!==E.sort().join(";"))throw Error(JSON.stringify({F,b,d,E}));checks++;if(((F-1)/b)%2)negative++;else positive++}
 if(b<=64)for(let F=b+1;F<cap;F+=b){let d=decode(F,b),E=(mp.get(F)||[]).sort();if(d.join(";")!==E.join(";"))throw Error("exhaustive");checks++}
}
return{triples,checks,negative,positive}
```

## Relevance and caveat

For dyadic order blocks, this extracts the maximum possible prime count without trial division up to the order modulus. It exploits the same marked sign register as the two-factor decoder, and replaces cubic multiplicative ambiguity by a bounded carry bank. The main Sierpinski obstruction remains: proving the existence of a prime at a positive exponent for each of 21181,22699,24737,55459,67607. No finite covering-period exclusion or abstract factor decoder proves that existence. This result is a reusable exact component for checking actual cofactor candidates with established order promises.

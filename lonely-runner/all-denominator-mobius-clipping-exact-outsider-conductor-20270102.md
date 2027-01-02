# All-denominator Möbius clipping and exact outsider clock conductor

Transfer 2531, actual 2267/raw 2270, [KPS S32b reflection](https://github.com/eliottcassidy2000/math/commit/591d9f8637d436fae573f3077476e210176769fa). Actual source diff read; its bounded-span certificate was reported rather than replayed. This is distinct from the earlier S32b broadcast transfer 2509: extend the [marked comb](https://github.com/eliottcassidy2000/each-problem/commit/a8f631e5ec6dea0537f72e7476105db0e73f674f) beyond b<q, a need exposed by [residue-fiber extra resonances](https://github.com/eliottcassidy2000/each-problem/commit/be7ec0ed4f026b6e6a36b2cea930f0b17318c7f21). No general uniform witness floor is claimed.

## Complete-grid count with overlaps

For p=1/q, q>=2, f_p(x)=1{||x||<p/2}, define F_s(x)=floor(x)s+min({x},s/2)+max(0,{x}-1+s/2), the periodic antiderivative (F_0=0). For any positive n, write n/q=m+s, m=floor(n/q), s={n/q}, and theta=0 when m even, 1/2 when m odd. Then almost everywhere,

sum_{j=0}^{n-1} f_p(j/n+u) = m + f_s(nu+theta).

Indeed the left counts integers in a real interval of length n/q centered at nu (each lift has a unique residue because p<1). The count is m or m+1; the extra central interval has measure s in the unit-period variable nu, and is centered at an integer if m is even, a half-integer if m is odd. When s=0 the count is constant a.e. This parity shift is the missing term when complete-grid bad arcs overlap.

## Exact reduced-unit clipping for every denominator

For an outsider speed v and reduced centers a/b, consider disjoint symmetric collars of radius delta_b (fixed for that denominator). Write H_b for the sum of bad mass across these collars. For d|b, put g=gcd(v,d), n=d/g, and m,s,theta as above. Then

H_b = sum_{d|b} mu(b/d) g [ 2 delta_b m + (2/(nv)) (F_s(nv delta_b+theta)-F_s(theta)) ].

Proof: Möbius inversion converts reduced residue grids into complete d-grids. The outsider phase runs through n distinct equally spaced phases, each repeated g times. Apply the previous identity and integrate symmetrically. The shifted indicator is even since theta=0 or 1/2.

Moreover F_s(theta)=s theta and |F_s(x)-s x|<=s(1-s)/2. Hence

|H_b - 2 delta_b phi(b)/q| <= (1/v) sum_{d|b}|mu(b/d)| (g/n) s(1-s).

This is sharper than summing individual interval discrepancies when there are many centers. For v coprime to every d<=B, summing over denominators b<=B gives total discrepancy at most

(B/v)[ H_(q-1)/q + 1/(4(q-1)) ],

where H is the harmonic number. Indeed g=1,n=d, the multiple count is <=B/d, and sum s_d(1-s_d)/d² is bounded by sum_{d<q}1/(qd)+sum_{d>=q}1/(4d²). No restriction B<q, no assertion that different outsiders are independent. For a subbank use the same upper bound.

## Exact conductor: when the unit grid is uniform at EVERY shift

Let C=b/rad(b), where rad is the product of the distinct prime divisors, and K=C/gcd(C,v). Then

**sum_{a mod b, gcd(a,b)=1} f_(1/q)(va/b+u) is constant a.e. in u iff q divides K.**

Its constant value is phi(b)/q, hence every symmetric collar radius has exactly the uniform bad mass if that divisibility holds.

Sufficiency by the preceding complete-grid formula: the divisors d with mu(b/d) nonzero are exactly C times squarefree divisors of rad(b); C divides each d, so K divides d/gcd(d,v). Thus s=0 on every constituent grid if q|K, giving exact uniform counts by Möbius inversion.

Necessity: the k-th Fourier coefficient of the unit sum is the product of the coefficient of f_(1/q), sin(pi k/q)/(pi k) for nonzero k, and the Ramanujan sum c_b(kv). The standard formula c_b(l)=sum_{d|gcd(b,l)} d mu(b/d) follows directly by the same Möbius inversion. For a prime power P^e dividing b, the local sum is phi(P^e) if P^e divides l, -P^(e-1) if v_P(l)=e-1, and zero otherwise; multiplication across primes gives c_b(kv) nonzero exactly when C|kv, i.e. K|k. At k=K the coefficient is therefore nonzero unless q|K. This proves necessity.

For example q=7,b=49 and gcd(v,7)=1, the 42 reduced centers have exactly six bad outsider phases for almost every common shift. If v is divisible by seven, exact uniformity fails. The conductor reads the prime-power depth and the outsider valuation, not merely the denominator or the number of centers. It is an exact mark-retaining resonance cancellation; it does not imply joint independence of two outsider indicators.

## Exact integer replay

First compare the clipped expression against literal reduced-grid antiderivatives and verify its error bound for q=2..15,b=1..60 and ten clock values, three radii: 25200 comparisons, 22050 with b>=q, 23157 odd quotient constituent counts and 7833 exact zero-remainder constituents. Then enumerate every phase-wall cell for 4320 (q,b,v) cases and verify the exact conductor criterion: 217 constant cases, 140823 cell comparisons. All arithmetic in these bounded tests is exact safe-integer arithmetic.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function mu(a){let m=1;for(let p=2;p*p<=a;p++)if(a%p===0){a/=p;m=-m;if(a%p===0)return 0;while(a%p===0)a/=p}return a>1?-m:m}
function F(x,D,h){let k=Math.floor(x/D),r=x-k*D;return 2*h*k+Math.min(r,h)+Math.max(0,r-D+h)}
let checks=0,large=0,odd=0,zero=0;
for(let q=2;q<=15;q++)for(let b=1;b<=60;b++)for(let v of [1,2,3,5,7,12,17,32,61,103])for(let l of [1,3,17]){
 let D=2*q*b*l,h=D/(2*q),R=v*q,dir=0,phi=0,agg=0,B=0;
 for(let a=0;a<b;a++)if(gcd(a,b)===1){let X=v*a*D/b;dir+=F(X+R,D,h)-F(X-R,D,h);phi++}
 for(let d=1;d<=b;d++)if(b%d===0){let c=mu(b/d),g=gcd(v,d),n=d/g,m=Math.floor(n/q),r=n%q,theta=m%2?D/2:0,hs=D*r/(2*q);agg+=c*g*(b*2*m*R+2*(b/n)*(F(theta+n*R,D,hs)-F(theta,D,hs)));B+=Math.abs(c)*g*(b/n)*r*(q-r);if(c&&m%2)odd++;if(c&&!r)zero++}
 if(agg!==dir*b||Math.abs(q*dir-2*R*phi)*b*q>D*B)throw Error(JSON.stringify({q,b,v,l,dir,agg,B}));checks++;if(b>=q)large++;
}
return{checks,large,odd,zero}
```

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function rad(b){let r=1;for(let p=2;p*p<=b;p++)if(b%p===0){r*=p;while(b%p===0)b/=p}return r*b}
let cases=0,constant=0,checks=0;
for(let q=2;q<=10;q++)for(let b=1;b<=60;b++)for(let v of [1,2,3,5,7,12,17,32]){
 let den=2*q*b,h=b,A=[];for(let a=0;a<b;a++)if(gcd(a,b)===1)A.push(v*a*2*q%den);
 let cuts=[0,den];for(let X of A)for(let sign of [-1,1])cuts.push(((-X+sign*h)%den+den)%den);cuts=[...new Set(cuts)].sort((a,b)=>a-b);
 let first=null,eq=true;for(let i=0;i+1<cuts.length;i++){let t=cuts[i]+cuts[i+1],count=0;for(let X of A){let u=(2*X+t)%(2*den);if(u<2*h||u>2*den-2*h)count++}if(first===null)first=count;else if(count!==first)eq=false;checks++}
 let M=b/rad(b),pred=(M/gcd(M,v))%q===0;if(pred!==eq||eq&&first*q!==A.length)throw Error(JSON.stringify({q,b,v,M,pred,eq}));cases++;if(eq)constant++;
}
return{cases,constant,checks}
```

Archive links: [finite Frobenius/rotation profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c). The Sierpinski [signed-order block decoder](https://github.com/eliottcassidy2000/each-problem/commit/ad332914a89597ad6799886d41c31e5fe73086e7) shares the need to retain actual prime-power conductors, but no implication between the two conjectures follows.

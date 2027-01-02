# Local-to-global lifting for divisor-gap sets, including all order digits at once

The [single-mark lower bound on covering primes](https://github.com/eliottcassidy2000/each-problem/commit/663ad2ba8de4dca20bcaf18922c7f99907cab317) has an exact realization as a packing of actual positive terms **even keeping the numerical gap-divides-both-offsets constraint**. The lift works for arbitrary prescribed residues and yields a color criterion for composite anchors, extending the [simultaneous rough-order construction](https://github.com/eliottcassidy2000/each-problem/commit/eb402a145419289e42a40cda115787f3dde1ad51). No prime witness is asserted.

## 1. The lifting theorem

Fix $D\ge1$ and a finite list of residues $r_i$ modulo D, repetitions allowed. There exist increasing positive integers $b_i$ in precisely these residues, in the given order, with
$$b_j-b_i\mid b_i\qquad(i<j)$$
if and only if **no nonzero residue modulo any prime power dividing D occurs twice**. Equivalently $\gcd(D,r_i-r_j)\mid r_i$ for each pair. The lifts may be made arbitrarily large.

Necessity follows by reduction. For sufficiency construct a prefix and let M be the lcm of D and its numerical gaps. Suppose residue r is next. Choose a trial integer x beyond all current points, with the required residue modulo D. Impose also this convention on every prime-power component of M:

* if the new r is zero on the corresponding component of D (including an absent component), lift it to zero on the full component of M;
* otherwise choose any lift.

This is possible by CRT. With $Q=\mathrm{lcm}_i(x-b_i)$, the key fact is $\gcd(M,Q)\mid x$. For if a prime power dividing both detects an old point congruent to x, then on the smaller common precision with D the residue must be zero by hypothesis. A precision higher than the D-component is then covered by the zero-lift convention.

Translate **the entire enlarged list**, including x, by one nonnegative t with
$$t=0\bmod M,\qquad t=-x\bmod Q.$$
This system is consistent by the key fact. All old gaps and all prescribed residues are preserved. Every new gap divides the translated new point and hence also the old endpoint. Repeat. At the end a common multiple of all gaps and D can be added freely. No need to see any primes in future sequence terms. The proof permits repeated zero labels.

One can choose x at most M beyond the current maximum and t below the new lcm. After i points, the maximum is then at most $2iM_i$, where $M_i$ denotes the current lcm. Thus $M_{i+1}\le M_i((2i+1)M_i)^i$, so $\log(2M_s)=O(s!\log(2D))$ by division by $(i+1)!$ and summation. This bound concerns exponents, not the enormous terms.

## 2. Exact prime-anchor capacity

Fix a signed exponent s. Write A(s) for the odd numerator of $1+k2^s$ with k positive odd (remove all twos if s=0). Suppose A(s) is an odd prime P with $D=\mathrm{ord}_P(2)$. For a divisor-gap lift b, any common prime of two terms at $s+b_i,s+b_j$ has order dividing their gap, hence both offsets. It therefore divides A(s). Conversely P hits an offset exactly at zero mod D. Make all exponents positive by a final common shift as above.

The maximum number of pairwise coprime terms of this **anchored divisor-gap form** is exactly
$$1+\sum_{q^a\parallel D} a(q-1).$$
For each q-component a nonzero offset uses one first nonzero digit token $(q,j,h)$ where $0\le j<a$ and $1\le h<q$. The token cannot be repeated by the lifting criterion, and at most one offset is zero modulo D. For equality use the zero class and one class for each token, equal to $hq^j$ on its own component and zero everywhere else. **All** these classes meet the criterion simultaneously. This is not an upper bound on unrestricted exponent sets.

Example: $k=11,s=-1,P=13,D=12$. The five offsets 216,220,222,224,225 lift 0,4,6,8,9. The actual terms at 215,219,221,223,224 are pairwise coprime. A bound using only one prime power would give three.

For the first four signed primes in the [checked table](https://github.com/eliottcassidy2000/each-problem/commit/663ad2ba8de4dca20bcaf18922c7f99907cab317), the corresponding sizes are 9,587,745; 1,794; 549; 2,130. The gain here is exact realization with the stronger gap constraint, not a best unrestricted packing record for each row.

## 3. Composite anchors: a finite exact optimization

For each odd prime p of A(s) put $d_p=\mathrm{ord}_p(2)$, take D the lcm of these orders, and give p the set of tokens
$$E_p=\{(q,j,h): 0\le j<v_q(d_p),\;1\le h<q\}.$$
A pack of m under the same gap constraint exists **iff** tokens can be colored with m colors so every $E_p$ sees at least m−1 distinct colors. Unused colors and tokens are allowed.

Indeed label the offsets by colors and assign their first nonzero digits to them. No token repeats. At most one offset can be zero modulo any $d_p$, giving necessity. Conversely, for each color and q keep only the shallowest assigned q-token, breaking ties arbitrarily. All $E_p$ have nested initial levels on this coordinate, so this loses no incidence with a color. Use its single nonzero digit on that coordinate, or zero if absent. The lifting theorem applies, and two lifted terms sharing p would require two colors missing from $E_p$. No outside prime can occur twice. If one wants the zero offset class present, reserve that color and require all remaining colors on every edge.

For example, with two anchor primes the optimum is $1+\min_p |E_p|$: give distinct colors to the common tokens and fill each private side separately, leaving one color reserved. In general a sufficient criterion for m≥3, reserving a zero color, is
$$ (m-1)\sum_{p\mid A(s)} (1-1/(m-1))^{|E_p|}<1.$$
Assign each token independently to one of m−1 colors and union-bound missing incidences. This can combine many small order components. It does not establish arbitrarily large packings for any of the five open rows.

## 4. Small replay

This JavaScript uses BigInt. To implement the zero-lift convention without listing primes of M, let $g=\gcd(D,r)$ and remove from $M/g$ every prime dividing $D/g$ by repeated gcd. Multiply what remains by g to get m. Then $\gcd(m,D)=g$ and x is chosen zero mod m and r mod D. Residues are nonnegative. The final assertions check the literal gaps.

```js
const lift=(D,rr)=>{D=BigInt(D);
function gcd(u,v){return v==0n?u:gcd(v,u%v)}function lcm(u,v){return u*v/gcd(u,v)}function inv(a,b){let x=1n,y=0n,m=b;
while(b){let q=a/b;
[a,b]=[b,a-q*b];
[x,y]=[y,x-q*y]}if(a!=1)throw Error("bad");
return (x%m+m)%m}let M=D, B=[];
for(let r0 of rr){let r=BigInt(r0);
let g=gcd(D,r),m=M/g;
while(gcd(m,D/g)>1n)m/=gcd(m,D/g);
m*=g;
let x=m*((r/g)*inv(m/g,D/g)%(D/g));
if(B.length&&x<=B.at(-1))x+=((B.at(-1)-x)/M+1n)*M;
let Q=B.reduce((q,b)=>lcm(q,x-b),1n);
let c=gcd(Q,M);
if(x%c)throw Error("bad q");
let t=M*((Q/c-(x/c)*inv(M/c,Q/c)%(Q/c))%(Q/c));
B=[...B,x].map(y=>y+t);
M=lcm(Q,M);

if(B.some((a,j)=>B.slice(0,j).some(b=>b%(a-b))||a%D!=rr[j]))throw Error('bad!!')}return B.map(String)};
const check = (x) => {if(!x) throw Error("check")};
const b=lift(12,[0,4,6,8,9]).map(BigInt);
check(b.join()==="216,220,222,224,225");
function gcd(a,b){return b===0n?a:gcd(b,a%b)}
const terms=b.map(v=>11n*2n**(v-1n)+1n);
check(terms.every((a,i)=>terms.slice(0,i).every(v=>gcd(a,v)===1n)));
let count=0;
for(let D=2;D<=18;D++)for(let i=0;i<D;i++)for(let j=0;j<D;j++)for(let k=0;k<D;k++){
 const a=[i,j,k];
 if(a.every((x,h)=>a.slice(0,h).every(y=>{
   for(let d=2;d<=D;d++)if(D%d==0&&(x-y)%d==0&&x%d)return false;
   return true;
 }))) {lift(D,a); count++}
}
check(count===12584);
```

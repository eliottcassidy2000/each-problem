# S159: quadratic-size strong square-sum Zeckendorf code by nested triangular seams

Status: proved actual strong tournaments on consecutive positive integer labels, with every backward edge joining a pair of square sum, and injective Hamilton-count encoding. The count is not generally the encoded integer. [S159 strong square-sum code](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/heaps/NOTE.md) uses an adaptive endpoint and proves O(log⁴ N) order; [S160](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session160_ordered_programs_20261103/adaptive_codes/NOTE.md) and [S165](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/geometric_carry/STRONG_ZECKENDORF.md) reach quadratic size without preserving square-sum labels. Here the quadratic bound retains the geometric constraint. We use the literal S158 attachment lemma and generalize its interior. No literature novelty claim.

## 1. A one-end attachment with arbitrary internal tournament

Take a strong T on [1,u] with the S158 endpoint hypothesis: u has exactly one outgoing arc to a lower vertex p, and T−u has no Hamilton path ending at p. Add nonempty interior tournament I on u+1,...,v−1 and new top vertex v. Orient all arcs between old and interior forward, all I→v, and all old→v except v→u.

Then
 H(T′)=H(T)(H(I)+F₂(I)),
where F₂(I) counts ordered covers of I by two directed paths with empty paths permitted.

Without v→u the entire old tournament precedes the interior and v, giving H(T)H(I). With v→u, delete the new labels. The only potentially invalid projected adjacency is p,u; if it occurs, u must be last (its only old outneighbor p has already been used). This would yield a path in T−u ending at p, excluded. Every projection is therefore an actual Hamilton path of T. Its portion before u can be followed by any first interior directed path, then v,u, and its portion after u, followed by the second interior directed path. The two interior paths partition I; no other placement is possible because all old vertices dominate I and v→u is the sole return across the seam. Empty paths are allowed. Conversely each such choice is valid. This proves the product. Strongness follows from u→i→v→u for every interior i, joined to old T. The next top vertex has exactly one backward outedge v→u and T′−v has no path ending at u since all interiors are beaten by all old vertices and cannot move back to them. Thus the interface closes unchanged.

This multiplier is exactly the [archived S159 triangle substitution](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session159_constructions_20261103/profile_operator/NOTE.md), h(G(I))=H(I)+F₂(I). The entire proof here keeps the actual shared endpoint.

## 2. Fixed arithmetic endpoints and a one-bit interior

Put T_l=l(l+1)/2, u=T_l, v=T_(l+1). The interval contains l interior vertices, and u+v=(l+1)². Its outer backward arc v→u is always permitted.

If I is transitive, its multiplier is 1+2^l. If l≥5 is odd, the midpoint m=(u+v)/2 is integral, and m−1,m,m+1 all lie in the interior. Reverse just (m+1)→(m−1) in I, making a single central triangle with all other arcs forward. Its end labels satisfy (m−1)+(m+1)=(l+1)², so the *inner* backward edge hits the very same square as the outer one. The interior is an ordinal sum of singletons and a triangle, hence H(I)=3 and F₂(I)=12·2^(l−3)=3·2^(l−1). Its multiplier is therefore

 3(1+2^(l−1)).

The two choices are an honest factor pair 1+2^l versus 3(1+2^(l−1)); the factor 3 is the triangle and the shift l→l−1 is literal endpoint geometry.

## 3. Injection and height decoding

For a binary word b₁,...,b_t (arbitrary, including leading zeros), start at the directed triangle on labels 1,2,3. Add **every** triangular interval with l=2,...,2t+3 consecutively. The t data intervals have l=2i+3, i=1,...,t (5,7,...,2t+3). Reverse the inner arc iff b_i=1; all nondata interiors stay transitive. No gaps in the outer chain, so the tournament is strong. Its exact order is

 T_(2t+4)=(2t+4)(2t+5)/2=2t²+9t+10.

Let B_t be the set of data indices, S_t=Σ_(l=2)^(2t+3) l, S_D=Σ_(l∈B_t) l, c=Σ b_i. By the attachment theorem,

 H=3^(c+1) ∏_(l=2)^(2t+3) (1+2^(l−b(l))),
where b(l)=0 on nondata indices. Define L_t=3·2^S_t. Each exponent e=l−b(l) is at least 2 and has multiplicity at most two, so ∏(1+2^(−e)) ≤ exp(2 Σ_(e≥2)2^(−e))=e<3. Consequently

 L_t ≤ H < 3 L_t (3/2)^t < L_(t+1),

the last inequality since L_(t+1)/L_t=2^(4t+9). Hence the integer H itself identifies t.

Divide out the known nondata factor D=3∏_(l∉B_t)(1+2^l), yielding V=H/D. Now all data exponents are distinct, at least 4, and

 V=2^S_D (3/2)^c ∏_(i=1)^t (1+2^(−(2i+3−b_i))).

The last product is bounded above by exp(Σ_(e≥4)2^(−e))=exp(1/8)<3/2. Therefore the disjoint half-open multiplicative bands with lower endpoints 2^S_D(3/2)^c identify the unknown count c exactly (only integer comparisons are needed). Divide by 3^c. The smallest exponent of the remaining product is ν₂(product−1), since all exponents are distinct. Peel off its factor and repeat. Each exponent lies in the separate two-position interval {2i+2,2i+3}, recovering its bit. The empty word is uniquely recovered for t=0. This encodes *every* finite binary word including its length; standard binary expansions give O(log²(N+2)) vertices for integers. The same construction on the canonical Zeckendorf digit words gives a literal strong square-sum Zeckendorf code with the same quadratic order in the digit length, improving the quartic label budget of S159. It does not rely on a prime divisor or on factoring the products into primes.

Inside this triangular architecture, using at most the one designated inner triangle at every other interval, the order is indeed quadratic in the number of available data bits: the first t usable odd intervals consume exactly T_(2t+4) labels. This is not a lower bound for arbitrary square-sum tournament encodings.

## 4. Exact controls

26 independent subset-endpoint-DP checks for individual wrappers and their attachments, k=2..12 and k=2..8 respectively, testing the plain and inner-triangle variant when parity permits. Separately checked all 16,383 binary words of lengths 0..13 for integral backward-edge square sums, disjoint height bands, correct weight decoding, all exponent decodings and no collisions, using BigInt. This second check does not enumerate all Hamilton paths of the large chain; the product proof supplies their exact count. A standalone reproduction:

```js
let tests=0;
function H(n,back){
 let out=Array(n).fill(0);
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
  if(back.some(([a,b])=>a===j&&b===i))out[j]|=1<<i;
  else out[i]|=1<<j;
 let dp=new Float64Array((1<<n)*n);
 for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;
 for(let S=1;S<(1<<n);S++)for(let i=0;i<n;i++){
  let x=dp[S*n+i];if(!x)continue;let rem=out[i]&~S;
  while(rem){let b=rem&-rem;rem-=b;let j=31-Math.clz32(b);
    dp[(S|b)*n+j]+=x}
 }
 let a=((1<<n)-1)*n;return dp.slice(a,a+n).reduce((x,y)=>x+y,0);
}
for(let k=2;k<=12;k++)for(let b of k%2?[0,1]:[0]){
 let back=[[k+1,0]];if(b)back.push([(k+3)/2,(k-1)/2]);
 if(H(k+2,back)!==(b?3*(1+2**(k-1)):1+2**k))throw Error("wrapper");
 tests++;
}
for(let k=2;k<=8;k++)for(let b of k%2?[0,1]:[0]){
 let back=[[2,0],[k+3,2]];if(b)back.push([2+(k+3)/2,2+(k-1)/2]);
 if(H(k+4,back)!==3*(b?3*(1+2**(k-1)):1+2**k))throw Error("attachment");
 tests++;
}
let seen=new Set();
for(let t=0;t<=13;t++)for(let word=0;word<2**t;word++){
 let S=0,Sd=0,h=3n,D=3n,E=[],c=0;
 for(let l=2;l<=2*t+3;l++){
  S+=l;let marker=l>=5&&(l%2),b=marker?((word>>((l-5)/2))&1):0;
  h*=BigInt(b?3:1)*(1n+(1n<<BigInt(l-b)));
  if(marker){Sd+=l;c+=b;E.push(l-b)}
  else D*=1n+(1n<<BigInt(l));
  let u=l*(l+1)/2,v=(l+1)*(l+2)/2;
  if(!Number.isInteger(Math.sqrt(u+v)))throw Error("outer");
  if(b){let m=(u+v)/2;if(!Number.isInteger(m)||m-1<=u||m+1>=v||
     !Number.isInteger(Math.sqrt((m-1)+(m+1))))throw Error("inner")}
 }
 let low=3n*(1n<<BigInt(S));
 if(!(low<=h&&h*2n**BigInt(t)<3n*low*3n**BigInt(t)))throw Error("height");
 let V=h/D,left=(1n<<BigInt(Sd-c))*3n**BigInt(c);
 if(!(left<=V&&2n*V<3n*left))throw Error("weight band");
 let v=V/(3n**BigInt(c)),rec=[];
 while(v>1n){
  let f=v-1n,k=0;while(f%2n===0n){f/=2n;k++}
  let fac=1n+(1n<<BigInt(k));if(v%fac)throw Error("factor");v/=fac;rec.push(k);
 }
 if(String(rec)!==String(E)||seen.has(String(h)))throw Error("decode");
 seen.add(String(h));
}
console.log(tests,seen.size); // 26 16383
```

## 5. Connections

* [S147 square-sum triangle volume](https://github.com/eliottcassidy2000/each-problem/commit/9a4bb7783d4c7320be2359d9b7c9a44967369502): two nested arcs in the same square-sum matching are NOT a triangle of the undirected square-sum graph. The middle tournament triangle uses another forward edge; retain the distinction.
* [S148 Pell plateau endpoint law](https://github.com/eliottcassidy2000/each-problem/commit/868665a3f3d7a73113dc0e8681449bc6d523fae8): here triangular adjacent endpoints replace adaptive square-root excursions, removing their quartic growth.
* [S156 feedback occupancy](https://github.com/eliottcassidy2000/each-problem/commit/ac0e45fdf1ab3a32c464f269a654d865cf43fc21): outer seam power-of-two occupancy and inner directed triangle trade a binary factor for a ternary factor.
* [Peer Heraclitus outer chord wrapper](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/research/heraclitus-outer-chord-triangle-wrapper-sharp-modular-state.md) identifies the full reverse matching with nested triangle wrappers. Here only the outer and optional central matched arcs are flipped; the unused interior matching allows a controlled binary digit.
* [Peer S216 permanent receiver](https://github.com/eliottcassidy2000/each-problem/commit/a81ab2899bf4e5cd8605c38874c87939a62ff032): the full slot profile can carry a square matrix, while this exact two-slot interface deliberately compresses to one arithmetic digit. Both are physical tournament constructions, not general arithmetic evaluation shortcuts.

Open: allow more interior matching reversals per triangular interval and prove an improved bit/vertex ratio with exact decoding; the present single selected central triangle achieves quadratic size without sacrificing square-sum labels. All counts still divisible by three; not unrestricted Chan–Pak coverage.

# Transfer 178 — S240: exact characteristic-p digit transfer for constant-term generating functions

Source [Boxeph S240 historical heading](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/SESSION-LOG-HISTORICAL-2026-07-22-23-UNBOUNDED.md#L466). The characteristic-zero generating-function implication is elementary; in characteristic p the moment sequence has a different, exact finite carry architecture.

Let F have characteristic p (prime), f(z)=Σ c_q z^q, charges in [-M,N] with M,N≥0. For 0≤b<p define a (M+N+1)-state matrix T_b indexed by carries c,c'∈[-M,N], with entry [z^(p c'−c)] f(z)^b. For m=Σ b_i p^i, Frobenius gives
 CT(f^m)=e_0^T T_{b_0} T_{b_1}^{(p)}···T_{b_(l−1)}^{(p^(l−1))} e_0,
where superscripts apply Frobenius to every entry, and digits are read least significant first. Indeed expand f^m as ∏ (f^b_i)^(p^i); a choice of exponent q_i in digit i must satisfy ∑p^i q_i=0. Set c_0=0 and c_(i+1)=(c_i+q_i)/p. Exactly the integral carries ending at c_l=0 give total charge zero. Each integer carry stays within [-M,N] because each q_i lies in [−(p−1)M,(p−1)N]. This is a literal finite state transfer, including cancellations, not a model of the nonzero coefficients as independent. Over F_p the matrices are untwisted.

This is an exact base-p automaton analogue of the archived generating function. In particular CT(f^(p^i))=CT(f)^(p^i), so powers of p are not a general detection bank. Example in F2: f=z+z^-1 has all positive moments zero, although the support straddles zero; the central binomial coefficients are even. The characteristic zero theorem does not extend unchanged. The next note gives a finite universal characteristic-p *decision* bound.

## Replay and a specialization caveat

The following independent comparison used 75 finite-field polynomials for p=2,3,5, expanding every moment through the universal bound and comparing the digit carry read. 18,050 moment comparisons agreed; 67 boards had a surviving positive moment.

```js
let tests=0,decision=0,seed=20261227,rng=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
for(const p of [2,3,5])for(let t=0;t<25;t++){
 let M=1+rng()%2,N=1+rng()%2,D=M+N+1;if(p===5&&D===5){N=1;D=M+N+1}
 let c=Array.from({length:D},()=>rng()%p),max=p**D-1,poly=new Map([[0,1]]),pow=[new Map([[0,1]])];
 const mul=(a,b)=>{let z=new Map();for(let [i,x] of a)for(let [j,y] of b)z.set(i+j,((z.get(i+j)||0)+x*y)%p);return new Map([...z].filter(x=>x[1]))};
 let f=new Map(c.map((v,i)=>[i-M,v]).filter(x=>x[1]));for(let b=1;b<p;b++)pow[b]=mul(pow[b-1],f);
 let hit=0;for(let m=0;m<=max;m++){let v=Array(D).fill(0);v[M]=1;let b=m;while(b){let digit=b%p,w=Array(D).fill(0);for(let x=-M;x<=N;x++)for(let y=-M;y<=N;y++)w[y+M]=(w[y+M]+v[x+M]*(pow[digit].get(p*y-x)||0))%p;v=w;b=Math.floor(b/p)}if(v[M]!==(poly.get(0)||0))throw Error("mismatch");if(m&&v[M]&&!hit)hit=m;poly=mul(poly,f);tests++}decision+=+(hit>0)
}console.log(tests,decision);
```
A specialization beyond the generic support obstruction exists already in characteristic 2: h=z+z^-1 has all positive moments zero, hence f=h+h²=z+z^-1+z²+z^-2 also has all positive moments zero (any positive power of f is a polynomial in h with no constant term). Its support mixes even and odd charges, so the generic criterion would predict a nonzero moment. This is why exact coefficient-sensitive carry matrices remain necessary even with the sharp support-only classification.

# Sierpiński search: exact Jacobi-conditioned prime-power checkpoint law

This extends Hardy's reported squarefree early-checkpoint model to the *whole gcd distribution*, including repeated prime factors. It complements the [301 index exclusion](https://github.com/eliottcassidy2000/each-problem/commit/d1a8b4f318e0d14c22f2e72b1a53275ea35f7159), the [short power receipt](https://github.com/eliottcassidy2000/each-problem/commit/17b7a1ed1c165c303f026c4fb5bab8e45ea0007d), and the existing explicit height fences. Not a prime occurrence theorem.

Write N=k*2^n+1, odd k, N nonsquare, with prime power factorization product p_i^{e_i}. Write p_i-1=2^{h_i}d_i, f_i=d_i/gcd(d_i,k), odd. Choose an integer H>=max h_i, and an odd multiplier L. For a random uniform unit a with Jacobi symbol -1, put G=gcd(a^(k L 2^H)-1,N). Define r_i=v_{p_i}(G). Then the r_i are independent under this conditioning, and their exact tail laws are

    Pr(r_i >= r) = gcd(f_i,L)/f_i * p_i^{-max(0,r-1-v_{p_i}(L))}
       for 1<=r<=e_i,
    Pr(r_i >= 0) = 1, Pr(r_i >= e_i+1)=0.

Proof. The unit group of an odd prime power is cyclic of order 2^{h_i} d_i p_i^{e_i-1}. It is the direct product of its 2-primary part and odd part. The checkpoint exponent kills all 2-primary parts because H>=h_i. Since p_i does not divide k, the exact kernel fraction modulo p_i^r is

    gcd(2^{h_i} d_i p_i^{r-1}, k L 2^H)/(2^{h_i} d_i p_i^{r-1})
      = gcd(f_i,L)/f_i * p_i^{-max(0,r-1-v_{p_i}(L))}.

Uniform reduction of units from p_i^{e_i} to p_i^r gives the tail. The global Jacobi character depends only on the 2-primary coordinates, and is nontrivial because N is not a square. Conditioning on Jacobi -1 therefore leaves every odd coordinate uniform and jointly independent. In fact the same statement holds after fixing any complete 2-primary coordinate pattern, not necessarily a Jacobi sign. Take differences of tails to obtain the literal probability of every gcd divisor.

Consequences:
- Pr(G=1) = product_i(1-gcd(f_i,L)/f_i).
- Pr(G=N) = product_i[gcd(f_i,L)/f_i * p_i^{-max(0,e_i-1-v_{p_i}(L))}].
- The remaining probability gives a proper nontrivial factor, with its full prime-power exponents determined by the same tails.
- The deterministic multiplier needed to force G=N for *all* units is divisible by J=lcm_i(f_i p_i^{e_i-1}), not the full product I=product_i(f_i p_i^{e_i-1}) (equal to the ordinary Fermat-liar index when every h_i<=n, as in the sieve regime of the five Proth rows). Thus multiple equal cost factors can increase I without increasing the multiplier budget. This is a distinct smoothness register.
- At L=1, Pr(G=N)=1/I, even under Jacobi -1 conditioning. The lower bound I>=303 on the earlier sieve regime is therefore also an exact upper bound 1/303 for this specific event, not merely for an unconditional random Fermat base.

For a prime Proth N and a Jacobi -1 unit, if H<n then the exponent k L 2^H, L odd, cannot send a to 1 mod N (its 2-primary order is 2^n). Thus any G>1 is a sound early composite certificate, including G=N. Together with a certified composite height fence H<n, this gives a valid screening procedure for the five unresolved sequences. If N is a square, detect that separately before sampling Jacobi -1. Uniform-mod-N probabilities should not be attributed to deterministic small bases. Actual detection rate requires the unknown odd-cost factors; this does not provide a new prime.

### Exact replay

Exhaust all odd composite nonsquares N<1000, L in {1,3,15,105}, choose k as the odd part of N-1 and H=max factor height >=1. Compare the full predicted gcd count with all Jacobi -1 units. All 1268 (N,L) cases, 2673 divisor-count comparisons, 244188 literal units, zero discrepancies. The replay includes lower odd-prime-power groups even when the prime-search height fence is not applicable; only the group law is tested there.

```js

const gcd=(a,b)=>b?gcd(b,a%b):a;function fact(N){let a=[];for(let p=3;p*p<=N;p+=2)if(N%p===0){let e=0;while(N%p===0){N/=p;e++}a.push([p,e])}if(N>1)a.push([N,1]);return a}
function v2(x){let h=0;while(x%2===0){x/=2;h++}return [h,x]}
function pow(a,e,n){let r=1;for(;e;e=Math.floor(e/2),a=a*a%n)if(e%2)r=r*a%n;return r}
function jc(a,fs){let s=1;for(let [p,e] of fs)if(e%2){if(pow(a%p,(p-1)/2,p)===p-1)s=-s}return s}
let ncases=0,rows=0,units=0,bad=0;
for(let N=9;N<1000;N+=2){let fs=fact(N);if(fs.length===1&&fs[0][1]===1||fs.every(([p,e])=>e%2===0))continue;let [n,k]=v2(N-1),H=Math.max(...fs.map(([p,e])=>v2(p-1)[0]));let two=2**(fs.reduce((a,[p,e])=>a+v2(p-1)[0],0)-1);
for(let L of [1,3,15,105]){let predicted=new Map([[1,two]]);for(let [p,e] of fs){let [h,d]=v2(p-1),f=d/gcd(d,k),O=d*p**(e-1),v=0,tmp=L;while(tmp%p===0){tmp/=p;v++}let tail=[O];for(let r=1;r<=e;r++)tail.push(O*gcd(f,L)/f/p**Math.max(0,r-1-v));tail.push(0);let next=new Map;for(let [g,ct] of predicted)for(let r=0;r<=e;r++)if(tail[r]>tail[r+1])next.set(g*p**r,ct*(tail[r]-tail[r+1]));predicted=next}
let actual=new Map;for(let a=1;a<N;a++)if(gcd(a,N)===1&&jc(a,fs)===-1){let g=gcd(pow(a,k*L*2**H,N)-1+N,N);actual.set(g,(actual.get(g)||0)+1);units++}for(let g of new Set([...predicted.keys(),...actual.keys()])){rows++;if((predicted.get(g)||0)!==(actual.get(g)||0))bad++}ncases++}}
let res={ncases,rows,units,bad};console.log(res);
```

Prior short-root height-fence and index work remain separate from this exact prime-power distribution. The remaining open obligation is one prime witness for each of k=21181,22699,24737,55459,67607.

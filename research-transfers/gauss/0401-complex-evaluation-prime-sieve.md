# Transfer 401 — Complex evaluation, arithmetic sieve, and order-nine counterexample

Source [KPS S27](https://github.com/eliottcassidy2000/math/commit/a146ff9ba5bff33b661ee08898b8436e61fe4cac). The archive asks whether W(i/2)=0 still characterizes maximizers at 9; it does not. We also derive the full exact odd-prime congruence bank rather than use the complex value as a numerical heuristic.

Recall F_j(r) from [Transfer 392](https://github.com/eliottcassidy2000/each-problem/commit/3b38d2c9ca5495bc3c49149b4846c8633dca41a7): g(t)=sum F_j(r)t^(j+1)/(j+1)!=2tanh(t/2)/(1-2r tanh(t/2)). At r=i/2,
  g(t)=tanh(t/2-i*pi/4)+i=tanh(t)+i(1-sech(t)).
Hence for residual b=n-d, F_(b-1)(i/2) is exactly the b-th derivative of tanh at 0 when b odd, or -i times the b-th derivative of sech at 0 when b even. With D_d the weighted odd-pack defect profile, W(i/2)=sum D_d F_(n-d-1)(i/2). Thus it is an integer when n odd and i times an integer when n even. At even n it cannot vanish: every positive even derivative of sech is an odd integer (the recurrence from cosh(t)sech(t)=1 gives parity by induction), and nonempty pack weights are even. The empty term therefore has odd value after dividing by i.

At odd n>=5 the tangent valuations of [Transfer 400](https://github.com/eliottcassidy2000/each-problem/commit/6e1afae6a4a7ac04f0a700f8368d5b4b3a148671) give
  W(i/2)=2c_n(T) mod4.
Only single spanning cycles survive: any term residual b>=3 pays at least one tangent factor of 2 and one pack factor of 2 (the empty term n>=5 is divisible by 4). In particular odd spanning cycle count excludes a zero.

## All odd primes: periodic residual grades
For odd p put y=e^t and delta=y d/dy on F_p(y). Its p-th power equals delta: it is a derivation by the characteristic-p Leibniz rule, and delta^p(y)=y. The rational functions tanh(t)=(y^2-1)/(y^2+1) and sech(t)=2y/(1+y^2) are regular at y=1 mod p, so their derivatives at 0 are periodic in every positive derivative index with period p-1. Thus W(i/2)/i^(n mod2==0) modulo p is a fixed linear read of the D_d bank grouped by residual b modulo p-1. This is an exact finite observer at every odd prime.

At p=3 all positive odd tangent derivatives equal T_1=1 mod3; all positive even sech derivatives equal E_2=-1 mod3. Consequently the normalized integer complex read is congruent to H modulo 3 for every n. At odd n, W(i/2)=0 forces 3|H. At p=5 the odd tangent derivatives alternate T_1=1 and T_3=-2. Writing B(z)=sum_e D_(2e) z^e, for odd n this gives
  W(i/2) = 2 H + 4(-1)^((n-1)/2) B(-1) mod5.
This is a two-character read of the actual defect profile, not of only the score sequence.

## Exact order-nine regular deck
Every regular 9-tournament deletes at any vertex to a nearly regular 8-tournament (four scores 3 and four scores 4), and conversely each such 8-board has a unique degree-balancing extension: old vertex i beats new vertex iff old score is 3. Thus the complete known 6880-class order-eight census reduces the regular nine scan to 85 rooted cards, not all 2^36 labeled boards.

Across the 85 cards, W(i/2) is positive, min 342 and max 486; NONE vanish. The board with maximum known H=3357, obtained from the order-eight mask 17110116, has W(i/2)=342. This directly answers the archived order-nine question (regardless of whether one assumes global extremality, the known maximum candidate does not vanish).

Replay the entire 85-card extension bank:
```js
function wi(A){let n=A.length,N=1<<n,R=new Float64Array(N*n),I=new Float64Array(N*n);for(let j=0;j<n;j++)R[(1<<j)*n+j]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++){let x=R[s*n+j],y=I[s*n+j];if(x||y)for(let k=0;k<n;k++)if(!(s>>k&1)){let t=(s|1<<k)*n+k,a=A[j][k]?1:-1;R[t]+=a*x-y;I[t]+=x+a*y}}return [A.reduce((a,_,j)=>a+R[(N-1)*n+j],0)/2**(n-1),A.reduce((a,_,j)=>a+I[(N-1)*n+j],0)/2**(n-1)]}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++){let x=d[m*n+i];if(!x)continue;for(let j=0;j<n;j++)if(!(m>>j&1)&&A[i][j])d[(m|1<<j)*n+j]+=x}let h=0;for(let i=0;i<n;i++)h+=d[(N-1)*n+i];return h}
let masks=[137328,17150178,16896226,1708388,20994152,18198726,17641700,170082,17928649,17110369,17633636,1193185,8787297,17086562,8524400,9310564,661604,17117424,16799856,1184112,17944774,16832610,1185121,16848481,17141988,1716578,21256292,16863472,18190662,16879848,17110116,16847976,1193058,8787044,17379938,17142114,17641953,17896273,17395938,17387748,17118433,17109360,21312225,16864481,21058273,17912146,17078372,17912273,17118306,17928396,17896020,17371748,17641826,21312098,16880226,17372001,16847472,17387874,17936586,8786288,9318754,669794,17928522,21058146,1184868,16816232,17920210,17895768,8795361,17379560,8541409,21311720,17142241,21304161,17388001,17380065,16864354,21303908,17912020,17371496,21303656,16880353,8795234,8541282,10367302];
let rows=[];
for(let m of masks){
 let A=Array.from({length:8},()=>Array(8).fill(0)),k=0;
 for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){A[i][j]=(m>>k++)&1;A[j][i]=1-A[i][j]}
 let s=A.map(r=>r.reduce((a,b)=>a+b,0));
 let B=A.map((r,i)=>[...r,4-s[i]]);B.push([...s.map(a=>a-3),0]);
 rows.push([m,H(B),wi(B)[0]]);
}
console.log(rows.length,Math.min(...rows.map(r=>r[2])),Math.max(...rows.map(r=>r[2])),rows.sort((a,b)=>b[1]-a[1]).slice(0,3));
```
The supplied mask list is the nearly regular subset of the previously completed canonical order-8 enumeration, all lex i<j bits in low-to-high order.

Archive lenses: [dc3-dc5 quiver coupling](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [order-nine metagraph metrics](https://github.com/eliottcassidy2000/math/commit/39c9bf983cd270c9b2584754c9d4d867f790fe4b), [sequence breakdown](https://github.com/eliottcassidy2000/math/commit/8f1dd304f7c8920f0d10551d9f9af4d0db988c3f). They separate the coupled defect read, the order-sensitive class count, and a finite periodic coefficient law from global extremality. Peer [Hadamard's substitution congruence](https://github.com/eliottcassidy2000/each-problem/commit/51171b27bbab9bd970f62feaef2e01d57cc1a281) retains the full profile; the prime sieve explains which shadow of it survives this complex evaluation modulo p. No new Hamilton-extremal proof or open-problem solution.

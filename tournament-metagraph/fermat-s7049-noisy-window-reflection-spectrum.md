# S7049 — noisy window transport: exact signed spectrum and a Gaussian mixing threshold

Source package fully read and original replay executed: [README and replay](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_window_memory_and_hidden_lines_20261207). The archive proves finite memory n-2 for the fair framed shift, class nonlumpability at n=4, and all proper-window invisible lines. The following extends the actual framed kernel by independent symmetric noise, not the unmarked metagraph walk.

## 1. Exact signed transfer

Let n>=3 and let E be the free chord bits of a spine-forward n-frame, m(n)=(n-1)(n-2)/2. For each distance d>=2 let rho_d in [0,1] be the survival of a sign in a binary symmetric channel. At each step shift each distance strip of length n-d by one, independently flip each retained bit with probability (1-rho_d)/2, and append an independent fair bit. The outermost blind chord in the edge label is immaterial to the state. Write P for this noisy transition, R for the reflection of position pairs, F for complement of free bits. Stationary law is uniform. P is not reversible but RPR=P^T, while F commutes with P.

For 0<=L<=n-2 put r=n-L. On the overlap suffix of the input frame there are r-d bits at distance d (2<=d<r). Exactly these bits survive, with independent final correlations a_d=rho_d^L (at L=0, a_d=1 even when rho_d=0); all other output bits are fair independent. This follows by disjoint tracks of the independent channel coins. Consequently P^L R is symmetric; on the suffix Walsh characters chi_S it sends chi_S to w(S) chi_{R_r S}, where R_r is reflection of that suffix and w(S)=product over chords in S of a_d. On any Walsh character meeting the discarded positions it vanishes. This description accounts for all eigenvalues: a fixed subset S gives +w(S); a two-element orbit of subsets gives +w(S), -w(S), with F/parity equal to (-1)^|S| on both. If some a_d=0, their zero weights just contribute further zero eigenvalues. The singular values of P^L are the absolute values of this spectrum, since R is orthogonal.

Let f_d=(r-d) mod 2, b_d=floor((r-d)/2). Thus
```
tr(P^L R)   = product_d (1+a_d)^f_d (1+a_d^2)^b_d,
tr(P^L R F) = product_d (1-a_d)^f_d (1+a_d^2)^b_d.
```
Indeed a fixed subset chooses either neither or both bits from each exchanged pair and chooses each singleton freely. With the F-even and F-odd projectors (1+-F)/2, their respective signed traces are half the sum and difference. At rho=1, the first trace is exactly the number of blue length-r framed states, the second vanishes for r>=3 because the outer chord is fixed. This is a literal reflection seam interpretation; at r=2 the one remaining constant mode has trace one in both expressions. At L>=n-2 the kernel is the uniform projector and has no remaining ordinary memory.

The overlap weights imply the exact pointwise divergence versus uniform, for every start x:
```
chi^2(P^L(x,.),U) = product_(2<=d<r) (1+a_d^2)^(r-d)-1,
I(X_0;X_L) = sum_(2<=d<r) (r-d)[1-h_2((1-a_d)/2)] bits
```
where the second expression takes uniform X_0; h_2 is binary entropy. Both follow by independence of the named coordinates, not by assuming independence of unmarked tournament classes.

## 2. Gaussian cutoff before the last live bit

Fix a common 0<rho<1, put N=m(n-L) while L<=n-2, and set a=rho^L. For a deterministic start, multiply the signs of surviving bits by the known start signs. The likelihood ratio relative to stationarity then is product_{i=1}^N (1+a Z_i), with independent uniform signs Z_i under the stationary law. Thus the exact TV is independent of start; it is the TV between Bin(N,(1+a)/2) and Bin(N,1/2).

For sequences n,L with a->0 and N a^2->lambda in (0,infinity), the log likelihood under stationarity is
```
(N/2)log(1-a^2) + atanh(a) sum_i Z_i
```
and converges by the ordinary fair-bit CLT to Normal(-lambda/2,lambda). The likelihoods have bounded second moment (1+a^2)^N, so are uniformly integrable. It follows that TV -> 2 Phi(sqrt(lambda)/2)-1, where Phi is the unit normal CDF (integrate the lognormal likelihood on the side it exceeds 1). If Na^2->0, chi-square gives TV->0; if Na^2->infinity, a threshold halfway between the means of the two binomials separates by Chebyshev, TV->1.

In particular the cutoff is at L*=log(n)/|log rho|, with bounded integer-time window. To avoid a spurious continuous-time claim on integer clocks, along subsequences L-L*->c, lambda=(1/2)rho^(2c); the limiting profile is 2 Phi(rho^c/(2 sqrt(2)))-1. The exact forget-time remains n-2, much later than the logarithmic mixing scale. This is a different mechanism from the peers' [rare location exchange](https://github.com/eliottcassidy2000/each-problem/commit/90307b35bf53493c129061085cabfe181f989d4a): here the final binomial register follows from independent named tracks, not a coupling to a Johnson chain.

## 3. A hidden-line score obstruction that does not work

In the archive's invisible-black family choose the canonical representative with longest chord backward, chord (0,n-2) backward and (1,n-1) forward. Other free bits are distance stripes. At odd n=2h+1, equal triangle count at its two endpoints requires exactly h-1 forward short stripes. Then the scores of t at sites 0,1,n-2,n-1 are h,h+1,h,h-1 respectively. Their scores after off-spine complement are h+1,h-1,h,h. The other interior scores match in reflected pairs summing 2h, since those sites avoid the two disagreement chords. Thus every candidate equal-level invisible-black line has identical complete score multiset at its ends, including after converse. The earlier triangle-level test cannot be sharpened by the unmarked score sequence. A marked triangle-incidence signature can be stronger: the counts surviving the joint multiset of (score, number of incident directed triangles), with converse allowed, at odd n=5,7,9,11,13,15,17,19 are 1,1,1,3,6,7,20,35 of 1,3,10,35,126,462,1716,6435. A finite filter only; no all-order loop exclusion claimed.

## 4. Replay

The original source replay returned its stated order 4--9 wiring table. Independently checked all entries of P^L for n=3,4,5 with rho=1/2, plus both trace identities and chi-square:
```js
for(let n=3;n<=5;n++){
 let e=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)e.push([i,j]);
 let N=1<<e.length,key=(i,j)=>e.findIndex(x=>x[0]===i&&x[1]===j);
 let refl=s=>e.reduce((a,[i,j],k)=>a|((s>>key(n-1-j,n-1-i)&1)<<k),0);
 let A=Array.from({length:N},(_,s)=>Array.from({length:N},(_,t)=>e.reduce((p,[i,j],k)=>p*(j===n-1?.5:((s>>key(i+1,j+1)&1)===(t>>k&1)?.75:.25)),1)));
 let B=Array.from({length:N},(_,i)=>Array.from({length:N},(_,j)=>+(i===j)));
 for(let L=0;L<=n-2;L++){
  let r=n-L,rt=0,ft=0,chi=0;
  for(let s=0;s<N;s++){
   rt+=B[s][refl(s)];ft+=B[s][refl(s)^(N-1)];
   for(let t=0;t<N;t++){
    let p=e.reduce((p,[i,j],k)=>p*(j>=r?.5:((s>>key(i+L,j+L)&1)===(t>>k&1)?(1+2**-L)/2:(1-2**-L)/2)),1);
    if(B[s][t]!==p)throw Error("kernel");
   }
   chi=N*B[s].reduce((p,v)=>p+v*v,0)-1;
  }
  let f=0,b=0;for(let d=2;d<r;d++){f+=(r-d)%2;b+=Math.floor((r-d)/2);}
  let a=2**-L;
  if(rt!==(1+a)**f*(1+a*a)**b||ft!==(1-a)**f*(1+a*a)**b||chi!==(1+a*a)**(f+2*b)-1)throw Error("trace");
  B=B.map(row=>row.map((_,j)=>row.reduce((p,v,k)=>p+v*A[k][j],0)));
 }
}
```

These are all-order formulas in the specified noisy framed model. They neither identify the unmarked class chain nor prove Collatz, Chan–Pak or Rule 30. The next physical question is to derive a sparse observer for the equal-level hidden lines using incident triangles before trying canonical graph isomorphism.

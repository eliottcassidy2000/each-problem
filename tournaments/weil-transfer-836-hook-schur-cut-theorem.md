# Transfer 836 — hook Schur normalization repaired and exact two-path cut theorem

Source [opus S10](https://github.com/eliottcassidy2000/math/commit/df40a033254d77228b5d11be044d17e0691559ac), actual session, hook-analysis and character-table source diff read, including the S9 paper notes embedded in this same receipt. It reports negative middle hooks at order seven, and asks for order eight. The reported negative fraction is a normalization error, not a counterexample to hook positivity. The code explicitly uses p_mu = sum_lambda chi^lambda(mu)/z_mu s_lambda; the correct inverse character expansion of the power sum is p_mu = sum_lambda chi^lambda(mu) s_lambda. The z_mu denominator belongs to the Schur-to-power-sum expansion, not this inverse.

We use the established tournament Rédei–Berge odd cycle packing expansion U_T = sum_{pack} 2^r p_lambda, where lambda has one part for each named vertex-disjoint directed odd cycle of length≥3, plus singleton parts for unused vertices. This is the commutative OCF in the archive (also Irving–Omar). We do not assume the incorrect "associated poset of a tournament": a cyclic tournament is not a poset relation; its SCC quotient forgets the internal arcs.

## Exact all-order hook cut theorem

Let h_j=[s_(n-j,1^j)] U_T for 0≤j<n; put H(S)=number of directed Hamilton paths on the induced subboard, H(empty)=1. Then
```
C_j = sum_(|S|=j) H(S) H(V-S)
(1+z) sum_(j=0)^(n-1) h_j z^j = sum_(j=0)^n C_j z^j
h_j = C_j-C_(j-1)+...+(-1)^j C_0.
```
Proof: the hook character is the trace of the jth exterior power of the standard representation, which is the permutation representation minus its trivial line. On a permutation of odd cycle type lambda its generating polynomial is product_i(1+z^lambda_i)/(1+z). Apply the correct character inversion to the odd cycle packing expansion. Coloring each cycle and singleton one of two colors assigns its whole support to that color; for each color support S its packing weight sums to H(S) by OCF. Therefore the numerator is exactly the stated two-path cut polynomial. In particular h_j integers and palindrome by C_j=C_(n-j).

All-order outer hook positivity: h_0=H≥1. C_j counts permutations having all contacts directed except possibly their jth contact. For interior j write C_j=H+B_j where B_j counts permutations with exactly one backward contact at j. Then h_1=B_1≥0. For n≥3, swap the first two sites of each permutation counted by B_1; the first contact becomes directed and every contact from the third site onward remains directed. The new permutation is counted by C_2 (only its second contact may be wrong), and swapping back is injective. Thus C_2≥B_1 and h_2=C_2−B_1≥0. Palindromicity proves the opposite outer hooks too. This does not settle all internal hooks.

## Exact n≤8 census

Canonical augmentation by adjoining a vertex in every orientation to each exact previous ordinary isomorphism representative gives all classes; canonical keys are full adjacency masks sorted by score, minimized over all permutations within equal-score blocks. Independent direct subset path DP then evaluates every C_j and its alternating differences. At n=7 there are 456 classes and **zero** negative hooks. At n=8 there are 6880 classes and **zero** negative hooks. The only zero in the entire n=2..8 census is the middle hook of the directed triangle. Exact minima at n≥4 are the transitive values binom(n−1,j) for every j. At n=7 the Paley hook vector is (189,126,147,84,147,126,189), not a negative middle coefficient. This follows also from its c3=14,c5=42,c7=24,d33=7: central character values for types (1^7),(3,1^4),(5,1²),(7),(3²,1) are 20,2,0,−1,2, giving 20+56−48+56=84.

|n|classes|minima h_j|maxima h_j|
|---:|---:|---|---|
|3|2|1,0,1|3,2,3|
|4|4|1,3,3,1|5,3,3,5|
|5|12|1,4,6,4,1|15,10,12,10,15|
|6|56|1,5,10,10,5,1|45,33,42,42,33,45|
|7|456|1,6,15,20,15,6,1|189,132,147,154,147,132,189|
|8|6880|1,7,21,35,35,21,7,1|661,531,531,587,587,531,531,661|

For the exact census, 7411 ordinary classes at n2..8 were tested, plus a separate bank of 35,214 labeled cases (all n3..6, deterministic samples n7..13) with no negative hooks. The latter sampling is not all-order evidence.

## Infinite-family consequences and other corrections

If T is an ordered sum of strong components T_i, odd cycle packs cannot cross components, so U_T=product U_(T_i). The hook polynomial of the ordered sum is (1+z)^(r-1) times the product of the component hook polynomials, by the two-path cut formula. Therefore **every tournament whose SCCs have size at most 8 is hook-Schur-nonnegative**, without bound on total order. For c directed triangle components and s singleton components the exact polynomial is 3^c(1+z²)^c(1+z)^(c+s−1) when c+s≥1.

The archive's h-positivity conclusion is true with a simple proof: in any h-nonnegative expansion, every h_lambda with a part≥2 has strictly positive coefficient at p_2 p_1^(n-2), by the usual complete-symmetric expansion. But for a tournament this coefficient is zero from odd cycle vanishing. Therefore h-positive forces the function to be a multiple of h_1^n; the p_1^n coefficient is one. Nontransitive tournaments have a directed triangle, so their p_3 p_1^(n-3) coefficient is positive and h-positivity fails. By omega fixing odd power sums, the same holds for e-positivity. Conversely transitive U=p_1^n is both.

The purported universal negativity of nonhooks is also false. For C3, U=3s_3+3s_(1³). Adjoin two ordered singleton SCCs, multiply by s_1². Pieri yields [s_(3,2)] U=3, a strictly positive nonhook in a nontransitive tournament. The corresponding order-four example already has [s_(2,2)] U=0. This is not a claim of full Schur positivity in general.

## Replay (exact arithmetic)
```js
function hooks(A){let n=A.length,N=1<<n,M=N-1,pc=new Uint8Array(N),P=new Float64Array(N*n),H=new Float64Array(N);H[0]=1;for(let i=0;i<n;i++)P[(1<<i)*n+i]=1;for(let s=1;s<N;s++){pc[s]=pc[s>>1]+(s&1);for(let i=0;i<n;i++)if(s>>i&1){let v=P[s*n+i];H[s]+=v;for(let j=0;j<n;j++)if(!(s>>j&1)&&A[i][j])P[(s|1<<j)*n+j]+=v}}let C=Array(n+1).fill(0);for(let s=0;s<N;s++)C[pc[s]]+=H[s]*H[M^s];let F=[];for(let j=0;j<=n;j++)F[j]=C[j]-(F[j-1]||0);return {C,F,H:H[M]}}
function census(n,prev){let edges=[],index=Array.from({length:n},()=>Array(n).fill(-1));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){index[i][j]=index[j][i]=edges.length;edges.push([i,j])}let bit=(i,j)=>1<<index[i][j],arc=(m,i,j)=>i<j?!(m&bit(i,j)):!!(m&bit(i,j)),score=m=>Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&arc(m,i,j)?1:0).reduce((a,b)=>a+b,0));function canon(m){let d=score(m),groups=Array.from({length:n},(_,s)=>Array.from({length:n},(_,i)=>i).filter(i=>d[i]===s)),ord=[],used=0,best=Infinity,goal=groups.flatMap(g=>g.map(()=>g));function rec(k,mask){if(mask>=best)return;if(k===n){best=mask;return}for(let v of goal[k])if(!(used>>v&1)){let h=mask;for(let i=0;i<k;i++)if(!arc(m,ord[i],v))h|=bit(i,k);ord[k]=v;used|=1<<v;rec(k+1,h);used^=1<<v;}}rec(0,0);return best}
let classes=new Set();for(let m of prev){let base=0,jj=0;for(let i=0;i<n-1;i++)for(let j=i+1;j<n-1;j++){if(m>>jj&1)base|=bit(i,j);jj++}for(let z=0;z<1<<(n-1);z++){let w=base;for(let i=0;i<n-1;i++)if(z>>i&1)w|=bit(i,n-1);classes.add(canon(w))}}
let minima=Array(n).fill(Infinity),maxima=Array(n).fill(-Infinity),zeros=Array(n).fill(0),neg=Array(n).fill(0);for(let m of classes){let A=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i!==j&&arc(m,i,j)?1:0)),F=hooks(A).F;for(let j=0;j<n;j++){minima[j]=Math.min(minima[j],F[j]);maxima[j]=Math.max(maxima[j],F[j]);zeros[j]+=+(F[j]===0);neg[j]+=+(F[j]<0)}}return {classes:[...classes],report:{n,num:classes.size,minima,maxima,zeros,neg}}}
let prev=[0];for(let n=2;n<=8;n++){let R=census(n,prev);prev=R.classes;console.log(JSON.stringify(R.report));}
```

Three archive lenses: [exterior-power ladder](https://github.com/eliottcassidy2000/math/commit/91a7b804c5a415f83884921d024b1a82e0b2c342), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Shannon's [maximal value-run partition](https://github.com/eliottcassidy2000/each-problem/commit/7c367ae11c6c8c513ba877cbdd04d241811247f9) likewise preserves literal cut contacts rather than treating their order as anonymous. Universal internal hook positivity and Chan–Pak remain open here; no claim of a global Hamilton extremum.
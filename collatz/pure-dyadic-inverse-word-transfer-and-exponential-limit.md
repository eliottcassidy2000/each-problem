# Pure-dyadic inverse filter: merged transfer and a sharp exponential limitation

This answers the [prefix-transfer question](https://app.slack.com/archives/C0CR5PHT4LR/p1798290363644429) for the ordinary positive shortcut map. It is a count of exactly the strict-slope exclusions in that test, not of all minimal counterexamples, and not a convergence claim.

Write the prefix endpoint as \((3^a n+c)/2^j\) and keep \(z=c/2^j\bmod3^R\). When \(a\ge r\), the actual endpoint mod \(3^r\) is \(z\bmod3^r\). Let \(D_r(z)\) be shortest inverse shortcut time with exactly r odd inverses, and allow arbitrarily many inverse doublings before them. Starting from the current endpoint, an inverse odd step is \((2u-1)/3\) when integral. Compute the array at level r by taking shortest circular-distance transform along each doubling orbit:
\[
D_r(u)=\min(1+D_r(2u),\,1+D_{r-1}((2u-1)/3)),
\]
where the second expression is available only for \(u\equiv2\bmod3\). An input divisible by 3 has no odd inverse word, and the units form one doubling cycle of length \(2\cdot3^{r-1}\). The order assertion follows from \(4=1+3\) and its successive cube lifts. A reverse scan around the unit cycle twice computes all finite values, since the distance to the next possible odd choice may be reduced modulo the whole cycle. This uses \(O(3^R)\) integer operations across r.

Set \(L_a=\lfloor a\log_2 3\rfloor\), \(\rho_a=a\log_2 3-L_a\), and include r=0 with \(D_0=0\). At fixed a the prefix passes iff \(j\le\min_{r\le\min(a,R)}(D_r(z)+L_{a-r})\). This minimum needs only **two marks per residue** at each truncation \(b=\min(a,R)\): the minimum \(m(z)\) of \(D_r(z)-L_r\), and the largest \(\rho_r\) among its minimizers, denoted \(\beta(z)\). The threshold is exactly
\[
 j\le L_a+m(z)-{\bf1}[\rho_a<\beta(z)] .
\]
The identity follows by carrying the fractional parts in \(L_{a-r}\); a term one or more above the minimum cannot strictly beat the minimum term by this one-bit carry. The comparisons of fractional parts can be done using \(3^a 2^{L_b}\) and \(3^b 2^{L_a}\), not floating point.

At time j merge all surviving words at each state (a,z), transferring their counts along \(z\mapsto z/2\) and \(z\mapsto(3z+1)/2\) respectively, incrementing a only in the odd branch. This exact transfer has \(O(B^2 3^R)\) count operations to depth B instead of a prefix tree, using \(O(B3^R)\) current-state entries, plus the precomputed marks. It reproduces the reported depth 26 and 30 counts and extends the *same* strict filter:
\[
\begin{array}{r|r|r}
B&\text{surviving prefixes at }R=12&\text{merged states}\\\hline
26&606507&149339\\
30&6984381&398463\\
34&85830064&821777\\
36&291053979&1032603\\
38&1038910222&1318477\\
40&3647079549&1546350
\end{array}
\]

## Why bounded memory cannot improve the exponential rate

Write \(P_B\) for the number of word prefixes staying within the pure coefficient-drift fence, so every prefix satisfies \(a\log_2 3-j\ge0\). Let \(F_{B,R}\) be the transfer count above. There is a deterministic sandwich
\[
 P_{B-R}\le F_{B,R}\le P_B\qquad(0\le R\le B).
\]
Indeed prepend R odd steps to *any* pure-drift surviving word of length B−R. The initial all-odd prefix passes because \(D_r\ge r\). It creates a cushion \(R(\log_2 3-1)\), at least every later inverse read's demanded cushion \(r\log_2 3-D_r\) for \(r\le R\). Thus the concatenation passes the entire inverse filter. In particular even if \(R=R(B)=o(B)\), the count has the **same exponential rate as pure drift**. If \(\theta=\log_3 2\), this rate is \(2^{H_2(\theta)}\) for the number of prefixes, or \(2^{H_2(\theta)-1}\) for their proportion. To see the pure rate, count words with at least \(\lceil\theta B\rceil\) odd symbols for the upper bound. At exactly that many, every cyclic orbit has a surviving rotation (start after a lowest partial sum). Losing at most a factor B leaves the same binomial exponential rate. This has no probabilistic assumption about consecutive actual Collatz values; the dyadic word count refers to residue cylinders. The bound leaves room for finite improvements, even subexponential gains, but rules out a better exponential rate by this filter alone at sublinear R.

Three archive connections: [two-block endpoint residual](https://github.com/eliottcassidy2000/math/blob/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe/04-computation/collatz_two_block_parallel_s596.py) keeps the affine carry separate from the multiplier; [sparse carousel defect](https://github.com/eliottcassidy2000/math/blob/3f76ac17a902764040df64505a61fe71f285c75c/research/lagrange-carousel-sparse-defect-square-root-sharp.md) suggests separating a fixed correction from a leading scale; [Jacobsthal recurrence taxonomy](https://github.com/eliottcassidy2000/math/blob/b84afeba39c2e1176522ec348463ce1393e2ee13/04-computation/recurrence_synthesis.py) motivates replacing the literal tree by a weighted transfer.

```js
function coll(B,R){
 const P=[1];for(let i=1;i<=R;i++)P[i]=3*P[i-1]; const M=P[R], inv=[0];for(let i=1;i<=R;i++)inv[i]=(P[i]+1)/2;
 const L=[0],S=[1n]; for(let i=1;i<=B;i++){S[i]=3n*S[i-1];L[i]=S[i].toString(2).length-1;}
 const cmp=(a,b)=>{const x=S[a]<<BigInt(L[b]),y=S[b]<<BigInt(L[a]);return x<y?-1:x>y?1:0;};
 const D=[new Int32Array(1)]; const inf=100000000;
 for(let r=1;r<=R;r++){const m=P[r],len=2*m/3,T=new Int32Array(m);T.fill(inf);
  const pos=new Int32Array(len);let z=1;for(let j=0;j<len;j++){pos[j]=z;z=2*z%m;}if(z!==1)throw Error("orbit");
  let best=inf;for(let j=2*len-1;j>=0;j--){let z=pos[j%len];best++;if(z%3===2){let t=((2*z-1)/3)%P[r-1];best=Math.min(best,1+D[r-1][t]);}if(j<len)T[z]=Math.min(inf,best);}D.push(T);
 }
 const thresholds=[];
 for(let a=0;a<=R;a++){const mr=new Int8Array(M),br=new Uint8Array(M),b=Math.min(a,R);
 for(let z=0;z<M;z++){let x=0,f=0;for(let r=1;r<=b;r++){const t=D[r][z%P[r]]-L[r];if(t<x||(t===x&&cmp(r,f)>0)){x=t;f=r;}}mr[z]=x;br[z]=f;}
 thresholds.push([mr,br]);}
 const allowed=(j,a,z)=>{const [mr,br]=thresholds[Math.min(a,R)];return j<=L[a]+mr[z]-(cmp(a,br[z])<0);};
 const table=[];let A=[new Map([[0,1n]])];
 for(let j=1;j<=B;j++){const V=Array.from({length:j+1},()=>new Map()),add=(a,z,v)=>{if(allowed(j,a,z))V[a].set(z,(V[a].get(z)??0n)+v);};
 for(let a=0;a<A.length;a++)for(const [z,v] of A[a]){add(a,z*inv[R]%M,v);add(a+1,((3*z+1)*inv[R])%M,v);}
 A=V;if([20,24,26,28,30,32,34,36,38,40,44,48,50,56,60].includes(j)){let s=0n,m=0;for(const Z of A)for(const v of Z.values()){s+=v;m++;}table.push([j,s.toString(),m]);}
 }
 return table;
}
console.log(coll(40,12));
```

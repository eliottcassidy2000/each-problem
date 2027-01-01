# S55 continuation — cyclotomic two-port apex law and exact CT13 shell census

Source [KPS S55](https://github.com/eliottcassidy2000/math/commit/29b5fcf2989ffadd8a231c7c2f0a14dbd9e7dac6) asks whether the cyclotomic nearly-doubly-regular families are Hamilton maximizers. Satake's [actual arXiv:2502.12090v1, Theorems 1–2](https://arxiv.org/html/2502.12090v1) establishes the NDR condition and spectrum, not Hamilton extremality. The [prior CT13 comparison](https://github.com/eliottcassidy2000/each-problem/commit/fc2d0fc00c11966bd970aade067fbc9c484a578d) already refutes the proposed all-family maximum. The present independent result concerns the complete one-apex response and connects the recent peer two-port variance law to the cyclotomic geometry.

## All-order two-color law

Let q≡5 mod8 be any prime power, D=C0∪C1 the adjacent quartic classes of F_q^×, and use arcs x→y iff y−x∈D (converse of the source convention; path count unaffected). Put H=H(T). Let W_ij count ordered nonempty two-path covers with first path ending i and second starting j; Q=ΣW_ij. Translation makes every row and column sum Q/q. For apex outneighbor set S of size s, endpoint insertions contribute H by vertex transitivity: the number of original paths starting or ending a given vertex is H/q. Interior insertions contribute Σ_{i∉S,j∈S}W_ij. Thus
H_apex(S)=H+Qs/q−Σ_{i<j∈S}(W_ij+W_ji).

Multiplication by quartic residues is an automorphism. For unordered differences, sign makes C0 and C2 a single orbit, and C1 and C3 a single orbit, because −1 belongs to C2 when q≡5mod8. Therefore the symmetrized two-port count takes just two values A,B on quadratic-residue and nonresidue pairs. If e(S) counts QR edges of the undirected Paley graph induced on S, exactly
H_apex(S)=H+Qs/q−B binom(s,2)−(A−B)e(S).
Both pair colors occur equally at every vertex, so A+B=4Q/[q(q−1)]. This is valid for the entire adjacent-quartic family, not only the NDR cases. The optimal apex of fixed s is whichever extreme QR-edge count the sign of A−B selects (no theorem about that sign for every q). If A=B the shell is constant.

The centered e(S) is the inside sum of symmetric row-zero weights c_ij=1_{QR}−1/2. Thus Var_s(e)= [(s)_2(q−s)_2/(q)_4]·binom(q,2)/4, by grouping pair products with overlap 2,1,0; the adjacent sum is −Σc², disjoint sum Σc²/2. Hence the whole conditional apex variance is (A−B)² times that exact expression. This specializes the general peer's two-port variance law to a literal undirected graph rather than a general hidden weight matrix.

## Exact CT13

With primitive generator 2 the step set is {1,2,3,5,6,9}. Rooted endpoint subset DP independently yields:
H=3,703,011; Q=77,022,738;
W_(0,j), j=1,...,12 = (579630,559758,579630,425972,559758,559758,409582,409582,579630,425972,409582,425972).
A=1,005,602; B=969,340; difference=36,262.
Thus
H_apex(S)=3703011+5924826·s−969340·binom(s,2)−36262·e(S).
Literal common-outneighbor counts are 3 on QR pairs and 2 on nonresidue pairs; the higher codegree color is penalized by the apex. This is an observed exact relation at 13, not a general law linking NDR codegree to the sign.

All 8192 subsets give the following extrema (s≤6; reflect for s>6). Each row has [minimum,maximum, number at minimum,number at maximum]:
0: 3703011,3703011,1,1
1: 9627837,9627837,13,13
2: 14547061,14583323,39,39
3: 18460683,18569469,26,26
4: 21404965,21550013,39,39
5: 23379907,23524955,117,117
6: 24349247,24530557,39,39

At balanced s=6 the QR-edge counts e=5,6,7,8,9,10 have respectively 39,390,429,429,390,39 masks. The fixed-score apex variance is (36262)^2·63/44. Minimum is attained by S={0,1,2,3,4,5}; maximum S={0,1,2,6,7,8}; both verified by a separate full 14-vertex Hamilton subset-DP, together with eight independent constructed apex masks. These are maxima/minima within the *apex extension family*, not all 14-vertex tournaments. At q5 the corresponding constants H=15,Q=90,A=10,B=8 are the small control.

## Replay (integer-valued Double arrays exact here: 14!<2^53)

```js
function qsurvey(n,D){let N=1<<n,all=N-1,A=Array.from({length:n},(_,i)=>D.reduce((s,d)=>s|1<<((i+d)%n),0)),B=Array.from({length:n},(_,i)=>D.reduce((s,d)=>s|1<<((i-d+n)%n),0)),E=new Float64Array(N*n),F=new Float64Array(N*n);for(let i=0;i<n;i++)E[(1<<i)*n+i]=F[(1<<i)*n+i]=1;for(let m=1;m<N;m++){let z=m;while(z){let b=z&-z;z^=b;let i=31-Math.clz32(b);for(let [M,R]of [[E,A],[F,B]]){let t=R[i]&~m,h=M[m*n+i];while(t){let x=t&-t;t^=x;let j=31-Math.clz32(x);M[(m|x)*n+j]+=h}}}}let H=0;for(let i=0;i<n;i++)H+=E[all*n+i];let W=Array(n).fill(0);for(let m=1;m<all;m+=2)for(let j=1;j<n;j++)if(!(m>>j&1))W[j]+=E[m*n]*F[(all^m)*n+j];let sym=W.map((x,j)=>x+W[(n-j)%n]);let Q=n*W.reduce((a,b)=>a+b,0),qr=new Set(Array.from({length:n-1},(_,i)=>(i+1)**2%n)),a=sym[1],b=sym.find((x,j)=>j&&!qr.has(j));let hist={},byS={},err=0;
for(let m=0;m<N;m++){let s=0,qrpairs=0,cut=0;for(let i=0;i<n;i++)if(m>>i&1){s++;for(let j=0;j<n;j++)if(!(m>>j&1))cut+=W[(i-j+n)%n];for(let j=i+1;j<n;j++)if(m>>j&1&&qr.has((j-i+n)%n))qrpairs++}let h=H+cut,expected=H+Q*s/n-(a*qrpairs+b*(s*(s-1)/2-qrpairs));if(h!==expected)err++;let key=s+","+h;hist[key]=(hist[key]||0)+1;if(!byS[s])byS[s]={min:h,max:h,minCount:0,maxCount:0,minQR:qrpairs,maxQR:qrpairs};let o=byS[s];if(h<o.min){o.min=h;o.minCount=0;o.minQR=qrpairs}if(h===o.min)o.minCount++;if(h>o.max){o.max=h;o.maxCount=0;o.maxQR=qrpairs}if(h===o.max)o.maxCount++}return {n,D,H,Q,W,sym,a,b,byS,error:err,hist}}

console.log(qsurvey(5,[1,2]));
console.log(qsurvey(13,[1,2,3,5,6,9]));
function direct14(D,S){let n=14,N=1<<n,all=N-1,A=Array.from({length:n},(_,i)=>i<13?D.reduce((s,d)=>s|1<<((i+d)%13),0)|(!S.includes(i)?1<<13:0):S.reduce((s,j)=>s|1<<j,0));let dp=new Float64Array(N*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(dp[m*n+i]){let h=dp[m*n+i],t=A[i]&~m;while(t){let b=t&-t;t^=b;dp[(m|b)*n+31-Math.clz32(b)]+=h}}let res=0;for(let i=0;i<n;i++)res+=dp[all*n+i];return res}let D=[1,2,3,5,6,9],qr=new Set([1,3,4,9,10,12]),checks=0,lo=null,hi=null;for(let m=0;m<8192;m++){let S=Array.from({length:13},(_,i)=>i).filter(i=>m>>i&1),s=S.length,e=S.reduce((r,i)=>r+S.filter(j=>j>i&&qr.has(j-i)).length,0);if(s===6&&e===10&&!lo)lo=S;if(s===6&&e===5&&!hi)hi=S;if(m%1093===0){let h=3703011+5924826*s-969340*s*(s-1)/2-36262*e;if(direct14(D,S)!==h)throw Error(m);checks++}}text({checks,lo,hi,loH:direct14(D,lo),hiH:direct14(D,hi)});
```

Three lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [score balance](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d), [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0). The recent two-port shell variance and named conditional pair-mean inverse are the methods being extended. No unrestricted P5, asymptotic Hamilton maximality, or Chan–Pak proof follows.
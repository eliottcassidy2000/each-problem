# KP S30: principal-specialization root conjecture fails first at order eight

Historical [kind-pasteur Mar7 S30](https://github.com/eliottcassidy2000/math/commit/09c0aecf4e83b54efa4dec0e71657e76b4012b9f) asks whether the reduced u_T principal-specialization polynomial has all real roots. The answer is NO at n8 (even) and n9 (odd), with explicit STRONGLY CONNECTED examples. The n8 example is particularly instructive because its ordinary cycle-conflict independence polynomial IS real-rooted.

## Exact specialization by excess

Let q be the principal specialization variable (p_l→q for every l), and n=|T|. The odd-cycle expansion for U_T is
u_T(q)=Σ_P 2^|P| q^(n−l(P)+|P|),
over actual disjoint directed odd-cycle packs P with total occupied size l(P). This has parity n, not always odd. Every term has b=n−excess positive and same parity; put m=floor((n−1)/2), e=n−2m∈{1,2}. Then
u_T(q)=q^e Q_T(q²), Q_T(z)=Σ_P 2^|P| z^(m−(l(P)−|P|)/2).
For odd n this exactly matches the archived question Q_T. At even n the natural factor is q² (not q). This deficit aggregation retains number-of-cycles weights here, unlike the occupied-size-weighted D_j in rotation319. In particular Q_T(1)=H(T), but neither is the ordinary independence polynomial in its own variable.

## Literal n8 strong witness (first possible order)

Outgoing masks (bit j means arc i→j on labels0..7):
A=[154,16,155,18,64,31,175,58].
Reachability from every vertex is all eight vertices (mask255), so strong. Exact cycle counts C3=8,C5=24,C7=18; disjoint pair counts D33=6,D35=2. Thus
u_T(q)=q⁸+16q⁶+72q⁴+44q²,
Q_T(z)=z³+16z²+72z+44.
Its discriminant is −26672, so one real and two nonreal roots. Independently the ordinary odd-cycle packing polynomial is I=1+50x+8x², which has discriminant2468>0. The real-rootedness of the latter does not imply principal-specialization real-rootedness, even through the entire claw-free range of n<=8.

The exact exhaustive small check through fixed-Hamilton-backbone boards (covers every tournament isomorphism class by Rédei): n3:2; n4:8; n5:64; n6:1024; n7:32768 boards. Every Q_T has all real roots. The n8 witness proves n8 is the first failure for the parity-correct reduced polynomial. Ordinary I first fails at n9 (as the earlier archive S18 proves).

## Literal odd n9 strong witness

Outgoing masks [322,328,227,485,431,67,16,355,100], all vertex reachability masks511. Cycle counts C3=16,C5=69,C7=169,C9=91; disjoint pair counts D33=42,D35=92; disjoint triangle triples6. Consequently
u_T(q)=q⁹+32q⁷+306q⁵+754q³+182q,
Q_T(z)=z⁴+32z³+306z²+754z+182.
The exact Sturm chain (primitive positive scaling of each remainder; ascending coefficient lists) is
[182,754,306,32,1],
[377,306,48,2],
[884,439,26],
[12038,257],
[-1].
At -infinity the signs are +,-,+,-,- (three variations) and +infinity +,+,+,+,- (one). The last constant implies no repeated root. Thus exactly two real and two nonreal roots. This is an actual ODD strong counterexample to the specific S30 question, not just a parity-adjusted even example.

Appending transitive singleton SCCs multiplies u_T by q and hence adds only zero factors to Q while retaining its existing nonreal roots, proving failure at every order>=8 (strong examples at the two minimal orders above; no strong all-order family asserted here). The two root conjectures are distinct: n8 distinguishes them even though every ordinary cycle-conflict polynomial there is real-rooted.

## Exact replay

Use endpoint subset DP rooted at the lowest cycle vertex, counting every cyclic order on each support; then weighted cycle-defect matching DP. The following functions compute the reduced Q and test all-real roots by exact integer-scaled Sturm division, accounting for repeated roots by the gcd degree:
```js
function deficit(n,A){
 let N=1<<n,F=N-1,pc=new Uint8Array(N),bt=x=>31-Math.clz32(x);for(let i=1;i<N;i++)pc[i]=pc[i>>1]+(i&1);
 const C=new Int32Array(N),D=new Int32Array(N*n);for(let h=0;h<n;h++)D[(1<<h)*n+h]=1;
 for(let s=1;s<N;s++){let h=bt(s&-s);for(let q=s;q;q&=q-1){let i=bt(q&-q),v=D[s*n+i];if(!v)continue;if(pc[s]>=3&&pc[s]%2&&(A[i]>>h&1))C[s]+=v;for(let q=A[i]&~s&~((1<<(h+1))-1);q;q&=q-1){let j=bt(q&-q);D[(s|1<<j)*n+j]+=v}}}
 let m=Math.floor((n-1)/2),p=Array.from({length:N},()=>new Float64Array(m+1));p[0][0]=1;
 for(let s=1;s<N;s++){let bit=s&-s,q=s^bit;p[s].set(p[q]);for(let u=s;u;u=(u-1)&s)if((u&bit)&&C[u]){let k=(pc[u]-1)/2;for(let j=0;j+k<=m;j++)p[s][j+k]+=2*C[u]*p[s^u][j]}}
 return Array.from(p[F]).reverse()
}
function allReal(P){
 const abs=x=>x<0n?-x:x, gcd=(a,b)=>b?gcd(b,a%b):abs(a),trim=a=>{while(a.length&&a.at(-1)===0n)a.pop();return a},prim=a=>{trim(a);let g=a.reduce((z,x)=>gcd(z,x),0n);return g?a.map(x=>x/g):a};
 let A=trim(P.map(BigInt)),B=prim(A.slice(1).map((x,i)=>x*BigInt(i+1))),seq=[A];if(!B.length)return true;seq.push(B);
 while(B.length){let R=A.slice(),b=B.at(-1),g=abs(b),sg=b<0n?-1n:1n;while(R.length>=B.length){let l=R.at(-1),d=R.length-B.length;R=R.map(x=>x*g);for(let i=0;i<B.length;i++)R[i+d]-=sg*l*B[i];R=prim(R)}if(!R.length)break;R=R.map(x=>-x);seq.push(R);A=B;B=R}
 function changes(neg){let prev=0,s=0;for(let p of seq){let v=p.at(-1)<0n?-1:1;if(neg&&p.length%2===0)v=-v;if(prev&&prev!==v)s++;prev=v}return s}
 return changes(true)-changes(false)===P.length-seq.at(-1).length
}
function search(n,limit,seed=1){let r=seed;for(let t=0;t<limit;t++){let A=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){r=(Math.imul(r,1664525)+1013904223)>>>0;if(r>>>16&1)A[i]|=1<<j;else A[j]|=1<<i}let p=deficit(n,A);if(!allReal(p))return {n,t,A,p}}return {n,limit}}
for(const A of [[154,16,155,18,64,31,175,58],[322,328,227,485,431,67,16,355,100]]){
 const P=deficit(A.length,A);console.log(P,allReal(P));
}
for(let n=3;n<=7;n++){
 let free=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)free.push([i,j]);
 let fail=0;
 for(let mask=0;mask<2**free.length;mask++){
  let A=Array(n).fill(0);for(let i=0;i<n-1;i++)A[i]|=1<<(i+1);
  free.forEach(([i,j],k)=>{if(mask>>k&1)A[i]|=1<<j;else A[j]|=1<<i});
  if(!allReal(deficit(n,A)))fail++;
 }
 console.log(n,2**free.length,fail);
}
```

Roots KP S30 principal specialization, S319 defect transform, S326 typed deletion Smith bins, S309 ordinary-root counterexamples. Peer [cyclic blowup homology](https://github.com/eliottcassidy2000/each-problem/commit/3001dd8264a6a1bff91052419fe129350a644ffd) is another case where forgetting named structure changes the invariant even when an original quotient remains faithful; here type counts and excess counts yield demonstrably different root geometry. No claim on RH, ordinary Hamilton coverage, or other open conjectures.

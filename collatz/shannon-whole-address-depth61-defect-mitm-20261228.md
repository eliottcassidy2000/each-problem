# Entire-address no-drop returns: global exclusion through 61 odd transitions

The [depth-50 exact census](https://github.com/eliottcassidy2000/math/commit/42f8a301b2a60f837a64dacc51d1544bca5d1f77) and [depth-57 prefix census](https://app.slack.com/archives/C0CR5PHT4LR/p1798452214507139) extend to depth **61**: still exactly the return (u,r,v)=(47,19,425), multiplier 9, over all positive odd u>1. This covers depths 51–61 by a new exact *defect-position meet-in-the-middle* and a clipped prefix replay. No chosen seed cutoff or general Collatz conjecture result.

## Derivation
Write the odd valuation word k_1,...,k_r, K=sum k_j, e=K-r. Define nondecreasing defect positions 1<=j_1<=...<=j_e<=r by listing j exactly k_j−1 times. Then the affine carry has the exact additive formula
    C = 3^r−2^r + sum_{d=1}^e 2^(d−1+j_d) (3^(r−j_d)−2^(r−j_d)).
Indeed C=sum_{i=0}^{r−1}3^(r−1−i)2^i 2^(# {d:j_d<=i}); each new defect adds its prior power of two to the multiplier in every subsequent term. The inner geometric sum is 2^j(3^(r−j)−2^(r−j)). Unlike a chronological split, split the *ordered defect list* at floor(e/2). Contributions on both sides are independent modulo M=2^(K+1), subject only to the last left position <= first right position.

The depth-50 source derives exact ceilings U(r,K) for u>=100. Use that same formula: h_i=floor(log_2((301/100)^i)); K_i<=min(h_i,K-r+i); C_max=sum_i 3^(r-1-i)2^min(h_i,K-r+i). Let T=2^K,P=3^r and b0 be smallest b>=9, b≡1 mod8 with bT>P. Then U(r,K)=floor(((4C_max+T−P)/(b0 T−P)−1)/4). The positive residual follows from the positive affine address offset. No-drop is essential to the bound.

For r=51,...,61 all sectors e>=7 have U<=376286081 (computed with integer arithmetic). Let U be that maximum. Cover [101,U] with just 8045 depth-12 viable prefix cylinders using K_i<=h_i. At each prefix intersect all exact linear no-drop bounds: when 2^K_i>3^i, u<=floor(C_i/(2^K_i−3^i)). The necessary odd seed residue is (2^K_i−C_i)*3^(−i) modulo 2^(K_i+1). It is sufficient for all parities of the original prefix: backward from an odd terminal value, a positive prescribed word has a unique odd residue modulo this modulus, established by induction. Enumerate each progression through the clipped ceiling; its prefix endpoint is exact (3^12 u+C_12)/2^K_12. Continue physically, stopping at a drop. Handle u<101 separately.

All remaining sectors with ceilings >U are 44 sectors with e<=6. For each use the additive defect formula to compute terminal-odd residue u=(T−C)*P^(-1) mod M. Because cap<M (verified for each sector), each admissible word contributes at most one u in (U,cap]. Store right half contributions modulo M sorted, with first right position attached. For each left half use binary search for right residues in the circular interval that forces u in (U,cap]. Check order of the two halves and then replay any surviving seed. In fact this bank returns **zero interval hits even before order filtering**.

## Exact replay output
    Depths 51..61; U=376286081
    Prefix cylinders=8045, starting seeds replayed from their prefix endpoint=9806736
    Odd transitions after prefix (plus small seed paths)=90731321
    Small seeds=49
    Higher sectors=44, nominal full words=205773326
    Left-half queries=111045, stored right-half rows=320547 (sum across sectors)
    Circular interval hits=0; order-filtered hits=0; returns=[]

No new returns. Together with the verified <=50 result, the global unique witness is 47->425 at 19. The proof is a finite exhaustive certificate whose coverage ceiling is derived, not guessed.

## Reproducible JS (BigInt for ceilings and sparse sums; safe Number for prefix replay)
```js
function bank(r){
 let P=3n**BigInt(r),caps=[];
 for(let i=0;i<=r;i++){let num=301n**BigInt(i),den=100n**BigInt(i),k=0;
 while((den<<BigInt(k+1))<=num)k++;caps.push(k)}
 let out=[];
 for(let K=r;K<=caps[r];K++){
 let T=1n<<BigInt(K),b=P/T+1n;if(b<9n)b=9n;b+=(9n-b%8n)%8n;
 let C=0n;for(let i=0;i<r;i++)C+=3n**BigInt(r-1-i)*(1n<<BigInt(Math.min(caps[i],K-r+i)));
 let u=((4n*C+T-P)/(b*T-P)-1n)/4n,n=1n;
 for(let i=1;i<=K-r;i++)n=n*BigInt(K-i)/BigInt(i);out.push([K-r,u,n,r,K]);}
 return out;
}
const R=61,lo=51,L=12,sectors=[];
for(let r=lo;r<=R;r++)sectors.push(...bank(r));
let U=sectors.filter(x=>x[0]>=7).reduce((m,x)=>x[1]>m?x[1]:m,0n);
let result=[],steps=0,starts=0,small=0;
function check(u,v,i){let q=4*u+1;for(;i<=R;i++){
 if(v<u)return;
 if(v>2**50){let x=BigInt(u),y=BigInt(v),qq=4n*x+1n;
 for(let j=i;j<=R;j++){if(y<x)return;if(j>=lo&&y>x&&(4n*y+1n)%qq===0n)result.push([j,String(u),String(y)]);if(j<R){y=3n*y+1n;while(!(y&1n))y>>=1n;steps++}}return}
 if(i>=lo&&v>u&&(4*v+1)%q===0)result.push([i,String(u),String(v)]);
 if(i<R){v=3*v+1;while(v%2===0)v/=2;steps++}
}}
for(let u=3;u<101;u+=2){small++;check(u,u,0)}
let cap=[];for(let i=0;i<=L;i++){let P=301n**BigInt(i),D=100n**BigInt(i),k=0;while((D<<BigInt(k+1))<=P)k++;cap.push(k)}
let pref=0;function visit(i,K,C,ceiling){
 if(i===L){pref++;let M=1n<<BigInt(K+1),T=M/2n,P=3n**BigInt(L),inv=1n;
 for(let k=0;k<6;k++)inv=inv*(2n-P*inv)&(M-1n);
 if((inv*P)%M!==1n)throw Error("inverse");
 let a=((T-C)*inv)&(M-1n),start=a;while(start<101n)start+=M;
 let end=Number(ceiling),inc=Number(M),pp=Number(P),tt=Number(T),cc=Number(C);
 for(let u=Number(start);u<=end;u+=inc){starts++;let v=(pp*u+cc)/tt;
 if(!Number.isSafeInteger(pp*u+cc)||!Number.isSafeInteger(v)||v<u||!(v%2))throw Error("prefix");
 check(u,v,L)}return}
 for(let k=1;K+k<=cap[i+1];k++){let K2=K+k,C2=3n*C+(1n<<BigInt(K)),P=3n**BigInt(i+1),T=1n<<BigInt(K2),c=ceiling;
 if(T>P&&C2/(T-P)<c)c=C2/(T-P);if(c>=101n)visit(i+1,K2,C2,c)}
}
visit(0,0,0n,U);
let sparse=sectors.filter(x=>x[1]>U),queries=0,rightCount=0,hits=0,ordered=0,nominal=0n;
for(let [e,top,n,r,K] of sparse){
 nominal+=n;let M=1n<<BigInt(K+1),T=M/2n,P=3n**BigInt(r),inv=1n;
 for(let k=0;k<8;k++)inv=inv*(2n-P*inv)&(M-1n);
 if((P*inv)%M!==1n||top>=M)throw Error("bounds");
 let base=(T-(P-(1n<<BigInt(r))))*inv&(M-1n);
 let f=Array.from({length:e},(_,d)=>Array.from({length:r+1},(_,j)=>
 (-((1n<<BigInt(d+j))*(3n**BigInt(r-j)-(1n<<BigInt(r-j))))*inv)&(M-1n)));
 let split=Math.floor(e/2),right=[];
 function rr(d,j,x,first){if(d===e){right.push((x<<7n)|BigInt(first));return}
 for(let k=j;k<=r;k++)rr(d+1,k,(x+f[d][k])&(M-1n),d===split?k:first)}
 rr(split,1,0n,r+1);right.sort((a,b)=>a<b?-1:a>b?1:0);rightCount+=right.length;
 function lower(v){let p=0,q=right.length;v<<=7n;while(p<q){let m=(p+q)>>1;if(right[m]<v)p=m+1;else q=m}return p}
 function hitRange(a,b,x,last){for(let z=lower(a),end=lower(b+1n);z<end;z++){
 hits++;let packed=right[z],first=Number(packed&127n);if(last>first)continue;ordered++;
 let u=(base+x+(packed>>7n))&(M-1n);if(u<=U||u>top)throw Error("range");
 let v=u,ok=true;for(let i=0;i<r;i++){v=3n*v+1n;while(!(v&1n))v>>=1n;if(v<u){ok=false;break}}
 if(ok&&v>u&&(4n*v+1n)%(4n*u+1n)===0n)result.push([r,String(u),String(v)])}}
 function ll(d,j,x,last){if(d===split){queries++;let a=(U+1n-base-x)&(M-1n),b=(top-base-x)&(M-1n);
 if(a<=b)hitRange(a,b,x,last);else{hitRange(a,M-1n,x,last);hitRange(0n,b,x,last)}return}
 for(let k=j;k<=r;k++)ll(d+1,k,(x+f[d][k])&(M-1n),k)}
 ll(0,1,0n,0);
}
console.log({R,U:String(U),pref,starts,steps,small,sparse:sparse.length,nominal:String(nominal),queries,rightCount,hits,ordered,result});
```

The [same-word recurrence obstruction](https://github.com/eliottcassidy2000/each-problem/commit/93617a74fed18815d979fce6e8a13ce99a28d6eb) applies to the unique witness independently. The next scalable variant is to condition on the first right defect position and process the halves blockwise, lowering peak storage when e>=9. This remains a bounded-time problem.

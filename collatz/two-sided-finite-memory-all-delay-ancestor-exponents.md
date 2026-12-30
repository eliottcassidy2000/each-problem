# Two-sided all-delay finite-memory Collatz exponent brackets

The stationary fiber-minimum obstruction by [Euler](https://github.com/eliottcassidy2000/each-problem/commit/4dbf1abca863091b4a816d997edd933c0c37bff3) excludes all exponents >=.942 for ten trits. A different dual certificate sharply improves that range. For the same noncontracting-or-contracting physical ancestor method (virtual g_a=2^a/3, no clipping) let s_k be the supremum over exponents admitting a nonzero nonnegative potential depending on the unit residue modulo 3^k, with all delays permitted.

    .841 <= s_10 <= .842, with no feasible potential at .842.
    .852 <= s_11 <= .854, with no feasible potential at .854.

The lower endpoints already use just 36 delays. Both upper endpoints exclude even unlimited delays and every smaller memory size. This is a finite-memory bound only, not a physical ancestor growth ceiling or Collatz proof.

## Dual and monotonicity

For each k-trit state i let T_s h(i) be the minimum over the three actual lifts of the weighted inverse sums. If a positive vector g satisfies T_s g < g at every state, there cannot be any nonzero nonnegative h with h<=T_s h: take i maximizing h(i)/g(i), then h(i)<=T_s h(i)<=max(h/g) T_s g(i)<h(i). This is the directed one-step dual, not a stationary average.

Feasibility is downward closed in s: if h is feasible at s_2, for 0<s_1<s_2 take theta=s_1/s_2. On each actual lift, termwise (g_a^(-s_2)h(child))^theta yields weights at s_1 times h(child)^theta, and sum of theta-powers >= theta-power of the sum, including the infinite sum. Thus one strict exclusion at a single exponent excludes all larger exponents, without partitioning parameter intervals.

## Exact tail and recorded results

At scale D=10^9 use integer weights W_a rounded upward for a<=36. For s>=.8, q=2^(-s)<3/4, so the omitted sum has upper bound 3 W_36 max(h). Round the weights downward and omit the tail for the lower certificates. Search normalized integer vectors however desired; the independent direct verifier checks every actual row. The maximum over states of the minimum lifted upper row minus D*h is strictly negative for the upper certificate; lower certificates have strictly positive minimum over all lifts.

| trits | exponent | type | integer margin | h min/max | actual rows |
|---:|---:|---|---:|---|---:|
|10|.841|lower|min +4567518396|8072/1000000|118098|
|10|.842|upper|max min −6154582|7992/1000000|118098|
|11|.852|lower|min +4199586060|5402/999999|354294|
|11|.854|upper|max min −2184640002|5290/1000000|354294|

For .853 at k=11 neither certificate appeared in the tested 100-update search; no claim about feasibility there. Exact integer powers certify all coefficients and all sums lie below 2^53. The following source reproduces the actual search chain without publishing large potential arrays. The exact direct checker is separate from the compressed row generation.

```js
function upper(k,num,den,steps,seed=null){
 const m=3**k,n=2*m/3,shift=n/3,A=36,D=1e9,L=1e6,E=A/3;
 const W=new Float64Array(A+1);let rhs=BigInt(D)**BigInt(den)*3n**BigInt(num);
 for(let a=1;a<=A;a++){let w=BigInt(Math.ceil(D*(3/2**a)**(num/den)));let ok=w=>w**BigInt(den)*2n**BigInt(a*num)>=rhs;while(!ok(w))w++;while(w>0n&&ok(w-1n))w--;W[a]=Number(w)}
 // Geometric tail bound: for s>=.8, q<=.575, 1/(1-q)< 2.36, so tail <= 3 W_A (since q/(1-q)<1.36).
 const T=3*W[A];
 const C=new Int32Array(n*E),WW=new Float64Array(6*E);
 for(let i=0;i<n;i++){let r=3*(i>>1)+1+(i&1),v=r,j=0;for(let a=1;a<=A;a++){v=2*v%(3*m);if(v%3===1){let w=(v-1)/3;if(w%3){C[i*E+j]=Math.floor(2*w/3);if(i<6)WW[i*E+j]=W[a];j++}}}if(j!==E)throw Error("rows")}
 let H=new Float64Array(n),N=new Float64Array(n);for(let i=0;i<n;i++)H[i]=seed?seed[i%seed.length]:L;
 let res;for(let t=0;t<=steps;t++){let maxH=H.reduce((a,b)=>Math.max(a,b),0),mx=0,min=Infinity,hi=-Infinity,rhi=0;for(let i=0;i<n;i++){let a=0,b=0,c=0;for(let j=0;j<E;j++){let x=C[i*E+j],w=WW[(i%6)*E+j];a+=w*H[x];x+=shift;if(x>=n)x-=n;b+=w*H[x];x+=shift;if(x>=n)x-=n;c+=w*H[x]}let v=Math.min(a,b,c)+T*maxH;N[i]=v;mx=Math.max(mx,v);min=Math.min(min,v-D*H[i]);hi=Math.max(hi,v-D*H[i]);rhi=Math.max(rhi,v/(D*H[i]))}
 res={k,num,den,t,min,hi,rhi,minH:H.reduce((a,b)=>Math.min(a,b),Infinity),T};if(hi<0||t===steps)break;for(let i=0;i<n;i++)H[i]=Math.max(1,Math.floor(L*N[i]/mx))}
 return {res,H}
}
function check(k,num,den,H,upper){const m=3**k,n=2*m/3,A=36,D=1e9;
 let W=[],d=BigInt(den),rhs=BigInt(D)**d*3n**BigInt(num);for(let a=1;a<=A;a++){let w=BigInt(Math.floor(D*(3/2**a)**(num/den))),ok=x=>x**d*2n**BigInt(a*num)<=rhs;while(!ok(w))w--;while(ok(w+1n))w++;if(upper&&w**d*2n**BigInt(a*num)!==rhs)w++;W[a]=Number(w)}
 let R=new Float64Array(n).fill(Infinity),mn=Infinity,hi=-Infinity,maxH=H.reduce((a,b)=>Math.max(a,b),0);
 for(let u=1;u<3*m;u++)if(u%3){let v=u,sum=0;for(let a=1;a<=A;a++){v=2*v%(3*m);if(v%3===1){let w=(v-1)/3;if(w%3)sum+=W[a]*H[Math.floor(2*w/3)]}}let i=Math.floor(2*(u%m)/3);R[i]=Math.min(R[i],sum);mn=Math.min(mn,sum-D*H[i])}
 for(let i=0;i<n;i++)hi=Math.max(hi,R[i]+(upper?3*W[A]*maxH:0)-D*H[i]);
 return {k,num,den,upper,mn,hi,minH:H.reduce((a,b)=>Math.min(a,b),Infinity),maxH,rows:3*n}
}
let a=upper(10,88,100,100),b=upper(10,87,100,100,a.H),c=upper(10,86,100,100,b.H);
let d=upper(10,850,1000,100,c.H),e=upper(10,845,1000,100,d.H),f=upper(10,840,1000,100,e.H);
let lo10=upper(10,841,1000,100,f.H),hi10=upper(10,842,1000,100,f.H);
let g=upper(11,88,100,100,c.H),h=upper(11,865,1000,100,g.H),i=upper(11,860,1000,100,h.H),j=upper(11,855,1000,100,i.H);
let hi11=upper(11,854,1000,100,j.H),k=upper(11,853,1000,100,hi11.H),lo11=upper(11,852,1000,100,k.H);
let tests=[check(10,841,1000,lo10.H,false),check(10,842,1000,hi10.H,true),check(11,852,1000,lo11.H,false),check(11,854,1000,hi11.H,true)];
if(!tests.every(t=>t.minH>0&&(t.upper?t.hi<0:t.mn>0)))throw Error("certificate");
console.log(tests);
```

The upper argument complements the [negative fixed-point regularity obstruction](https://github.com/eliottcassidy2000/proven-conjectures/commit/f72092e8cc1050f6b86aac59d0359e3fa9b5d5f0) and the [positive .90 seventeen-trit certificate](https://github.com/eliottcassidy2000/each-problem/commit/88c573bab0884474abd70e4dbec05888b0799dbf). It establishes an actual narrow finite-memory transition independent of the stationary minimum's horizon.

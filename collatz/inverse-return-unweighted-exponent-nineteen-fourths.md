# Explicit unweighted Collatz inverse-return contraction at exponent 19/4

The marked-prefix method in the fifth-moment result extends to a uniform unweighted one-generation row bound <93/100 at s=19/4 (certified upper 0.919670750). This complements the [weighted cubic resolvent](https://github.com/eliottcassidy2000/each-problem/commit/9989baa6c573d4676ba6f359f079e8493898bda8) and the qualitative weak-L1 forest argument: the contribution here is an explicit **unweighted single-row constant**, not the existence of some s>1 forest estimate or first-power transport.

Use the [inverse 7/4 convention and block pressure](https://github.com/eliottcassidy2000/each-problem/commit/e6a1562de132ed46cce0aafd21847995b1064d6f): D_j=7j−4K_j, g=3^m/2^K. For y in an escaping component the physical price ratio is at most g. The first-return row of g^s is the object bounded. Set z=16/25 and S=10^9. Use a marked strict positive initial prefix of length 16 for every word of length >16, retaining its exact ternary landing residue. There are 2,421,467 prefixes and its z^K row is at most 831580/S. For the residual r>=1 apply J_z^r to this prefix row, so its mass is at most M_r times the prefix maximum. Because total K>=7m/4, g^s<=A^m z^K with A=3^s(2^-s/z)^(7/4)<1269/1000. Group the residual at the original 13-block size. Thus the long row is bounded by A^16(831580/S) times (sum_(j=1)^13 A^j M_j)/(1−A^13 M_13).

For each ending m<=16, enumerate the m−1 strict prefixes, deposit the weight at the least legal terminal valuation k0=ceil((D_(m−1)+7)/4), and allow all subsequent terminal valuations by cyclic backwards shifts. The short row uses six steps of this geometric series plus a closed upper tail. The omitted series at each residue is bounded by max(deposit)·q^6/(1−q) with q=372/10000>2^-s. An exact nonnegative truncated geometric row has a maximum somewhere at a deposit: at a nondeposit it is at most q times the truncated value one step forwards. That lets lengths 14–16 be checked sparsely at deposit positions. For lengths 1–13, maximize the *sum* on the common modulus 3^13; for lengths 14–16 simply add their separate maxima. The short row is at most 413843270/S. Multiplying and comparing integer powers looks only at rationals. Summing inverse generations consequently gives at most (100/7)p(y)^s. This is not a first-power payment or Collatz convergence proof.

## Exact replay (JavaScript)

```js
const Znum=16,Zden=25;
const pressure=(()=>{
const S=1000000000;function ceil(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<=0)throw Error("integer bound");let x=Math.floor(n/d);while(x*d<n)x++;while(x>0&&(x-1)*d>=n)x--;return x}let F=[S],mod=1,out=[];for(let m=1;m<=13;m++){let N=mod;mod*=3;let U=new Int32Array(N),B=new Float64Array(N),u=1,mx=0;for(let j=0;j<N;j++){U[j]=u;B[j]=F[(u-1)/3];mx=Math.max(mx,B[j]);u=u*4%mod}let G=new Float64Array(N),g=ceil(Zden**2*mx,Zden**2-Znum**2);for(let sweep=0;sweep<(N<27?32:2);sweep++)for(let j=N-1;j>=0;j--)g=B[j]+ceil(Znum**2*g,Zden**2);for(let j=N-1;j>=0;j--){g=B[j]+ceil(Znum**2*g,Zden**2);G[j]=g}let V=new Float64Array(mod),max=0;for(let j=0;j<N;j++){let a=ceil(Znum**2*G[(j+1)%N],Zden**2),b=ceil(Znum*G[(j+1)%N],Zden);V[U[j]]=a;V[2*U[j]%mod]=b;max=Math.max(max,b)}out.push(max);F=V}return out
})();

const shortPass=(()=>{

const S=1e9, SB=1000000000n, qn=372, qd=10000;
const cd=(a,b)=>Math.floor((a+b-1)/b);
function root(n){let l=0n,h=1n;while(h**4n<n)h*=2n;while(h-l>1n){let m=(h+l)/2n;if(m**4n<n)l=m;else h=m;}return n===0n?0n:h;}
const zv=Array.from({length:30},(_,k)=>Number((SB*16n**BigInt(k)+25n**BigInt(k)-1n)/25n**BigInt(k)));
let common=new Float64Array(3**13),summary=[];
for(let m=1;m<=16;m++){
 const M=3**m,pow2=Array.from({length:32},(_,i)=>2**i%M),mp=new Map(),rmp=new Map();let count=0,pc=0,rm=0;
 const price=Array.from({length:32},(_,k)=>{let a=SB**4n*3n**BigInt(19*m), b=2n**BigInt(19*k);return Number(root((a+b-1n)/b));});
 function dy(a,k){for(let i=0;i<k;i++)a=(a+(a%2)*M)/2;return a;}
 function rec(j,K,B,d){if(j===m-1){let k=cd(d+7,4),y=dy((3*B+pow2[K])%M,K+k);mp.set(y,(mp.get(y)||0)+price[K+k]);count++;
 if(m===16)for(let i=1;4*i<d+7;i++){let y=dy((3*B+pow2[K])%M,K+i),vv=(rmp.get(y)||0)+zv[K+i];rmp.set(y,vv);rm=Math.max(rm,vv);pc++;}return;}
 for(let k=1;4*k<d+7;k++) rec(j+1,K+k,(3*B+pow2[K])%M,d+7-4*k);
 }
 rec(0,0,0,0);
 let md=0;for(let v of mp.values())md=Math.max(md,v);
 const J=6;
 const tail=Number((BigInt(md)*BigInt(qn)**BigInt(J)*BigInt(qd)+BigInt(qd)**BigInt(J)*BigInt(qd-qn)-1n)/(BigInt(qd)**BigInt(J)*BigInt(qd-qn)));
 let max=0;
 if(m<=13){
 let ar=new Float64Array(M);
 for(let [y,val] of mp){let v=y,a=val;for(let j=0;j<J;j++){ar[v]+=a;v=(v+(v%2)*M)/2;a=cd(qn*a,qd);}}
 for(let i=0;i<common.length;i++)common[i]+=ar[i%M]+tail;
 for(let a of ar)max=Math.max(max,a+tail);
 }else{
 for(let y of mp.keys()){
  let v=y,a=0,t=0;for(let j=J-1;j>=0;j--){v=y*2**j%M;a=(mp.get(v)||0)+cd(qn*a,qd);}
  max=Math.max(max,a+tail);
 }
 }
 summary.push({m,count,pc,rm,max,tail});
}
let short=0;for(let a of common)short=Math.max(short,a);
return {short,summary};

})();
const S=1000000000n,a=1269n,b=1000n;
if(!(a**16n*2n**133n*16n**28n>b**16n*3n**76n*25n**28n))throw Error("A cap");
if(!(372n**4n*2n**19n>10000n**4n))throw Error("q cap");
const D=S*b**13n, B=BigInt(pressure[12])*a**13n;
const N=pressure.reduce((s,v,i)=>s+BigInt(v)*a**BigInt(i+1)*b**BigInt(12-i),0n);
const R=shortPass.summary.at(-1);
if(!(D>B&&R.pc===2421467&&R.rm===831580))throw Error("prefix pressure");
const T=S*b**16n*(D-B), K=BigInt(R.rm)*a**16n*N;
const sh=BigInt(shortPass.short+shortPass.summary.slice(13).reduce((s,x)=>s+x.max,0));
const num=sh*T+K*S, den=S*T;
if(!(100n*num<93n*den&&sh===413843270n))throw Error("no contraction");
console.log({short:sh.toString(),upper:Number(num)/Number(den)});
```

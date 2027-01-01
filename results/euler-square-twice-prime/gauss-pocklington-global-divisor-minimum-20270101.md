# Euler VII: globally smallest divisor of the original smooth Pocklington bank

2027-01-01. Extends Euclid's exact short-root compiler (2bc4a68f3d815b29356b4154d6aa5a60df5a9e81) and Hardy's double/triple/four-prime removal census. Scope: ONE explicitly supplied N and divisors of ONE fixed original smooth M. No universal Euler claim.

For N=1231152108171886005591707415943605683913340885298859683795797760041032334678452878747, consider every positive divisor of the original certificate modulus
M0=3530793787373054097752009894678747761577197 =
11^11 *13*19*23*37*47*53*71*73*79*97*101*103*113*131*151*157*163.
There are 12*2^17=1,572,864 divisors. The exact smallest divisor M admitting a prime p=(N-x^2)/2, x positive odd, p>1, M|p-1, p<M^2, is

M=2330223187420055409721518366464174941
x=1109572939541803981792964622103004113008715
p=4223105709155685358592637694537741045069107661777983691430101994393463761.

It has 11 exponent 10 and omits 23,53,113. Base 2 passes the Fermat and Pocklington gcd tests at every prime factor except 151, for which base 3 passes. Trial division establishes each small factor prime. Thus this is a genuine prime certificate. M^2>p, M|(p-1), N=x^2+2p all checked by exact BigInt.

## Global minimum proof within this bank

Hardy's previous certified upper bound cap=8706035865175682081068776755619426521 means we only need M<=cap; every larger divisor is automatically worse. Also if hi is the largest odd integer <=sqrt(N-4), then p_min=(N-hi^2)/2 is the smallest candidate arithmetic value, so M^2<=p_min is impossible. The remaining 805,981 divisors were all processed exactly.

For each exponent e=11 down to 0, possible divisor counts in the indicated size range and exact eligible root counts:
11: 122266, 28 (27 base-2 Fermat composites, one certified)
10: 117445, 12 (11 composites, one certified)
9: 109743, 14 (all composites)
8: 100058, 6 (all composites)
7: 88317, 1 (composite)
6: 74730, 1 (composite)
5: 61217, 0
4: 47089, 0
3: 35148, 0
2: 24158, 0
1: 16019, 0
0: 9791, 0.
Total 62 eligible (M,x) pairs; exactly two certified primes, 60 rejected by Fermat base 2. There are no unresolved probable primes, so the smaller e=10 witness is the exact global minimum over ALL divisors of M0 under the specified certificate size condition.

## Algorithm (meet-in-middle)

Separate the 17 optional factors into lists of 9 and 8. For every subset of each list precompute modulus and all roots of N-2, with parity and the fixed 11^e factor in the left half. For a combined divisor, write Q=2M=u*v. CRT roots are sums of one scaled left and one scaled right root modulo Q. Compute each scaling once; sort the right list. The physical interval is [floor(sqrt(N-2M^2))+1, hi], of width strictly below Q throughout the searched cap. For each left term binary-search the right list in a cyclic interval of that width; split at most once for wrap. Every returned pair gives one and only one actual x. This is substantially smaller than enumerating the Cartesian product for each divisor; the finite lower p bound also rejects impossible tiny M before any CRT scans. The subsets are indexed by bitmask and no prime factor is discarded on a heuristic basis.

Exact reproducible JavaScript (each exponent can be run independently):
```js
const run = (e) => {
const N=1231152108171886005591707415943605683913340885298859683795797760041032334678452878747n;
const P=[13n,19n,23n,37n,47n,53n,71n,73n,79n,97n,101n,103n,113n,131n,151n,157n,163n], cap=8706035865175682081068776755619426521n;
const mod=(a,m)=>(a%m+m)%m;
function inv(a,m){if(m===1n)return 0n;let x=1n,y=0n,b=m;while(b){let q=a/b;[a,b]=[b,a-q*b];[x,y]=[y,x-q*y]}if(a!==1n)throw Error("inverse");return mod(x,m)}
function gcd(a,b){while(b){[a,b]=[b,a%b]}return a<0n?-a:a}
function pow(a,k,p){let r=1n;while(k){if(k&1n)r=r*a%p;a=a*a%p;k>>=1n}return r}
function isqrt(n){if(n<2n)return n;let x=1n<<BigInt(Math.ceil(n.toString(2).length/2));while(true){let y=(x+n/x)>>1n;if(y>=x)return x;x=y}}
function local(p,k){let a=1n;while(a<p&&a*a%p!==mod(N-2n,p))a++;if(a===p)throw Error("split");let b=p;for(let j=1;j<k;j++){a+=b*mod((N-2n-a*a)/b*inv(2n*a%p,p),p);b*=p}return [b,[a,b-a]]}
function join(x,y){let [u,ar]=x,[v,br]=y,iv=inv(u%v,v),c=[];for(let a of ar)for(let b of br)c.push(a+u*mod((b-a)*iv,v));return [u*v,c]}
function banks(ps,base){let out=[base];for(let p of ps){const l=local(p,1),n=out.length;for(let i=0;i<n;i++)out.push(join(out[i],l))}return out}
function bound(a,x,hi){let l=0,r=a.length;while(l<r){let m=(l+r)>>1;if(a[m]<x||hi&&a[m]===x)l=m+1;else r=m}return l}
function cert(p,fs){if(pow(2n,p-1n,p)!==1n)return 0;let max=2;for(let q of fs){let ok=false;for(let a of [2,3,5,7,11,13,17,19,23,29]){let z=BigInt(a);if(pow(z,p-1n,p)===1n&&gcd(pow(z,(p-1n)/q,p)-1n,p)===1n){ok=true;max=Math.max(max,a);break}}if(!ok)return -1}return max}
let hi=isqrt(N-4n);if(!(hi&1n))hi--;const pmin=(N-hi*hi)/2n;
const L=banks(P.slice(0,9),(e===0?[2n,[1n]]:join([2n,[1n]],local(11n,e)))),R=banks(P.slice(9),[1n,[0n]]);
let checked=0,eligible=0,all=[],min=null,stats={};
for(let i=0;i<L.length;i++)for(let j=0;j<R.length;j++){
 let [u,A]=L[i],[v,B]=R[j],Q=u*v,M=Q/2n;if(M>cap||M*M<=pmin)continue;checked++;
 let lo=isqrt(N-2n*M*M)+1n,span=hi-lo;if(span<0n)continue;
 let al=inv(v%u,u)*v,bl=inv(u%v,v)*u;
 let Br=B.map(x=>x*bl%Q).sort((a,b)=>a<b?-1:a>b?1:0);
 let js=[];const inspect=(a,l,h)=>{for(let z=bound(Br,l,false),end=bound(Br,h,true);z<end;z++){let b=Br[z],x=hi-mod(hi-a-b,Q);if(x<lo||x>hi||!(x&1n))throw Error("hit");let p=(N-x*x)/2n;if((p-1n)%M||p>=M*M||p<=1n)throw Error("arithmetic");eligible++;let fs=[...(e===0?[]:[11n]),...P.filter((_,id)=>id<9?(i>>id&1):(j>>(id-9)&1))];let c=cert(p,fs);let item={M:M.toString(),x:x.toString(),p:p.toString(),f:fs.map(String),c};all.push(item);if(c>0&&(!min||M<BigInt(min.M)))min=item;stats[c]=(stats[c]||0)+1;}};
 for(let a0 of A){let a=a0*al%Q,h=mod(hi-a,Q),l=mod(hi-a-span,Q);if(l<=h)inspect(a,l,h);else{inspect(a,0n,h);inspect(a,l,Q-1n)}}
}
return {checked,eligible,stats,min,all};
};
for(let e=11;e>=0;e--){
 let {checked,eligible,stats,min}=run(e);
 console.log(e,checked,eligible,stats,min);
}
```

The theorem is a complete finite divisor-minimality certificate within M0, not merely a locally irreducible removal. Other smooth bases or certificates, and all other N, remain outside its scope.

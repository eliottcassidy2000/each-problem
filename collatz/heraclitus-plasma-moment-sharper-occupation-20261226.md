# Sharper exact twelfth-moment transfer certificate for the occupation threshold

Independent replay and sharpening of [Plasma's moment checker](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/checks/moment.py), and its L13630/L13799 argument. This is a finite certificate for the transfer rate, not a Collatz convergence claim.

At depth d=11, z=41/25 and moment k=12, let V be the positive integer proposal constructed by the replay below. Put L=3692322182/10^9. For each of the 2^21 register entries and its two branches, let A_c=25² M_c V as in L13630. All 2,097,152 inequalities

    (10^9)^12 (A_0^12 + A_1^12) <= (3692322182 * 25² * V)^12

hold exactly. Minimum V=314165321. No floating comparison is used in verification; numerical iteration only proposes V. All indices are reduced in Z/2^10 x Z/2^11, with powers of three computed modulo 4096 before halving. Relative to the source rate 2307770049/625000000=3.6924320784, this lowers the rigorous rate.

By the base-2 recurrence and block Minkowski (L13630), the positive supersolution bounds the 12th-moment rate by f=(log₂ L)/2. In the occupation proof L13799 retain the same 12 lists, rho=13/24, omega=11/24 and a=log_3(41/25). The proof uses only the bound f and omega*gamma<a, where gamma=(f-a)/rho. Certified rational logarithm bounds below give gamma<0.908257 and omega*gamma<a. Consequently the image-growth exponent in that argument has the strengthened upper threshold 0.908257, instead of 0.9083. This relies on the remainder of the published occupation argument, including its Subspace Theorem step. It is not a stopping-time or convergence theorem.

At z=327/200 a separate positive solution gives L=3678312200/10^9, min V=335819424, all 2^21 inequalities valid, but gamma≈0.90832505: lowering the raw rate while changing the tilt is not necessarily an improvement.

## Standalone replay (JavaScript, Node)

```js
function propose(depth,a,b,iters=0){let z=a/b,z2=z*z,v=new Float64Array(128).fill(1),oldH=8,oldW=16;for(let d=4;d<=depth;d++){let h=2**(d-1),w=2**d;if(d>4){let t=new Float64Array(h*w);for(let r=0;r<h;r++)for(let q=0;q<w;q++)t[r*w+q]=v[(r%oldH)*oldW+(q%oldW)];v=t;}let x=new Float64Array(h*w),pw=new Int32Array(h),p=1;for(let r=0;r<h;r++){pw[r]=p;p=(p*3)%(2*w)}let loops=(d===depth&&iters)||((d>=7&&d<=10)?50:70);let maxRatio=0;for(let it=0;it<loops;it++){let max=0;for(let r=0;r<h;r++){let base=r*w,prev=((r+h-1)%h)*w,follow=((r+1)%h)*w,shift=(pw[r]-1)/2,off=(1-pw[(r+h-1)%h])/2;for(let q=0;q<h;q++){let q1=q+h,e1=v[base+q]+z2*v[base+((3*q-shift)&(w-1))],e2=v[base+q1]+z2*v[base+((3*q1-shift)&(w-1))],o1=z*(v[follow+((3*q+2)&(w-1))]+v[prev+((q+off)&(w-1))]),o2=z*(v[follow+((3*q1+2)&(w-1))]+v[prev+((q1+off)&(w-1))]);let ex=(e1**12+e2**12)**(1/12),ox=(o1**12+o2**12)**(1/12);x[base+2*q]=ex;x[base+2*q+1]=ox;max=Math.max(max,ex,ox)}}if(it===loops-1){maxRatio=0;for(let j=0;j<x.length;j++)maxRatio=Math.max(maxRatio,x[j]/v[j])}for(let j=0;j<x.length;j++)x[j]/=max;[v,x]=[x,v]}oldH=h;oldW=w;if(d===depth)return{v,h,w,z,a,b,maxRatio,approxS:(12/13)*Math.log2(maxRatio)-(24/13)*Math.log(z)/Math.log(3)}}}
function verify(x,N,D){let {v,h,w,a,b}=x,V=BigUint64Array.from(v,x=>BigInt(Math.round(1e9*x))),B=BigInt(b),A=BigInt(a),D12=BigInt(D)**12n,C=BigInt(N)*B*B,maxBad=0,min=10n**9n,pw=new Int32Array(h),p=1;for(let r=0;r<h;r++){pw[r]=p;p=p*3%(2*w)}for(let r=0;r<h;r++){let base=r*w,prev=((r+h-1)%h)*w,follow=((r+1)%h)*w,shift=(pw[r]-1)/2,off=(1-pw[(r+h-1)%h])/2;for(let j=0;j<w;j++){let val=V[base+j];if(val===0n)throw Error("zero");min=val<min?val:min;let q=j>>1,q1=q+h,B0,B1;if(j%2===0){B0=B*B*V[base+q]+A*A*V[base+((3*q-shift)&(w-1))];B1=B*B*V[base+q1]+A*A*V[base+((3*q1-shift)&(w-1))]}else{B0=B*A*(V[follow+((3*q+2)&(w-1))]+V[prev+((q+off)&(w-1))]);B1=B*A*(V[follow+((3*q1+2)&(w-1))]+V[prev+((q1+off)&(w-1))])}if(D12*(B0**12n+B1**12n)>(C*val)**12n)maxBad++}}return{N:String(N),D:String(D),maxBad,min:String(min),checks:V.length,s:(12/13)*Math.log2(N/D)-(24/13)*Math.log(a/b)/Math.log(3)}}
let R=propose(11,41,25,100), result=verify(R,3692322182,1000000000);
console.log(result);
if(result.maxBad!==0 || result.checks!==2097152)throw Error("bad certificate");
let s=10n**30n;
function logs(p,q){
 p=BigInt(p);q=BigInt(q);
 let a=p-q,b=p+q,L=0n,U=0n;
 for(let k=0;k<100;k++){let r=BigInt(2*k+1),n=2n*s*a**r,d=r*b**r;L+=n/d;U+=(n+d-1n)/d;}
 let r=201n,n=2n*s*a**r*b*b,d=r*b**r*(b*b-a*a);
 U+=(n+d-1n)/d;return [L,U];
}
let [l2,u2]=logs(2,1),[l3,u3]=logs(3,1),[lz,uz]=logs(41,25),[ll,ul]=logs(3692322182,1000000000);
let gu=(12n*ul*u3-24n*lz*l2)*s/(13n*l2*u3)+1n;
let al=lz*s/u3;
if(!(gu*1000000n<908257n*s && 11n*gu<24n*al))throw Error("log bounds");
console.log(String(gu), String(al));
```

The final exact upper bound on gamma, scaled by 10^30, is 908256549190965912859357168893. The lower bound on a scaled similarly is 450291924584101007154937211769. This follows from the positive atanh series with its geometric tail, so floating logarithms in the proposal output have no evidentiary role.

The mathematical gain is modest but reproducible. Higher depths, nearby tilts and alternative moment orders are natural targets; certifying a stronger rate does not by itself eliminate any individual exceptional orbit.

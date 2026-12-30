// Exact rational intervals for entropy cutoffs. Scale 10^30, atanh series.
// No external libraries or floating point.
const S=10n**30n;
function poslog(a,b){
 if(a<b){let [l,u]=poslog(b,a);return[-u,-l]}
 let j=0n;while(a>=2n*b){b*=2n;j++}
 function series(a,b){
  let z=a-b,w=a+b,P=z,Q=w,L=0n,U=0n;
  for(let i=0n;i<25n;i++){let N=2n*S*P,D=(2n*i+1n)*Q;L+=N/D;U+=(N+D-1n)/D;P*=z*z;Q*=w*w;}
  let N=2n*S*P*w*w,D=51n*Q*(w*w-z*z);U+=(N+D-1n)/D;
  return[L,U];
 }
 let [l,u]=series(a,b),[l2,u2]=series(2n,1n);return[l+j*l2,u+j*u2];
}
function calc(k,a,b){
 k=BigInt(k);a=BigInt(a);b=BigInt(b);
 let d1=poslog(b,k*a),d2=poslog((k-1n)*b,k*(b-a)),h1=poslog(b,a),h2=poslog(b,b-a);
 let dLo=d1[0]+(k-1n)*d2[0],dHi=d1[1]+(k-1n)*d2[1],hLo=a*h1[0]+(b-a)*h2[0],hHi=a*h1[1]+(b-a)*h2[1];
 let gLo=b*(2n*k-1n)*dLo-2n*k*hHi,gHi=b*(2n*k-1n)*dHi-2n*k*hLo;
 return {k:String(k),a:String(a),b:String(b),lower:String(gLo),upper:String(gHi),scale:String(2n*k*b*S),pass:gLo>0n,fail:gHi<0n};
}
const out=[calc(398,30608,10000000),calc(397,30608,10000000),calc(406,3,1000),calc(2000,1,1818),calc(2000,1,1819)];
if(!out[0].pass||!out[1].fail||!out[2].pass||!out[3].pass||!out[4].fail)throw Error("threshold");
console.log(out);

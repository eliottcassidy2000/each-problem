# S139 third extension — sharp weighted stability at order 33

**Proved by exact continuum certificate.** The known range is now 3–11 and **every n≥32**, leaving 12–31. Use the [surviving-shore lemma](https://github.com/eliottcassidy2000/each-problem/commit/1cf3e17502521f30e03b959b25723fbcefa2e6f2) and the [full-slot exit at order 32](https://github.com/eliottcassidy2000/each-problem/commit/89e1196cfcfd7fb6950ebd3273d3c60b0638dd77).

For odd n=33, R=16, κ=4(1−(3/4)^16)/16. The order32 exit applies unchanged except the tensor lower bound is 1−(1−M/R)^R, strictly concave with equality in its chord only at M=0,R/4. The small-variance and degree bounds likewise give 3/5<V<n/3. In the identical continuum verifier retain **70** shore thresholds a=j/200, j=1,...,70 instead of six. No assumption is made about monotone certificate performance with n. All bounds use directed integer arithmetic as in the two preceding proofs.

Output: 902,389 nodes, maximum depth 39, minimum terminal positive margin 1,150,566/2^50. Every residual box resolves. This is the exact odd-order case, not interpolation from the even order.

```js
const S=1n<<50n,ceil=(a,b)=>(a+b-1n)/b,lo=(a,b)=>a*b/S,hi=(a,b)=>ceil(a*b,S),max=(...a)=>a.reduce((x,y)=>x>y?x:y),min=(...a)=>a.reduce((x,y)=>x<y?x:y);
function ph(x,r){let v=S;for(let i=0;i<r;i++)v=hi(v,x);return v}
function eu(x){let sm=S,t=S;for(let j=1n;j<=16n;j++){t=t*x/(S*j);sm+=t}return ceil(S*S,sm)}
function cert(n){let R=n>>1,N=BigInt(n),r=BigInt(R),base=4n**r,p=3n**r,e=n%2?0n:1n,ku=ceil(4n*(base-p-e)*S,r*base),kl=4n*(base-p-e)*S/(r*base),err=ceil(e*S,base),M0=ceil((25n*r-4n)*S,100n);
let v0=3n*S/5n;if((S-eu(4n*v0))/4n<=hi(ku,v0))throw Error('small');
let F=1n;
let root=[0n,M0,v0,N*S/3n,S/2n,S,0],stack=[root],nodes=0,maxdepth=0,margin=S;
let spans=[M0,N*S/3n-v0,S/2n];
while(stack.length){let b=stack.pop(),[ml,mh,vl,vh,ul,uh,d]=b;nodes++;maxdepth=Math.max(maxdepth,d);
let wl=lo(uh,S-uh),wh=hi(ul,S-ul);ml=max(ml,wl);vl=max(vl,ml);mh=min(mh,vh,r*wh);
if(ml>mh||vl>vh||wh*r<ml||wl>mh)continue;
let D=max(0n,vl-mh),U=r*S-4n*ml,z=U>0n?min(S/4n,D*S/(2n*U)):S/4n;
let B=max(0n,2n*D*D/(N*S),2n*vl*vl/(N*S)-hi(wh,vh),lo(z,D)-hi(hi(z,z),U),min(lo(lo(ul,ul),ul)+lo(lo(S-ul,S-ul),S-ul),lo(lo(ul,ul),max(0n,vl-4n*mh))));

for(let j=1n;j<=70n;j++){
 let a=j*S/200n,t=hi(a,S-a);if(wh<=t)continue;
 let H=max(0n,ceil(max(0n,ml-r*t),wh-t));
 if(H>r)H=r;
 B=max(B,lo(a,D)-ceil((N-2n*H)*hi(a,a),8n));
}
let w=wl,P=S-ph(S-ml/r,R)-err;
if(w<=ml&&w*r>=ml){P=max(P,S-hi(S-w,ph(S-(ml-w)/(r-1n),R-1))-err)}
let g=(S-eu(4n*vl))/4n,last=wl+(S-eu(4n*max(0n,vl-wh)))*S/(4n*(S+4n*wh));
let reserve=max(P,g,last,lo(kl,ml)),gap=B+reserve-hi(ku,vh);
if(gap>0n){margin=min(margin,gap);continue}
if(d>=55||nodes>=5000000)throw Error("uncertified "+n+" "+b.map(String).join(","));
let widths=[mh-ml,vh-vl,uh-ul],i=0;for(let j=1;j<3;j++)if(widths[j]*spans[i]>widths[i]*spans[j])i=j;
let a=b.slice(),c=b.slice(),j=2*i,x=(b[j]+b[j+1])/2n;if(x===b[j]||x===b[j+1])throw Error("resolution");a[6]=c[6]=d+1;a[j+1]=x;c[j]=x;stack.push(a,c)}
return {n,nodes,maxdepth,margin:String(margin),F:String(F)}}
console.log(cert(33))
```

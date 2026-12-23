# S139 second extension — sharp weighted stability at order 32

**Proved by exact continuum certificate**, using the new [surviving-shore law](https://github.com/eliottcassidy2000/each-problem/commit/1cf3e17502521f30e03b959b25723fbcefa2e6f2). Known orders now 3–11, 32, 34 and above; 12–31 and 33 remain open here. The same previous definitions and inherited S138/S139 estimates apply.

At n=32, R=16, κ=4(1−(3/4)^16−(1/4)^16)/16. The prior concavity exit no longer works, so replace it with an actual full-slot exit. Put M0=R/4−1/25=3.96. If M>M0, all R matching slots have q_i>21/100: otherwise M≤(R−1)/4+21/100=M0. Joint-incidence bound then pays B≥(3/10)D (indeed every selected edge has α>3/10 and the cap 7/20 exceeds 3/10). Since κ<3/10, B≤κD forces D=B=0 under Δ≤κV. For a matching of total mass M, the tensor bound and AM-GM give Δ≥1−(1−M/R)^R−(M/R)^R. This strictly concave function vanishes at M=0 and equals κR/4 at M=R/4, so Δ>κM for 0<M<R/4. Equality forces all q_i=1/4 and all binary completions transitive, hence maximal ordinal fair pairs. The binary V=0 locus is transitive as before.

For V>0, g(V)/V is decreasing and g(3/5)>κ(3/5), so V>3/5; the degree bound B≥2V²/n−V/4 and B≤κV imply V≤n(κ+1/4)/2<n/3. The following exact version begins at floor(3·2^50/5), ends at ceil(3.96·2^50)/2^50 in M, and uses floor(n·2^50/3) for V (the preceding strict upper bound is comfortably smaller). Thus it covers the remaining continuum. The same reserve and six threshold choices as the order35 proof suffice. Output: 182,149 nodes, max depth 33, minimum positive margin 70,349,723/2^50. F is an unused placeholder in this version, not a concavity check.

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

for(let j=2n;j<=7n;j++){
 let a=j*S/20n,t=hi(a,S-a);if(wh<=t)continue;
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
console.log(cert(32))
```

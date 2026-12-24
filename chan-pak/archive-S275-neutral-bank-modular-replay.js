function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function inv(a,M){for(let x=1;x<M;x++)if(a*x%M===1)return x;return M===1?0:null}
function carrier(a){let n=a.length,N=1<<n,H=Array(N).fill(0),st=Array.from({length:N},()=>Array(n).fill(0)),en=Array.from({length:N},()=>Array(n).fill(0)),pc=Array(N).fill(0);H[0]=1;for(let i=0;i<n;i++)st[1<<i][i]=en[1<<i][i]=1;for(let m=1;m<N;m++){pc[m]=pc[m>>1]+(m&1);for(let i=0;i<n;i++)if(m>>i&1){let r=m^(1<<i);if(r)for(let j=0;j<n;j++)if(r>>j&1){if(a[i]>>j&1)st[m][i]+=st[r][j];if(a[j]>>i&1)en[m][i]+=en[r][j]}H[m]+=st[m][i]}}
let Q=0,U=0,V=0,d=0,e=0,mask=N-2;for(let m=mask;;m=(m-1)&mask){Q+=H[m]*H[mask^m];let r=m|1,s=pc[r]%2?1:-1;U+=st[r][0]*H[mask^m];V+=en[r][0]*H[mask^m];d+=s*st[r][0]*H[mask^m];e+=s*en[r][0]*H[mask^m];if(!m)break}return {H:H[N-1],h:H[mask],Q,U,V,d,e}}
let pairs=[[[34,56,19,21,33,12,63],[10,56,19,20,33,13,63]],[[62,88,98,4,76,90,9],[118,24,34,5,12,90,30]],[[110,24,98,4,13,26,58],[110,88,34,4,13,90,28]]],banks=[];
for(let [B,A] of pairs){let b=carrier(B),a=carrier(A);for(let k of ["h","Q","V","e"])if(a[k]!==b[k])throw Error("interface");let x=(a.U-b.U)*(b.V-b.h),y=(a.d-b.d)*(b.e-b.h)+(a.H-b.H)*b.h;banks.push([b.h,b.Q,x,y,a.H-b.H]);console.log({a,b,x,y,g1:x+y,g2:x*(b.Q+b.h)+y*b.h})}
let tests=0,controls=0,maxLength=0;
for(let [h,Q,a,b,dh] of banks)for(let M=2;M<=120;M++){
 let u=M,k=0;while(u%2===0){u/=2;k++}if(gcd(h*Q,u)!==1)continue;
 let hm=inv(h,M),theta=Q*hm%M,mod=x=>(x%M+M)%M,c=mod(a+(1-theta)*b),v=mod(a+b),p=1;let x=u===1?0:((a+b)%u+u)%u,th=u===1?0:Q*inv(h,u)%u,c0=u===1?0:((a+(1-th)*b)%u+u)%u,y=u===1?0:((th*x+c0)%u);
 while(y!==x){y=(th*y+c0)%u;if(++p>u)throw Error("period")}
 let D=M/gcd(M,2),ell=k+2+D*p;maxLength=Math.max(maxLength,ell);
 let seen=new Uint8Array(M);seen[0]=1;let cnt=1,pow=1;for(let j=0;j<ell-2;j++)pow=pow*h%M;
 for(let r=1;r<ell;r++){let w=pow*v%M;if(r>=k+1){let y=seen.slice();for(let i=0;i<M;i++)if(seen[i]&&!y[(i+w)%M]){y[(i+w)%M]=1;cnt++}seen=y;controls+=M;if(cnt===D)break}v=mod(theta*v+c)}
 if(cnt!==D)throw Error("coverage "+[h,M,p,cnt,D]);tests++
}
console.log({tests,controls,maxLength});if(tests!==334||controls!==233785)throw Error("receipt");
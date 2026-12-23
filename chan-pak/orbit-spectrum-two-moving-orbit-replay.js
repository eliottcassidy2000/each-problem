// Exact integer replay of the two-orbit and mixed apex anchors. Node.js.
function hp(rows){let n=rows.length,N=1<<n,v=new Float64Array(N*n);for(let i=0;i<n;i++)v[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++){let z=v[m*n+i];if(!z)continue;for(let b=rows[i]&~m;b;b&=b-1){let j=31-Math.clz32(b&-b);v[(m|1<<j)*n+j]+=z}}let h=0;for(let i=0;i<n;i++)h+=v[(N-1)*n+i];return h}
function cyc(q,x){let a=Array(q).fill(0);for(let i=0;i<q;i++)for(let d=1;d<=q/2;d++)a[i]|=1<<((i+(x>>(d-1)&1?d:q-d))%q);return a}
function mul(m,k){let t=0;for(let d=0;d<7;d++)if(m>>d&1)t|=1<<(d*k%7);return t}
function shift(m,k){return ((m<<k)|(m>>(7-k)))&127}
function key(a,b,c){return (a*128+b)*128+c}
function prime(n){if(n<=1||!Number.isInteger(n))return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true}
const masks=Array.from({length:8},(_,i)=>cyc(7,i)[0]);let seen=new Set,classes=0,min=Infinity,pmin=Infinity,amin=Infinity,apmin=Infinity,equal=0,checks=0;
for(let a of masks)for(let b of masks)for(let c=1;c<127;c++){if(seen.has(key(a,b,c)))continue;for(let k=1;k<7;k++)for(let j=0;j<7;j++){let aa=mul(a,k),bb=mul(b,k),cc=shift(mul(c,k),j);seen.add(key(aa,bb,cc));seen.add(key(bb,aa,127^mul(cc,6)))}
let r=Array(14).fill(0);for(let i=0;i<7;i++)r[i]=shift(a,i)|(shift(c,i)<<7);for(let i=0;i<7;i++){r[7+i]=shift(b,i)<<7;for(let j=0;j<7;j++)if(!(r[j]>>(7+i)&1))r[7+i]|=1<<j}
let h=hp(r);classes++;min=Math.min(min,h);if(prime(h/7)){if(h<pmin){pmin=h;equal=1}else if(h===pmin)equal++}
for(let k=0;k<2;k++){let y=r.slice().concat(0);for(let i=0;i<14;i++)if((i<7)===(k===0))y[i]|=1<<14;else y[14]|=1<<i;let z=hp(y);amin=Math.min(amin,z);if(prime(z/7))apmin=Math.min(apmin,z);checks++}}
console.log({covered:seen.size,classes,min,pmin,equal,amin,apmin,checks});if(seen.size!==8064||classes!==100||min!==4698337||pmin!==15110851||equal!==2||amin!==20417859||apmin!==68442787||checks!==200)throw Error("unexpected receipt");
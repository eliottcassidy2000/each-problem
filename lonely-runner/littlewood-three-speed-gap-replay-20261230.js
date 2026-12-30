// Exact replay of the K=20 three-speed measure-gap certificate.
// Node.js, no libraries; all arithmetic integers within Number's exact range.
function gcd(a,b) { return b ? gcd(b,a%b) : Math.abs(a); }
const V=[];
for(let a=1;a<=19;a+=2)
 for(let b=-19;b<=19;b+=2)
  for(let c=-19;c<=19;c+=2)
   if((b<0||c<0)&&gcd(gcd(a,b),c)===1) V.push([a,b,c]);
const seen=new Set();
function add(x,y,z) {
 if(!(x>0&&y>0&&z>0)&&!(x<0&&y<0&&z<0)) return;
 const g=gcd(gcd(x,y),z);
 const a=[Math.abs(x/g),Math.abs(y/g),Math.abs(z/g)].sort((p,q)=>p-q);
 if(a[0]===a[1]||a[1]===a[2]||a.filter(x=>x%2).length!==2||
    gcd(a[0],a[1])!==1||gcd(a[0],a[2])!==1||gcd(a[1],a[2])!==1) return;
 // These known families have already been proved separately.
 if(a[0]+a[1]===a[2]||a[1]===3*a[0]||a[2]===3*a[0]||a[2]===3*a[1]) return;
 if((a[0]>=2&&(a[1]%a[0]===0||a[2]%a[0]===0))||a[2]%a[1]===0) return;
 if(a[2]>=1000) throw Error("encoding bound");
 seen.add((a[0]*1000+a[1])*1000+a[2]);
}
// Rank-two full-support odd relations; primitive and up to common sign.
for(let i=0;i<V.length;i++){
 const [a,b,c]=V[i];
 for(let j=0;j<i;j++){
  const [d,e,f]=V[j];
  add(b*f-c*e,c*d-a*f,a*e-b*d);
 }
}
const fullfull=seen.size;
// A low pair relation must connect the two odd speeds; pairwise coprimality
// makes their actual sizes at most 19. Solve for the even speed.
for(let a=1;a<=19;a+=2)
 for(let b=a+2;b<=19;b+=2) if(gcd(a,b)===1)
  for(let x=-19;x<=19;x+=2)
   for(let y=-19;y<=19;y+=2)
    for(let z=1;z<=19;z+=2) {
      const e=-(a*x+b*y)/z;
      if(Number.isInteger(e)&&e>0&&e%2===0) add(a,b,e);
    }
let maximum=0, equality=[];
for(const k of seen){
 const a=Math.floor(k/1e6), b=Math.floor(k/1000)%1000, c=k%1000;
 maximum=Math.max(maximum,c);
 const N=4*a*b*c;
 const p=[b*c,a*c,a*b],step=p.map(x=>2*x);
 let mask=0,last=0,m=0;
 while(true){
   const t=Math.min(p[0],p[1],p[2]);
   if(t>=N) break;
   if(mask===7) m+=t-last;
   for(let i=0;i<3;i++) if(p[i]===t){p[i]+=step[i];mask^=1<<i;}
   last=t;
 }
 if(mask===7) m+=N-last;
 if(28*m<=N) throw Error("gap failure or equality: "+[a,b,c,m,N]);
 if(11*m<N) throw Error("stronger residual bound fails: "+[a,b,c,m,N]);
 if(11*m===N) equality.push([a,b,c]);
}
console.log(JSON.stringify({vectors:V.length,fullfull,total:seen.size,maximum,equality}));

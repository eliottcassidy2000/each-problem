// Run node; all comparisons integer exact. Independent checks run after generation.
const K=38;
function partition(kmax,queue) {
 const cache=Array.from({length:kmax+1},()=>new Map()), P3=Array.from({length:kmax+1},(_,k)=>3n**BigInt(k));
 let leaves=[],holes=[],states=0;
 function best(r,k) {
  if(k<2)return {A:0,l:0,w:""};
  let v=cache[k].get(r); if(v)return v;
  states++;v={A:0,l:0,w:""};
  for(const s of [-1n,1n]){
   let q=3n*r+s,a=0;while(a<k&&((q>>BigInt(a))&1n)===0n)a++;
   if(a>=k||a>3)continue;
   let rr=(q>>BigInt(a))&((1n<<BigInt(k-a))-1n),z=best(rr,k-a),A=z.A+a,l=z.l+1;
   if((1n<<BigInt(A))*P3[v.l]>(1n<<BigInt(v.A))*P3[l])v={A,l,w:String((s===1n?3:0)+a-1)+z.w};
  }
  cache[k].set(r,v);return v;
 }
 while(queue.length){
  let [r,k]=queue.pop(),z=best(r,k);
  if(z.A){leaves.push({r,k,w:z.w});continue;}
  if(k===kmax)holes.push(r);else queue.push([r+(1n<<BigInt(k)),k+1],[r,k+1]);
 }
 return {leaves,holes,states};
}
const first=partition(28,[[1n,1]]);
const second=partition(K,first.holes.flatMap(r=>[[r,29],[r+(1n<<28n),29]]));
const leaves=[...first.leaves,...second.leaves].sort((a,b)=>a.k-b.k),holes=second.holes;
function req(a){if(!a)throw Error("certificate failure")}
req(first.leaves.length===3878&&first.holes.length===732&&leaves.length===28432&&holes.length===5704);
let known=new Set(),mass=0n,maxEnd=[0n,1n],maxContr=[0n,1n],maxL=0;
const greater=(x,y)=>x[0]*y[1]>y[0]*x[1];
function checkPrefix(r,k){
 req(r>0n&&r%2n===1n&&r<(1n<<BigInt(k)));
 for(let d=1;d<=k;d++)req(!known.has(d+":"+(r&((1n<<BigInt(d))-1n)).toString(16)));
}
for(const {r,k,w} of leaves){
 checkPrefix(r,k);known.add(k+":"+r.toString(16));mass+=1n<<BigInt(K-k);
 let p=1n,b=0n,A=0;
 for(const c of w){
  let j=+c,a=1+j%3,s=j>=3?1n:-1n;p*=3n;b=3n*b+(s<<BigInt(A));A+=a;
  req(A<k&&(p*r+b)%(1n<<BigInt(A+1))===(1n<<BigInt(A)));
  let z=[12n*(1n<<BigInt(A))-b,p];if(greater(z,maxEnd))maxEnd=z;
 }
 req(p<(1n<<BigInt(A)));let z=[b,(1n<<BigInt(A))-p];if(greater(z,maxContr))maxContr=z;
 maxL=Math.max(maxL,w.length);
}
for(const r of holes){checkPrefix(r,K);known.add(K+":"+r.toString(16))}
req(mass===137438947768n&&mass+BigInt(holes.length)===(1n<<37n));
req(maxL===23&&maxEnd[0]===53240879n&&maxEnd[1]===1594323n&&maxContr[0]===271330015n&&maxContr[1]===5077565n);
const small={3:"-",9:"-+",11:"+++",13:"+",15:"-",17:"+",19:"+-+---+-+-",23:"-",25:"+",27:"+-+",29:"-+---+-+",31:"-",33:"+",35:"-",37:"--+",39:"-",41:"+",43:"+++",45:"+",47:"-",49:"+",51:"-",53:"--++-",55:"-",57:"+",59:"++-",61:"+",63:"-"};
for(let n=3;n<65;n+=2){if([5,7,21].includes(n))continue;let x=n,w=small[n];req(!!w);
 for(let c of w){let s=c==="+"?1:-1,y=3*x+s,a=0;while(y%2===0){y/=2;a++}req(a>=1&&a<=3&&y>0&&y!==7&&y!==21);for(let i=1;i<=a;i++)req(y*2**i-s!==7&&y*2**i-s!==21);x=y}req(x<n)
}
// Independent hard-prefix replay: enumerate all possible known successors by residue and precision.
let levels=new Map([["78:hard",{r:0x2dd7c56c41eee232e0b5n,k:78,A:0}]]),maxA=[];
for(let j=1;j<=48;j++){
 const next=new Map();for(const {r,k,A} of levels.values())for(const s of [-1n,1n]){
  let q=3n*r+s,a=0;while(a<k&&((q>>BigInt(a))&1n)===0n)a++;
  if(a>=k){req(k>3);continue;}if(a>3)continue;
  let rr=(q>>BigInt(a))&((1n<<BigInt(k-a))-1n);next.set((k-a)+":"+rr,{r:rr,k:k-a,A:A+a});
 }
 levels=next;let a=0;for(const v of levels.values())a=Math.max(a,v.A);
 req((1n<<BigInt(a))<3n**BigInt(j));maxA.push(a);
}
req(levels.size===81703&&maxA[47]===76);
console.log("PASS",leaves.length,holes.length,maxL,String(mass),maxEnd.map(String),maxContr.map(String), "hard length",maxA.length, "last states",levels.size);

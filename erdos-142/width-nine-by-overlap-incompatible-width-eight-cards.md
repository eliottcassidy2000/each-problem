# Erdős 142: the width-nine gain ceiling by overlapping seam cards

For the actual interval maximum, **r₃(3n+9) ≤ 3r₃(n)+3 for every n≥8**. In particular, at any n where width eight attains gain three, width nine is a plateau. The width-eight necessary boundary masks have exactly four possibilities in the relaxed chart below; no claim is made that any mask extends to an extremizer.

Let A be 3-AP-free in [0,3n+8). Mark the 32 sites in+j (0≤i≤3, 0≤j<8). Any packing of three disjoint n-term progressions covering the interval except for eight marked sites loses at least three points to those eight sites if |A|≥3r₃(n)+3. In addition the marks admit no simultaneous coordinate arithmetic progression. The [width-seven method](https://github.com/eliottcassidy2000/each-problem/commit/c4e144ace3c785c8e6e4072fab3bb4ba3289b696) enumerates packs at n=53 and proves the used packs valid for all n≥8 by affine endpoints on residue rails. The 304 surviving valid cuts and the coordinate APs leave exactly four possible row words. The first two are reflections of the last two (up to ordering).

Now suppose an A in [0,3n+9) attains gain at least four. Restrict to each of the two overlapping intervals of length 3n+8. Each loses at most one point, so each card has gain at least three. In every row of the seam chart, the last seven bits of the first card must match the first seven bits of the second. None of the sixteen ordered pairs is compatible. This spends no assumption on n-dependent occupancy outside the chart. At n=8 some sites in the union chart can coincide between different rows, which only imposes extra constraints; the shared seven bits within each row still match. The resulting contradiction proves the bound.

The pack validator uses the lcm D of the progression steps; at a fixed residue of n modulo D its chains have affine endpoints once n≥s+2D. It checks all lower cases and then a base case plus noncrossing slopes in each residue. Marked omissions and progression sites exhaust the interval by cardinality. The DFS tests only necessary conditions and keeps every admissible mask.

```js
function packs(q,s,n){
 const V=Array.from({length:(q+1)*s},(_,i)=>[Math.floor(i/s),i%s]),len=q*n+s, mark=V.map(([i,j])=>i*n+j),mi=new Map(mark.map((a,i)=>[a,i])),full=(1n<<BigInt(len))-1n;
 const F=[];for(let p=1;p<=6;p++)for(let i=0;i<=q;i++)for(let j=0;j<=s+6;j++){let st=i*n+j;if(st+p*(n-1)>=len)continue;let bits=0n;for(let v=0;v<n;v++)bits|=1n<<BigInt(st+p*v);F.push([i,j,p,bits]);}
 let cuts=new Map();function f(id,a,B){if(a.length===q){let R=full^B,c=0;for(let i=0;i<len;i++)if(R>>BigInt(i)&1n){if(!mi.has(i))return;c|=1<<mi.get(i);}cuts.set(c,a.map(j=>F[j].slice(0,3)));return;}for(let j=id;j<F.length;j++)if(!(B&F[j][3]))f(j+1,[...a,j],B|F[j][3]);}f(0,[],0n);


return [...cuts];}
function cert(q,s,k,E){
 function un(F,m){const gcd=(a,b)=>b?gcd(b,a%b):a;const d=F.reduce((a,[,,p])=>a*p/gcd(a,p),1);
 const all=F.map(([i,j,p])=>[i,j,p,1]);for(let h=0;h<(q+1)*s;h++)if(m>>h&1)all.push([Math.floor(h/s),h%s,1,0]);
 for(let n=s;n<s+3*d;n++){
  const r=Array.from({length:d},()=>[]);
  for(let h=0;h<all.length;h++){const [i,j,p,f]=all[h];const a=i*n+j,b=a+p*f*(n-1);if(a<0||b>=q*n+s)return false;
   for(let t=a;t<=b&&t<a+d;t+=p){const end=t+d*Math.floor((b-t)/d),slope=i,fSlope=f?p+i:i; r[t%d].push([t,end,slope,fSlope]);}
  }
  for(const t of r){t.sort((a,b)=>a[0]-b[0]);for(let h=1;h<t.length;h++)if(t[h-1][1]>=t[h][0]||(n>=s+2*d&&t[h-1][3]>t[h][2]))return false;}
 }return F.every(([i,j,p])=>i>=0&&i+p<=q);
 }
 const V=Array.from({length:(q+1)*s},(_,i)=>[Math.floor(i/s),i%s]);let aps=[];for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let r=2*V[j][0]-V[i][0],t=2*V[j][1]-V[i][1];if(r<=q&&t>=0&&t<s)aps.push((1<<i)|(1<<j)|(1<<(r*s+t)));}
 const pop=x=>{let a=0;while(x){a++;x&=x-1;}return a;};const co=V.map((_,i)=>aps.filter(a=>a>>i&1).map(a=>a^(1<<i)));
 const A=E.filter(([m,f])=>un(f,m));let sols=[],steps=0;function go(i,u,a){steps++;if(A.some(([c])=>pop(c&(u|a))<k))return;if(i===V.length){sols.push(u);return;}let b=1<<i,r=a^b;if(!co[i].some(t=>(u&t)===t))go(i+1,u|b,r);go(i+1,u,r);}go(0,0,(2**V.length-1)|0);return {q,s,k,sols,steps,cuts:A.length};}

const x=cert(3,8,3,packs(3,8,53));
const bit=(m,i,j)=>(m>>>(8*i+j))&1;
const row=(m,i)=>Array.from({length:8},(_,j)=>bit(m,i,j)).join('');
const expected=[
 '11000110/10010100/00110001/10100101',
 '11000100/10010100/00110001/10100101',
 '10100101/10001100/00101001/01100011',
 '10100101/10001100/00101001/00100011'
];
const actual=x.sols.map(m=>[0,1,2,3].map(i=>row(m,i)).join('/'));
if(x.cuts!==304 || x.steps!==88428 || actual.join()!==expected.join()) throw Error('chart');
for(const a of x.sols) for(const b of x.sols)
 if([0,1,2,3].every(i=>row(a,i).slice(1)===row(b,i).slice(0,7))) throw Error('join');

```

This is a physical seam compatibility bound, not information about the signed square/cube means or their fixed-length asymptotic.

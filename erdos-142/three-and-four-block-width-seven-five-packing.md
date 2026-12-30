# Erdős 142: stricter three- and four-block seam bounds

For the actual interval progression-free maximum,
```
r_3(3n+7) <= 3 r_3(n)+2   (n>=7)
r_3(4n+5) <= 4 r_3(n)+1   (n>=5).
```
The first extends the two-block width-six gain bound to width seven after adjoining a third block. The second is stronger than adjoining another n-block to the [three-block width-four certificate](https://github.com/eliottcassidy2000/each-problem/commit/d2ee0fae84400a65516e810db37e21e85d5668b3) and allowing one extra site. These are upper bounds for actual interval maxima and do not decide a signed mean or the fixed-length equivalent.

Mark the (q+1)s sites in q+1 rows of width s at in+j, 0<=i<=q and 0<=j<s. A packing of q disjoint n-term progressions lying in [0,qn+s) has s omitted sites. If all omissions are marked, gain >=k requires at least k occupied sites in each of these omission sets. Also any simultaneous nonconstant AP of coordinate pairs is a literal AP. We test only those APs, so this is a necessary relaxation.

The replay generates masks and packs at reference n=53, allowing steps 1..6 and starts in+j with 0<=j<=s+6. Every pack used must pass a universal check, not a test at one n. For a fixed pack let D be its steps' lcm. In each residue modulo D of physical labels, each progression is either absent or a single uninterrupted D-chain. For n large enough to contain its first full set of residues, as n increases by D the first and last addresses of those chains have slopes i and i+p in n; marked omitted singleton slopes are their row numbers. In each n-residue take the first n in [s+2D,s+3D). At that n the chains and omitted singletons must be disjoint, checked by sorting. If each consecutive chain's end slope is ≤ the next chain's start slope, disjointness persists in that residue for all larger n. Containment persists too, since the endpoint slopes are bounded between 0 and q. Lower n are checked individually. Cardinality then gives the exact s omissions. The chart DFS prunes only if a required omission count is impossible even after including every unprocessed coordinate, or if an AP has been completed. It ends without any candidate at k=3 or k=2 respectively.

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
 const A=E.filter(([m,f])=>un(f,m));let base=0,steps=0;
 function find(C){function go(i,u,a){steps++;if(C.some(c=>pop(c&(u|a))<k))return -1;if(i===V.length)return u;let b=1<<i,r=a^b,w=-1;if(!co[i].some(t=>(u&t)===t))w=go(i+1,u|b,r);return w===-1?go(i+1,u,r):w;}return go(0,0,(2**V.length-1)|0);}
 let ans=find(A.map(e=>e[0]));let tally=steps;
 if(ans!==-1)return [A.length,ans,tally];

 return [A.length,ans,tally];
}
const u=cert(3,7,3,packs(3,7,53)), v=cert(4,5,2,packs(4,5,53));
if(u.join(',')!=='216,-1,14857'||v.join(',')!=='283,-1,4538')throw Error('certificate');
```

The whole proof only uses bounds on physical AP-free subsets of progressions. In particular the charts fit the actual packing route of [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) only as a new local upper constraint; they are not control of the arithmetic means at power-spaced scales.

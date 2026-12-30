# Erdős 142: strengthened four-block and three-block physical seam fences

For the actual interval progression-free maximum:
 
    r₃(3n+10) ≤ 3r₃(n)+3   (n≥10),
    r₃(3n+12) ≤ 3r₃(n)+4   (n≥12),
    r₃(4n+8)  ≤ 4r₃(n)+2   (n≥8),
    r₃(4n+9)  ≤ 4r₃(n)+2   (n≥9).

The first preserves the [width-nine ceiling](https://github.com/eliottcassidy2000/each-problem/commit/a389d4a66df455ae665cd4c7337b3c43212320a9) one step farther; the last cannot follow by simply filling the remaining sites after width five. In particular, if the displayed gain ceiling is already reached at a narrower width, the intervening segment through the displayed width is a true plateau. These are fixed-width bounds, not signed-mean or asymptotic estimates.

The proof generalizes the [width-seven and width-five](https://github.com/eliottcassidy2000/each-problem/commit/c4e144ace3c785c8e6e4072fab3bb4ba3289b696) packing certificate. Mark (q+1)s sites in rows in+j for 0≤i≤q and 0≤j<s. A packing of q disjoint n-site progressions covers the entire [0,qn+s) interval except for exactly s marked sites. If an AP-free set is larger than q r₃(n)+k−1 it occupies at least k of those omitted sites, for **every** valid pack. The coordinate-pair APs are actual physical APs, so the marked occupancy must avoid all of them. We only use those necessary conditions.

Packs found at reference n=53 become candidates, not proofs. The validator includes the omitted singleton sites in its disjointness proof. For each fixed residue of n modulo D (the lcm of the progression steps), split the packed progressions into contiguous chains in residues modulo D of the *physical* coordinates. At n≥s+2D their endpoint formulas are affine, with start slope i and end slope i+p for progression step p; singleton slopes are their chart row i. Check the first sufficient n in each residue, then verify that each consecutive chain's end slope is at most the next chain's start slope. Together with containment and the checked small n values, this proves validity for every n≥s. Cardinality gives the precise omission set. In the final DFS, a cut is pruned only when there are fewer than k possible selected sites left in it; an AP is pruned when its last selected site would complete it. BigInt labels are used because these charts have more than 32 marks.

```js
function packs(q,s,n,w){
 const V=chart(q,s,w),len=q*n+s, mark=V.map(([i,j])=>i*n+j),mi=new Map(mark.map((a,i)=>[a,i])),full=(1n<<BigInt(len))-1n;
 const F=[];for(let p=1;p<=6;p++)for(let i=0;i<=q;i++)for(let j=-w;j<s+w+6;j++){let st=i*n+j;if(st<0||st+p*(n-1)>=len)continue;let bits=0n;for(let v=0;v<n;v++)bits|=1n<<BigInt(st+p*v);F.push([i,j,p,bits]);}
 let cuts=new Map();function f(id,a,B){if(a.length===q){let R=full^B,c=0n;for(let i=0;i<len;i++)if(R>>BigInt(i)&1n){if(!mi.has(i))return;c|=1n<<BigInt(mi.get(i));}cuts.set(c,a.map(j=>F[j].slice(0,3)));return;}for(let j=id;j<F.length;j++)if(!(B&F[j][3]))f(j+1,[...a,j],B|F[j][3]);}f(0,[],0n);


return [...cuts];}
 function un(F,m,q,s,w,V){const gcd=(a,b)=>b?gcd(b,a%b):a;const d=F.reduce((a,[,,p])=>a*p/gcd(a,p),1);
 const all=F.map(([i,j,p])=>[i,j,p,1]);for(let h=0;h<V.length;h++)if(m>>BigInt(h)&1n)all.push([...V[h],1,0]);
 for(let n=s+2*w;n<s+2*w+3*d;n++){
  const r=Array.from({length:d},()=>[]);
  for(let h=0;h<all.length;h++){const [i,j,p,f]=all[h];const a=i*n+j,b=a+p*f*(n-1);if(a<0||b>=q*n+s)return false;
   for(let t=a;t<=b&&t<a+d;t+=p){const end=t+d*Math.floor((b-t)/d),slope=i,fSlope=f?p+i:i; r[t%d].push([t,end,slope,fSlope]);}
  }
  for(const t of r){t.sort((a,b)=>a[0]-b[0]);for(let h=1;h<t.length;h++)if(t[h-1][1]>=t[h][0]||(n>=s+2*w+2*d&&t[h-1][3]>t[h][2]))return false;}
 }return F.every(([i,j,p])=>i>=0&&i+p<=q);
 }
function chart(q,s,w){let a=[];for(let i=0;i<=q;i++)for(let j=i===0?0:-w;j<(i===q?s:s+w);j++)a.push([i,j]);return a;}
function solve(q,s,w,k){
const V=chart(q,s,w),vm=new Map(V.map(([i,j],l)=>[i+','+j,l])),bit=i=>1n<<BigInt(i);
let co=V.map(()=>[]);for(let i=0;i<V.length;i++)for(let j=i+1;j<V.length;j++){let r=2*V[j][0]-V[i][0],t=2*V[j][1]-V[i][1],l=vm.get(r+','+t);if(l!==undefined){co[l].push(bit(i)|bit(j));}}
const A=packs(q,s,53,w).filter(([m,f])=>un(f,m,q,s,w,V));let steps=0;
let counts=A.map(([a])=>Array.from({length:V.length},(_,i)=>i).filter(i=>a&bit(i)));
let use=V.map((_,i)=>counts.map((c,j)=>[c,j]).filter(([c])=>c.includes(i)).map(([c,j])=>j)),left=counts.map(c=>c.length);
function go(i,u){steps++;if(i===V.length)return u; if(!co[i].some(t=>(u&t)===t)){let a=go(i+1,u|bit(i));if(a!==-1n)return a;}
let a=-1n;for(let j of use[i])left[j]--;if(use[i].every(j=>left[j]>=k))a=go(i+1,u);for(let j of use[i])left[j]++;return a;}
const out=go(0,0n);return {V,steps,out:String(out),w,k,q,s,A:A.length};}
for(const [q,s,k,counts,steps] of [[3,10,4,545,169852],[3,12,5,889,313080],[4,8,3,1323,64312],[4,9,3,1963,415863]]){
 const r=solve(q,s,0,k);
 if(r.out!=='-1'||r.A!==counts||r.steps!==steps)throw Error(JSON.stringify(r));
}
```

The finite checks constrain actual near-seam configurations, but neither signed mean in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) follows. In particular this is not a proof of the fixed-length equivalent.

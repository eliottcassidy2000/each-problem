# Erdős #142: divisor-step barriers and a doubled width requirement

This extends the [exact contiguous-seam duality](https://github.com/eliottcassidy2000/each-problem/commit/8bcc22f2ad9474db386b5af139f4dacfaa436909). Mark (i,j)↦in+j, 0≤i≤q, 0≤j<s≤n. If |A|≥q r₃(n)+g, every disjoint packing by q length-n progressions omits at least g occupied sites.

## Exact residue-lane dual

For any divisor p|q, restrict to packings of common step p. In physical residue r mod p the affine interval has length (q/p)n+s_r, where s_r is the number of j in [0,s) congruent to r. It contains exactly q/p packed intervals after affine pullback: every residue can accommodate at most q/p when s<n, and the asserted formula uses *exactly* q/p per lane even when s=n. The compressed seam coordinates are (i,(j−r)/p) read on original rows pi and columns j≡r mod p: (pi·n+j−r)/p=in+(j−r)/p. Apply contiguous-seam duality separately in each lane. The least number of occupied omissions is exactly the sum of the maximum numbers of disjoint barriers in those compressed charts. This statement is for the family with q/p intervals per lane; nothing requires all possible AP packings to have this form at s=n.

## A lone staircase must clear every divisor simultaneously

If the entire chart occupancy is just one barrier (i,b_i), b₀≤⋯≤b_q, each step-p lane can contain a barrier only if all b_0,b_p,…,b_q have the **same residue mod p**. Conversely that condition yields one lane barrier, so it characterizes survival of every step-p packing for an isolated staircase. In particular p=q forces b_q−b₀=kq. A nonconstant AP-free barrier has k≥1. For any proper divisor 1<p<q, samples spaced by p must have strictly increasing columns: equal neighbors would force at least three consecutive original rows with the same column. In the surviving lane their increments, divided by p, are therefore positive integers and additive-square-free. Subtract one from every increment, preserving avoidance, to get a word of length d=q/p and total k d−d. Thus
```
k ≥ 1+ceil(w(d)/d)   for every proper divisor 1<d<q,
```
where w is the minimum nonnegative additive-square-free increment sum. In particular **for every composite q, an isolated staircase cannot survive all divisor-step packings unless s≥2q+1**. If actual chart occupancy is exactly q+1 and an extremal set gains ≥1, the contiguous dual gives precisely such an isolated staircase, so at s≤2q a gain requires **at least q+2 occupied marks**. This is an obstruction involving coexisting pack directions, not a strengthened global gain ceiling without a sparsity hypothesis.

The lone-staircase width is already sharp at q=4 and q=6 for the divisor-step family, as the replay shows. It also detects a stronger local cost at e.g. (q,s)=(6,7),(8,9),(8,10): at least two extra chart sites are needed. At n>2(s−1) the marked-pair AP tests used in the replay are precisely the physical AP tests on the chart, by separating the coefficient of n. The witness charts do not imply that an extremizer of the full interval can gain.

## Exact replay

The search lists possible occupied contiguous barriers then adds k sites. The true divisor-step minimum is evaluated by independent prefix dynamic programs, one per residue. Expected minimum numbers of extra sites are listed at the end.
```js
function minimum(q,s) {
 const bit=x=>1n<<BigInt(x), cols=(q+1)*s;
 const A=[];
 for(let i=0;i<=q;i++)for(let j=0;j<s;j++)
 for(let d=0;i+2*d<=q;d++)for(let e=-s;e<s;e++)
 if((d>0||e>0)&&j+2*e>=0&&j+2*e<s)
 A.push(bit(i*s+j)|bit((i+d)*s+j+e)|bit((i+2*d)*s+j+2*e));
 const ok=M=>!A.some(a=>(M&a)===a);
 function fit(M,p) {
 let sum=0;
 for(let r=0;r<p;r++){
 let m=Array(q/p+1).fill(0);
 for(let j=r;j<s;j+=p){let u=Infinity;m=m.map((v,i)=>(u=Math.min(u,v+(M&bit((p*i)*s+j)?1:0))));}
 sum+=m[q/p];
 }
 return sum>0;
 }
 const ds=[];for(let p=2;p<=q;p++)if(q%p===0)ds.push(p);
 const founders=[];
 function row(i,j,M) {if(i>q){if(ok(M))founders.push(M);return;}for(let k=j;k<s;k++)row(i+1,k,M|bit(i*s+k));}
 row(0,0,0n);
 function add(i,k,M){if(!k)return ds.every(p=>fit(M,p))?M:null;
 for(let j=i;j<cols;j++){let u=M|bit(j);if(u!==M&&ok(u)){let v=add(j+1,k-1,u);if(v!==null)return v;}}return null; }
 for(let k=0;k<=3;k++)for(const M of founders){let v=add(0,k,M);if(v!==null)return {q,s,extra:k,rows:Array.from({length:q+1},(_,i)=>Array.from({length:s},(_,j)=>j).filter(j=>v&bit(i*s+j)))};}
 return {q,s,extra:">3 or impossible"};
}
for(const [q,s,k] of [[4,4,2],[4,5,1],[4,8,1],[4,9,0],[6,7,2],[6,8,1],[6,13,0],[8,9,2],[8,10,2]]) {
 if(minimum(q,s).extra!==k) throw Error([q,s,k]);
}
```

Both [signed means](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) and the fixed-length equivalent remain open.

# Crossed self-converse shells lift simultaneously at 2 and 3 (and even shore at 2 and 5)

This is a modular construction, not exact Hamilton-count coverage. The [nested paired compiler](https://github.com/eliottcassidy2000/each-problem/commit/fa978de6499a9bcea607c8288fa7d145c1a198ce) gives the A/B outer-pair operations. The crossed four-vertex addition has shell labels 0,1,2,3; the involution is i↦3−i, 0 and 1 dominate the core, and the core dominates 2 and 3. Mask bits give forward arcs on (03,12,01,02), with remaining shell arcs reflected by converse. Write S_j for mask j. The attached finite shell replay was run as supplied: 480 slot comparisons pass, as do the dyadic target banks for exponents 4,…,14. The code below separately generates the slot tables from the labeled gaps.

**New:**
1. For every a,b≥0, on the odd shore every odd residue (at positive dyadic precision) is the Hamilton count of a strong self-converse tournament modulo 2^a3^b. On the even shore the restriction is precisely H≡1 mod gcd(4,2^a). When a=0 there is no parity restriction on the residue modulo 3^b.
2. For every a,b≥0 the even shore likewise realizes precisely that restriction modulo 2^a5^b. This is not a simultaneous three-prime (2,3,5) theorem, nor an odd-shore 5-adic theorem.

## Exact chart

If the founder has slot profile f, append s forward outer pairs and final shell S_1 or S_3. These two final shells are strong even for a nonstrong nonempty founder: their five-site quotient is strong, and a return through external vertices connects any two inner vertices. Their scalar output is
```
H_s=A+B·4^s+C·9^s,
(A,B,C)=(-5f(1),7f(2),2f(3))  for S_1,
          (-f(1),4f(2),2f(3)) for S_3.
```
This follows by removing the four marked shell labels, preserving their ordered slots, then summing the literal admissible inner gaps; inclusion-exclusion enforces the mandatory gaps. At one slot the chart is respectively (−5,7,2) or (−1,4,2) on f(1), f(2), f(3). Both masks can be checked directly for strong connectivity after contracting the inner board. Every profile at odd slot count is odd: the k-nonempty-slot covers have a free k! action for k≥2, and the one-occupied-slot term is r times the odd Hamilton count. Thus v₂(C)=1. This exact factor matters; 9 has 2-adic exponent step v₂(9^(2^j)−1)=j+3.

For dyadic precision a≥4, take s≥ceil(a/2); then H_s mod 2^a is A+C·9^s. As s runs, it gives every lift of its class modulo 16, with s fixed in exactly one class modulo 2^(a−4). If instead the first prescribed address is modulo 32, its parity class is fixed at that level and can be lifted to a≥5 by extending that class.

## Lift the second prime without losing the first

At 3 use a chart with 3∤B. With s large enough that 9^s≡0 modulo 3^b, reach every lift of A+B modulo 3 because 4 generates 1+3Z/3^b. Indeed v₃(4^(3^j)−1)=j+1. The required class of s modulo 3^(b−1) is independent of the dyadic class. CRT and an arbitrary increase by the common period meet both and the large-s cutoff.

At 5 fix the parity s≡σ mod 2. The base residue is A+(−1)^σ(B+C) mod 5. The sufficient local test is 3B+C≠0 mod 5. On increasing s by 2·5^j, the first variation divided by 5^(j+1) is (−1)^σ(3B+C) mod 5, since the two principal units are 16 and 81. Ordinary digit-by-digit lifting therefore hits every lift of that base residue with s fixed modulo 2·5^(b−1). Its mod-2 part agrees with the parity already fixed at the mod-32 chart, and the rest is independent of the dyadic class. For low dyadic precision, take a higher-precision witness and reduce.

The finite founder bank below uses A, B, and all 16 S_j as operations, starting at the one-vertex or transitive two-vertex core. It finds all 24 odd and all 12 even joint base charts modulo 16 and 3 with 3∤B, by depths 4 and 2, respectively. It finds all 40 even joint charts modulo 32 and 5 with 3B+C≠0, by depth 3. These are enough for all higher lifts by the valuations, not a finite scan used as an extrapolation. Selected words (founder operation, then final shell index and, when relevant, parity of s):
```
1_3:
1,0 id / S1
1,1 S3 / S3
1,2 A.S0.S3 / S3
3,0 S0.S3.S3 / S1
3,1 S0.S3.S0 / S3
3,2 S0.S3 / S3
5,0 A.S3 / S1
5,1 id / S3
5,2 S11.S0 / S3
7,0 S0.S3 / S1
7,1 S0.A.S0 / S3
7,2 S0 / S3
9,0 A.S0 / S1
9,1 A.S3 / S3
9,2 S3.S0 / S3
11,0 S0 / S1
11,1 S0.S0 / S3
11,2 S0.S0.A.S0 / S3
13,0 S3 / S1
13,1 A.S3.S3 / S3
13,2 A.S0 / S3
15,0 S0.S0 / S1
15,1 S0.S3.S0.S3 / S3
15,2 S0.S3.S3 / S3

2_3:
1,0 id / S3
1,1 B / S1
1,2 S8 / S1
5,0 B / S3
5,1 S1 / S1
5,2 S1.B / S1
9,0 S1 / S3
9,1 S2 / S1
9,2 S2.B / S1
13,0 S2 / S3
13,1 S9 / S1
13,2 id / S1

2_5:
1,0 id / S3 / 1
1,1 S3 / S3 / 1
1,2 B / S1 / 1
1,3 S8 / S1 / 0
1,4 B.S2 / S3 / 1
5,0 B.S9 / S3 / 0
5,1 S1 / S1 / 1
5,2 B / S3 / 0
5,3 A.S0 / S1 / 0
5,4 B.S8 / S3 / 0
9,0 A.S0.S8 / S3 / 0
9,1 A.S2 / S1 / 0
9,2 S0.S8 / S1 / 0
9,3 S0 / S1 / 0
9,4 A.S0 / S3 / 0
13,0 A.S2 / S3 / 1
13,1 id / S1 / 0
13,2 A.S9 / S1 / 1
13,3 S0 / S3 / 1
13,4 S3 / S1 / 0
17,0 S9.S9 / S3 / 1
17,1 B.S1 / S3 / 0
17,2 S8 / S1 / 1
17,3 id / S3 / 0
17,4 S9 / S3 / 1
21,0 S8 / S3 / 0
21,1 S0.S2 / S1 / 0
21,2 A.S0 / S1 / 1
21,3 B / S3 / 1
21,4 S1 / S1 / 0
25,0 S1 / S3 / 0
25,1 S0.S3 / S1 / 0
25,2 S0 / S1 / 1
25,3 S0.S1 / S3 / 1
25,4 A.S2 / S1 / 1
29,0 S0.B / S3 / 0
29,1 S3 / S1 / 1
29,2 S0 / S3 / 0
29,3 A.S2 / S3 / 0
29,4 id / S1 / 1
```

## Factorial observer audit

The shell grand table has upward shifts +1 and +2 only. For +1 the binomial-basis coefficients at k=1,2,3 have factors 1,2,6 respectively. For +2 it is d[binom(r,1)+binom(r,2)] with even d. Hence the coefficients are divisible by r and r(r+1), respectively, over the integers at every rank; that verifies the upward crossing condition, rather than extrapolating from r≤100. A/B obey the same condition. The ordinary continuation matrix of B^j has diagonal j! and all later columns zero; dividing its r-th column by (r−1)! is integral and unitriangular. Thus the tuple ((r−1)!f(r) mod p^a) is an exact minimal observer of all continuations in the literal shell language, stopping at the first factorial divisible by p^a. This says nothing about which tuples occur physically.

### Reproducible finite bank
```js
function bank(maxDepth=2){
 const images=Array.from({length:maxDepth+1},()=>[]);
 function perms(a){return a.length?a.flatMap((v,i)=>perms(a.filter((_,j)=>j!==i)).map(b=>[v,...b])):[[]];}
 function choose(n,k){if(k<0||k>n)return 0;let v=1;for(let i=0;i<k;i++)v=v*(n-i)/(i+1);return v;}
 const tab=Array.from({length:16},(_,mask)=>{
  const A=Array.from({length:4},()=>Array(4).fill(0));
  [[0,3],[1,2],[0,1],[0,2]].forEach(([u,v],i)=>{if(!(mask>>i&1))[u,v]=[v,u];A[u][v]=A[3-v][3-u]=1;});
  const D=new Map();
  for(const p of perms([0,1,2,3]))for(let c=0;c<8;c++){
   const g=[[p[0]]];for(let i=0;i<3;i++){if(c>>i&1)g.push([]);g.at(-1).push(p[i+1]);}
   let q=0,b=0,ok=true;
   for(const v of g)for(let i=0;i<=v.length;i++){
    const u=v[i-1],w=v[i],allowed=(u===undefined||u<2)&&(w===undefined||w>=2),arc=u===undefined||w===undefined||A[u][w];
    if(allowed){q++;b+=!arc;}else if(!arc)ok=false;
   }
   if(ok)for(let j=0;j<=b;j++){const key=(g.length)*32+(q-g.length-j)+12;D.set(key,(D.get(key)||0)+(-1)**j*choose(b,j));}
  }
  return [...D].map(([key,c])=>[Math.floor(key/32),key%32-12,c]).filter(x=>x[2]);
 });
 const ops=['A','B',...Array.from({length:16},(_,i)=>i)], M=480,mod=x=>((x%M)+M)%M;
 function vals(w,p,r){if(r<=0)return 0;if(!w.length)return mod(r**p);let o=w.at(-1),v=j=>vals(w.slice(0,-1),p,j);return mod(o==='A'?r*r*v(r):o==='B'?r*r*v(r)+r*(v(r+1)-v(r-1)):tab[o].reduce((a,[k,d,c])=>a+choose(r,k)*c*v(r+d),0));}

for(let p of [1,2]) {
function rec(w,f){
 const dep=w.length;for(let o of [1,3])for(let parity of [0,1]){
 const A=(o===1?-5:-1)*f[1],B=(o===1?7:4)*f[2],C=2*f[3];
 images[dep].push({p,w,o,parity,i32:((A+C*9**parity)%32+32)%32,i3:((A+B)%3+3)%3,i5:((A+(-1)**parity*(B+C))%5+5)%5,u3:B%3!==0,u5:(3*B+C)%5!==0});
 }if(dep===maxDepth)return;
 for(const o of ops){
 const g=[0];for(let r=1;r<f.length-2;r++)g[r]=mod(o==='A'?r*r*f[r]:o==='B'?r*r*f[r]+r*(f[r+1]-f[r-1]):tab[o].reduce((a,[k,d,c])=>a+choose(r,k)*c*(f[r+d]||0),0));
 rec([...w,o],g);}
}
rec([],Array.from({length:4+2*maxDepth},(_,r)=>mod(r**p)));
}
return images;
}
const rows=bank(4).flat();
function keys(p,l){return new Set(rows.filter(x=>x.p===p&&(l===3?x.u3:x.u5)).map(x=>l===3?[x.i32%16,x.i3].join(","):[x.i32,x.i5].join(",")));}
for(const [p,l,count] of [[1,3,24],[2,3,12],[2,5,40]])if(keys(p,l).size!==count)throw Error("incomplete");
```

Three archive lenses: [Hamming-three physical radius](https://github.com/eliottcassidy2000/math/commit/2a6f23123a93b0c3d12bda4cd7220d333e4ae80b) distinguishes a bounded chart from its unbounded extension; [tail regimes](https://github.com/eliottcassidy2000/math/commit/f80c49b34b433e216449a1fbceb6cbd39d3b41a7) motivate making the nilpotent bases vanish only after the physical cutoff; [defect-energy cross terms](https://github.com/eliottcassidy2000/math/commit/60df94cd4130c6106a2b8072ff4113ece75669da) are the warning that two good channels need not lift jointly, here concretely because at 5 the derivative is 3B+C rather than either coefficient separately.
